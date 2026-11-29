// =========================================================================
// AUTH.JS — Xử lý Đăng ký / Đăng nhập (Email & Google) bằng Supabase Auth
// Viết bằng JavaScript thuần (không dùng import/export ES module)
// =========================================================================

(function () {
  var currentUser = null;

  function updateSidebarAuthUI(user) {
    currentUser = user || null;
    var emailEl = document.getElementById("sidebarUserEmail");
    var loginBtn = document.getElementById("sidebarLoginBtn");
    var logoutBtn = document.getElementById("sidebarLogoutBtn");

    if (user) {
      if (emailEl) {
        emailEl.textContent = user.email || "Đã đăng nhập";
        emailEl.classList.remove("hidden");
      }
      if (loginBtn) loginBtn.classList.add("hidden");
      if (logoutBtn) logoutBtn.classList.remove("hidden");
    } else {
      if (emailEl) {
        emailEl.textContent = "";
        emailEl.classList.add("hidden");
      }
      if (loginBtn) loginBtn.classList.remove("hidden");
      if (logoutBtn) logoutBtn.classList.add("hidden");
      if (typeof setSyncStatusUI === "function") {
        setSyncStatusUI("offline", "Ngoại tuyến");
      }
    }
  }

  async function handleEmailAuth(mode, email, password) {
    var sb = window.supabaseClient;
    if (!sb) {
      if (typeof showAuthMessage === "function") {
        showAuthMessage("Chưa dán SUPABASE_URL và SUPABASE_ANON_KEY trong file supabase-config.js.");
      }
      return;
    }
    if (!email || !password) return;

    try {
      var res;
      if (mode === "register") {
        res = await sb.auth.signUp({ email: email, password: password });
        if (res.error) throw res.error;
        if (typeof showAuthMessage === "function") {
          showAuthMessage("Đăng ký thành công! Nếu Supabase yêu cầu xác nhận email, hãy kiểm tra hộp thư rồi đăng nhập.");
        }
      } else {
        res = await sb.auth.signInWithPassword({ email: email, password: password });
        if (res.error) throw res.error;
        if (typeof closeAuthModal === "function") closeAuthModal();
        if (typeof showToast === "function") showToast("Đăng nhập thành công!");
      }
    } catch (err) {
      if (typeof showAuthMessage === "function") {
        showAuthMessage("Lỗi: " + (err && err.message ? err.message : "Không thể đăng nhập"));
      }
    }
  }

  async function signInWithGoogle() {
    var sb = window.supabaseClient;
    if (!sb) {
      if (typeof showAuthMessage === "function") {
        showAuthMessage("Chưa cấu hình supabase-config.js để đăng nhập Google.");
      }
      return;
    }
    try {
      // Giữ đúng đường dẫn gốc của GitHub Pages (kể cả repo con /ten-repo/)
      var redirectUrl = window.location.origin + window.location.pathname;
      var res = await sb.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: redirectUrl }
      });
      if (res.error) throw res.error;
    } catch (err) {
      if (typeof showAuthMessage === "function") {
        showAuthMessage("Lỗi Google OAuth: " + (err && err.message ? err.message : "Thất bại"));
      }
    }
  }

  async function signOut() {
    var sb = window.supabaseClient;
    if (!sb) return;
    try {
      await sb.auth.signOut();
      updateSidebarAuthUI(null);
      if (typeof showToast === "function") showToast("Đã đăng xuất (dữ liệu cục bộ vẫn được giữ)");
    } catch (err) {
      if (typeof showToast === "function") showToast("Không thể đăng xuất");
    }
  }

  function initAuthListener() {
    var sb = window.supabaseClient;
    if (!sb) {
      updateSidebarAuthUI(null);
      return;
    }

    sb.auth.getSession().then(function (result) {
      var user = result && result.data && result.data.session ? result.data.session.user : null;
      updateSidebarAuthUI(user);
      if (user && window.HTBA_Sync && typeof window.HTBA_Sync.onUserSignedIn === "function") {
        window.HTBA_Sync.onUserSignedIn(user);
      }
    }).catch(function () {});

    sb.auth.onAuthStateChange(function (event, session) {
      var user = session ? session.user : null;
      updateSidebarAuthUI(user);
      if (event === "SIGNED_IN" && user && window.HTBA_Sync && typeof window.HTBA_Sync.onUserSignedIn === "function") {
        window.HTBA_Sync.onUserSignedIn(user);
      }
    });
  }

  window.HTBA_Auth = {
    getUser: function () { return currentUser; },
    handleEmailAuth: handleEmailAuth,
    signInWithGoogle: signInWithGoogle,
    signOut: signOut
  };

  window.addEventListener("load", initAuthListener);
})();
