# HỆ THỐNG BỆNH ÁN — Bản HTML/JS thuần + Supabase cho GitHub Pages

## Cấu trúc thư mục
- `index.html`: Trang chính, Kho Bệnh án, Ghi chú lâm sàng, 37 Thang điểm & Thư viện.
- `record.html`: Trang xem & chỉnh sửa chi tiết 1 bệnh án (mở qua `record.html?id=...` để F5 trên GitHub Pages không bị lỗi 404).
- `style.css`: Giao diện chung (Sáng/Tối, responsive ngang/dọc, in A4 Times New Roman 13pt).
- `supabase-config.js`: Dán `SUPABASE_URL` và `SUPABASE_ANON_KEY` của bạn vào 2 dòng đầu.
- `auth.js`: Đăng ký / Đăng nhập Email + Google OAuth (tự giữ đúng đường dẫn GitHub Pages).
- `sync.js`: Lưu `localStorage` trước (Local-first), tự động đẩy lên Supabase sau 2 giây ngừng gõ, đồng bộ đa thiết bị khi đăng nhập / chuyển tab / có mạng lại, và hỏi đẩy dữ liệu cũ lần đầu.
- `cls-upload.js`: Quẹt đen che tên BN trên `<canvas>`, nén WebP ≤ 1600px (xóa EXIF), tải lên bucket `cls-images` và hiển thị bằng `createSignedUrl`.
- `app.js`: Lõi ứng dụng JavaScript thuần (không cần Node.js / npm / React).
- `supabase_schema.sql`: Chạy 1 lần trong Supabase SQL Editor để tạo đủ 4 bảng + RLS + bucket `cls-images`.

## 3 bước kích hoạt
1. Mở **Supabase → SQL Editor**, dán và chạy file `supabase_schema.sql`.
2. Mở file `supabase-config.js`, dán `SUPABASE_URL` và `SUPABASE_ANON_KEY` của dự án Supabase (nếu dùng Google Login, thêm URL GitHub Pages vào **Authentication → URL Configuration → Redirect URLs**).
3. Đẩy toàn bộ các tệp lên nhánh `main` của GitHub và bật **Settings → Pages**.
