// =========================================================================
// CLS-UPLOAD.JS — Nén ảnh WebP (≤1600px, xóa EXIF), Upload bucket "cls-images"
// và hiển thị an toàn bằng createSignedUrl của Supabase Storage
// =========================================================================

(function () {
  var BUCKET_NAME = "cls-images";

  function canvasToWebpBlob(canvas, quality) {
    return new Promise(function (resolve) {
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          resolve(blob);
        }, "image/webp", quality || 0.8);
      } else {
        resolve(null);
      }
    });
  }

  // Được gọi ngay khi người dùng bấm "Lưu ảnh WebP" trên hộp thoại quẹt che tên BN
  async function onRedactedWebp(canvas, fallbackDataUrl) {
    var sb = window.supabaseClient;
    var user = window.HTBA_Auth ? window.HTBA_Auth.getUser() : null;
    var recordId = (window.HTBA_App && window.HTBA_App.getActiveRecordId()) || "draft";

    // Nếu chưa đăng nhập Supabase hoặc mất mạng -> lưu cục bộ WebP nén để không gián đoạn đi bệnh phòng
    if (!sb || !user || !navigator.onLine) {
      if (window.HTBA_App) window.HTBA_App.addClsImageToBuilder(fallbackDataUrl);
      if (typeof showToast === "function") showToast("Đã lưu ảnh WebP cục bộ (sẽ đồng bộ khi trực tuyến)");
      return;
    }

    try {
      var blob = await canvasToWebpBlob(canvas, 0.8);
      if (!blob) throw new Error("Không tạo được ảnh WebP");

      var filePath = user.id + "/" + recordId + "/" + Date.now() + ".webp";
      var uploadRes = await sb.storage.from(BUCKET_NAME).upload(filePath, blob, {
        contentType: "image/webp",
        upsert: false
      });
      if (uploadRes.error) throw uploadRes.error;

      // Lấy Signed URL hiển thị ngay trong phiên hiện tại (hiệu lực 1 giờ)
      var signedRes = await sb.storage.from(BUCKET_NAME).createSignedUrl(filePath, 3600);
      var displayUrl = (signedRes && signedRes.data && signedRes.data.signedUrl) ? signedRes.data.signedUrl : fallbackDataUrl;

      if (window.HTBA_App) {
        window.HTBA_App.addClsImageToBuilder(displayUrl);
      }
      if (typeof showToast === "function") showToast("Đã che mờ, nén WebP và tải lên Supabase Storage!");
    } catch (err) {
      // Dự phòng an toàn: vẫn lưu ảnh nén cục bộ nếu bucket chưa cấu hình
      if (window.HTBA_App) window.HTBA_App.addClsImageToBuilder(fallbackDataUrl);
      if (typeof showToast === "function") showToast("Tải Storage chưa sẵn sàng — đã lưu ảnh WebP cục bộ");
    }
  }

  // Tạo lại Signed URL an toàn cho các đường dẫn ảnh đã lưu trong Supabase
  async function hydrateSignedUrls() {
    var sb = window.supabaseClient;
    var user = window.HTBA_Auth ? window.HTBA_Auth.getUser() : null;
    if (!sb || !user || !window.HTBA_App) return;

    var st = window.HTBA_App.getState();
    var changed = false;
    for (var i = 0; i < st.cases.length; i++) {
      var items = st.cases[i].paraclinicalItems || [];
      for (var j = 0; j < items.length; j++) {
        var paths = items[j].storagePaths || [];
        if (paths.length > 0 && (!items[j].images || items[j].images.length === 0)) {
          var signedUrls = [];
          for (var k = 0; k < paths.length; k++) {
            try {
              var res = await sb.storage.from(BUCKET_NAME).createSignedUrl(paths[k], 3600);
              if (res && res.data && res.data.signedUrl) signedUrls.push(res.data.signedUrl);
            } catch (e) {}
          }
          if (signedUrls.length > 0) {
            items[j].images = signedUrls;
            changed = true;
          }
        }
      }
    }
    if (changed) window.HTBA_App.refresh();
  }

  window.HTBA_ClsUpload = {
    onRedactedWebp: onRedactedWebp,
    hydrateSignedUrls: hydrateSignedUrls
  };
})();
