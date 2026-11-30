// =========================================================================
// SYNC.JS — Đồng bộ đa thiết bị Local-first tự động với Supabase
// Bảng hỗ trợ: user_folders, medical_records, paraclinical_items, clinical_notes
// =========================================================================

(function () {
  var pushTimer = null;
  var isSyncing = false;
  var hasInitialSynced = false;

  function setStatus(status, label) {
    if (typeof setSyncStatusUI === "function") setSyncStatusUI(status, label);
  }

  function getClientAndUser() {
    var sb = window.supabaseClient;
    var user = window.HTBA_Auth ? window.HTBA_Auth.getUser() : null;
    if (!sb || !user || !navigator.onLine) return null;
    return { sb: sb, user: user };
  }

  function dedupeById(rows) {
    var map = {};
    var out = [];
    rows.forEach(function (r) {
      if (!r || !r.id) return;
      if (!map[r.id]) {
        map[r.id] = true;
        out.push(r);
      }
    });
    return out;
  }

  function safeIso(val, fallbackIso) {
    if (typeof val === "string" && val.length >= 10 && !isNaN(Date.parse(val))) {
      return new Date(val).toISOString();
    }
    return fallbackIso;
  }

  // Đẩy toàn bộ dữ liệu hiện tại lên Supabase (dùng sau debounce 2 giây hoặc lần đầu đăng nhập)
  async function pushAllToCloud() {
    var ctx = getClientAndUser();
    if (!ctx || !window.HTBA_App) {
      setStatus("offline", "Ngoại tuyến");
      return;
    }
    if (isSyncing) return;
    isSyncing = true;
    setStatus("saving", "Đang lưu...");

    var currentStep = "init";
    try {
      var st = window.HTBA_App.getState();
      var uid = ctx.user.id;
      var nowIso = new Date().toISOString();

      // 1. Đồng bộ user_folders & lập danh sách folder hợp lệ để tránh lỗi khóa ngoại
      currentStep = "user_folders";
      var validFolderIds = {};
      if (Array.isArray(st.folders) && st.folders.length > 0) {
        var folderRows = dedupeById(st.folders.map(function (f, idx) {
          var fid = String(f.id || ("fld_" + idx));
          validFolderIds[fid] = true;
          return {
            id: fid,
            user_id: uid,
            name: String(f.name || "Tệp không tên"),
            color: String(f.color || "#64748b"),
            sort_order: idx,
            updated_at: nowIso
          };
        }));
        if (folderRows.length > 0) {
          var fRes = await ctx.sb.from("user_folders").upsert(folderRows, { onConflict: "id" });
          if (fRes && fRes.error) throw fRes.error;
        }
      }

      // 2. Đồng bộ medical_records & paraclinical_items
      currentStep = "medical_records";
      if (Array.isArray(st.cases) && st.cases.length > 0) {
        var recordRows = dedupeById(st.cases.map(function (c, idx) {
          var cid = String(c.id || ("ba_" + idx));
          var safeFolderId = c.folderId && validFolderIds[String(c.folderId)] ? String(c.folderId) : null;
          var tags = Array.isArray(c.subSpecialtyTags) ? c.subSpecialtyTags.map(String) : [];
          return {
            id: cid,
            user_id: uid,
            patient_name: String(c.patient || ""),
            specialty: String(c.specialty || "Nội khoa"),
            template_subtype: String(c.templateSubtype || "NOI"),
            status: String(c.status || "Đang hỏi bệnh"),
            folder_id: safeFolderId,
            sub_specialty_tags: tags,
            hospital_name: String(c.hospitalName || ""),
            pinned: !!c.pinned,
            deleted_at: c.deletedAt ? safeIso(c.deletedAt, nowIso) : null,
            content_json: c,
            updated_at: safeIso(c.updatedAtIso, nowIso)
          };
        }));
        if (recordRows.length > 0) {
          var rRes = await ctx.sb.from("medical_records").upsert(recordRows, { onConflict: "id" });
          if (rRes && rRes.error) throw rRes.error;
        }

        // Đồng bộ bảng paraclinical_items cho từng bệnh án
        currentStep = "paraclinical_items";
        var clsRows = [];
        st.cases.forEach(function (c, cIdx) {
          var cid = String(c.id || ("ba_" + cIdx));
          (c.paraclinicalItems || []).forEach(function (it, idx) {
            if (!it) return;
            var itemId = String(it.id || (cid + "_cls_" + idx));
            clsRows.push({
              id: itemId,
              user_id: uid,
              record_id: cid,
              clinical_group: String(it.clinicalGroup || "DIAGNOSTIC"),
              modality: String(it.modality || "IMAGING"),
              title: String(it.title || ""),
              performed_at_text: String(it.performedAt || ""),
              conclusion: String(it.conclusion || ""),
              lab_table_json: Array.isArray(it.labRows) ? it.labRows : [],
              image_paths: Array.isArray(it.storagePaths) ? it.storagePaths.map(String) : [],
              sort_order: idx,
              updated_at: nowIso
            });
          });
        });
        clsRows = dedupeById(clsRows);
        if (clsRows.length > 0) {
          var cRes = await ctx.sb.from("paraclinical_items").upsert(clsRows, { onConflict: "id" });
          if (cRes && cRes.error) throw cRes.error;
        }
      }

      // 3. Đồng bộ clinical_notes
      currentStep = "clinical_notes";
      if (Array.isArray(st.notes) && st.notes.length > 0) {
        var noteRows = dedupeById(st.notes.map(function (n, idx) {
          return {
            id: String(n.id || ("note_" + idx)),
            user_id: uid,
            title: String(n.title || ""),
            tag: String(n.tag || ""),
            content: String(n.content || ""),
            updated_at: nowIso
          };
        }));
        if (noteRows.length > 0) {
          var nRes = await ctx.sb.from("clinical_notes").upsert(noteRows, { onConflict: "id" });
          if (nRes && nRes.error) throw nRes.error;
        }
      }

      window.HTBA_LAST_SYNC_ERROR = null;
      setStatus("synced", "Đã đồng bộ");
    } catch (err) {
      var detail = (err && (err.message || err.details || err.hint)) ? (err.message || err.details || err.hint) : String(err);
      window.HTBA_LAST_SYNC_ERROR = currentStep + ": " + detail;
      console.error("[HTBA Sync Push Error]", currentStep, err);
      setStatus("offline", "Lỗi: " + currentStep);
      if (typeof showToast === "function") {
        showToast("Lỗi đồng bộ (" + currentStep + "): " + detail);
      }
    } finally {
      isSyncing = false;
    }
  }

  // Kéo dữ liệu mới nhất từ Supabase về máy và tự động gộp theo updated_at (không hiện hộp thoại hỏi)
  async function pullFromCloud(isFirstLogin) {
    var ctx = getClientAndUser();
    if (!ctx || !window.HTBA_App) {
      setStatus("offline", "Ngoại tuyến");
      return;
    }
    if (isSyncing) return;
    setStatus("saving", "Đang đồng bộ...");

    try {
      var uid = ctx.user.id;
      var results = await Promise.all([
        ctx.sb.from("user_folders").select("*").eq("user_id", uid).order("sort_order", { ascending: true }),
        ctx.sb.from("medical_records").select("*").eq("user_id", uid),
        ctx.sb.from("clinical_notes").select("*").eq("user_id", uid)
      ]);

      if (results[0] && results[0].error) throw results[0].error;
      if (results[1] && results[1].error) throw results[1].error;
      if (results[2] && results[2].error) throw results[2].error;

      var cloudFolders = (results[0] && results[0].data) || [];
      var cloudRecords = (results[1] && results[1].data) || [];
      var cloudNotes = (results[2] && results[2].data) || [];

      var localState = window.HTBA_App.getState();

      // Nếu đám mây đang trống mà máy có dữ liệu cục bộ -> tự động đẩy lên ngay, không hỏi lại
      if (cloudRecords.length === 0 && (localState.cases.length > 0 || localState.notes.length > 0 || localState.folders.length > 0)) {
        await pushAllToCloud();
        return;
      }

      // Gộp dữ liệu đám mây vào state cục bộ (ưu tiên bản có updated_at mới hơn)
      if (cloudFolders.length > 0) {
        localState.folders = cloudFolders.map(function (f) {
          return { id: f.id, name: f.name, color: f.color || "#64748b" };
        });
      }

      if (cloudRecords.length > 0) {
        var localMap = {};
        localState.cases.forEach(function (c) { localMap[c.id] = c; });

        cloudRecords.forEach(function (row) {
          var payload = row.content_json || {};
          payload.id = row.id;
          payload.updatedAtIso = row.updated_at;
          var existing = localMap[row.id];
          if (!existing || !existing.updatedAtIso || new Date(row.updated_at) >= new Date(existing.updatedAtIso)) {
            localMap[row.id] = typeof migrateCaseRecord === "function" ? migrateCaseRecord(payload) : payload;
          }
        });
        localState.cases = Object.values(localMap);
      }

      if (cloudNotes.length > 0) {
        localState.notes = cloudNotes.map(function (n) {
          return { id: n.id, title: n.title, tag: n.tag || "", content: n.content || "", updatedAt: "Đã đồng bộ" };
        });
      }

      window.HTBA_App.setState(localState);

      // Tạo signed URL cho ảnh CLS nếu có cls-upload.js
      if (window.HTBA_ClsUpload && typeof window.HTBA_ClsUpload.hydrateSignedUrls === "function") {
        window.HTBA_ClsUpload.hydrateSignedUrls();
      }

      setStatus("synced", "Đã đồng bộ");
    } catch (err) {
      var detail = (err && (err.message || err.details)) ? (err.message || err.details) : String(err);
      console.error("[HTBA Sync Pull Error]", err);
      setStatus("offline", "Lỗi tải dữ liệu");
      if (typeof showToast === "function") {
        showToast("Lỗi tải đồng bộ: " + detail);
      }
    }
  }

  function schedulePush() {
    if (!getClientAndUser()) {
      setStatus("offline", "Ngoại tuyến");
      return;
    }
    setStatus("saving", "Đang lưu...");
    clearTimeout(pushTimer);
    // Chờ 2 giây ngừng gõ rồi mới đẩy lên Supabase (debounce)
    pushTimer = setTimeout(function () {
      pushAllToCloud();
    }, 2000);
  }

  function onUserSignedIn() {
    if (hasInitialSynced) return;
    hasInitialSynced = true;
    pullFromCloud(true);
  }

  function syncNow() {
    if (!getClientAndUser()) {
      if (typeof showToast === "function") showToast("Vui lòng đăng nhập và kiểm tra kết nối mạng");
      return;
    }
    pushAllToCloud().then(function () { return pullFromCloud(false); });
  }

  // Tự động đồng bộ khi quay lại tab hoặc khi có mạng trở lại
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && getClientAndUser()) {
      pullFromCloud(false);
    }
  });
  window.addEventListener("focus", function () {
    if (getClientAndUser()) pullFromCloud(false);
  });
  window.addEventListener("online", function () {
    if (getClientAndUser()) {
      pushAllToCloud().then(function () { return pullFromCloud(false); });
    }
  });
  window.addEventListener("offline", function () {
    setStatus("offline", "Ngoại tuyến");
  });

  window.HTBA_Sync = {
    schedulePush: schedulePush,
    onUserSignedIn: onUserSignedIn,
    syncNow: syncNow,
    pullFromCloud: pullFromCloud
  };
})();
