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

    try {
      var st = window.HTBA_App.getState();
      var uid = ctx.user.id;
      var nowIso = new Date().toISOString();

      // 1. Đồng bộ user_folders & lập danh sách folder hợp lệ để tránh lỗi khóa ngoại
      var validFolderIds = {};
      if (Array.isArray(st.folders) && st.folders.length > 0) {
        var folderRows = st.folders.map(function (f, idx) {
          validFolderIds[f.id] = true;
          return {
            id: String(f.id),
            user_id: uid,
            name: f.name || "Tệp không tên",
            color: f.color || "#64748b",
            sort_order: idx,
            updated_at: nowIso
          };
        });
        var fRes = await ctx.sb.from("user_folders").upsert(folderRows, { onConflict: "id" });
        if (fRes && fRes.error) throw fRes.error;
      }

      // 2. Đồng bộ medical_records & paraclinical_items
      if (Array.isArray(st.cases) && st.cases.length > 0) {
        var recordRows = st.cases.map(function (c) {
          var safeFolderId = c.folderId && validFolderIds[c.folderId] ? String(c.folderId) : null;
          return {
            id: String(c.id),
            user_id: uid,
            patient_name: c.patient || "",
            specialty: c.specialty || "Nội khoa",
            template_subtype: c.templateSubtype || "NOI",
            status: c.status || "Đang hỏi bệnh",
            folder_id: safeFolderId,
            sub_specialty_tags: Array.isArray(c.subSpecialtyTags) ? c.subSpecialtyTags : [],
            hospital_name: c.hospitalName || "",
            pinned: !!c.pinned,
            deleted_at: c.deletedAt ? nowIso : null,
            content_json: c,
            updated_at: c.updatedAtIso || nowIso
          };
        });
        var rRes = await ctx.sb.from("medical_records").upsert(recordRows, { onConflict: "id" });
        if (rRes && rRes.error) throw rRes.error;

        // Đồng bộ bảng paraclinical_items cho từng bệnh án
        var clsRows = [];
        st.cases.forEach(function (c) {
          (c.paraclinicalItems || []).forEach(function (it, idx) {
            if (!it || !it.id) return;
            clsRows.push({
              id: String(it.id),
              user_id: uid,
              record_id: String(c.id),
              clinical_group: it.clinicalGroup || "DIAGNOSTIC",
              modality: it.modality || "IMAGING",
              title: it.title || "",
              performed_at_text: it.performedAt || "",
              conclusion: it.conclusion || "",
              lab_table_json: Array.isArray(it.labRows) ? it.labRows : [],
              image_paths: Array.isArray(it.storagePaths) ? it.storagePaths : [],
              sort_order: idx,
              updated_at: nowIso
            });
          });
        });
        if (clsRows.length > 0) {
          var cRes = await ctx.sb.from("paraclinical_items").upsert(clsRows, { onConflict: "id" });
          if (cRes && cRes.error) throw cRes.error;
        }
      }

      // 3. Đồng bộ clinical_notes
      if (Array.isArray(st.notes) && st.notes.length > 0) {
        var noteRows = st.notes.map(function (n) {
          return {
            id: String(n.id),
            user_id: uid,
            title: n.title || "",
            tag: n.tag || "",
            content: n.content || "",
            updated_at: nowIso
          };
        });
        var nRes = await ctx.sb.from("clinical_notes").upsert(noteRows, { onConflict: "id" });
        if (nRes && nRes.error) throw nRes.error;
      }

      setStatus("synced", "Đã đồng bộ");
    } catch (err) {
      console.error("[HTBA Sync Push Error]", err);
      setStatus("offline", "Lỗi đồng bộ");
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
      console.error("[HTBA Sync Pull Error]", err);
      setStatus("offline", "Ngoại tuyến");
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
