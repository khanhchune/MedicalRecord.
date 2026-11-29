// =========================================================================
// CẤU HÌNH SUPABASE — DÁN THÔNG TIN DỰ ÁN CỦA BẠN VÀO 2 DÒNG BÊN DƯỚI
// Lấy tại: Supabase Dashboard -> Project Settings -> API
// =========================================================================

// 1. Dán Project URL (VD: "https://abcdefghijklm.supabase.co")
var SUPABASE_URL = "https://xvfcvyzhygijtqotomsd.supabase.co/rest/v1/";

// 2. Dán Anon / Public Key (khóa công khai dùng an toàn cho trình duyệt)
var SUPABASE_ANON_KEY = "sb_publishable_bpRZ88WCbMqVtZu5mrpklA_og2l1cip";

// Khởi tạo Supabase Client toàn cục (window.supabaseClient)
(function initSupabaseClient() {
  var isConfigured =
    typeof SUPABASE_URL === "string" &&
    SUPABASE_URL.indexOf("https://") === 0 &&
    SUPABASE_URL.indexOf("DAN_SUPABASE") === -1 &&
    typeof SUPABASE_ANON_KEY === "string" &&
    SUPABASE_ANON_KEY.length > 20 &&
    SUPABASE_ANON_KEY.indexOf("DAN_SUPABASE") === -1;

  if (isConfigured && window.supabase && typeof window.supabase.createClient === "function") {
    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } else {
    window.supabaseClient = null;
  }
})();
