# Thiệp mời cưới online — Quang Trung & Hà Phương

Mở `index.html` bằng trình duyệt là xem được.

## Đăng lên GitHub Pages
1. github.com → New repository (Public), ví dụ `thiep-cuoi-trung-phuong`
2. Upload toàn bộ file trong thư mục này (giữ nguyên cấu trúc thư mục)
3. Settings → Pages → Source: `main` / `(root)` → Save
4. Sau 1–2 phút: `https://TENBAN.github.io/thiep-cuoi-trung-phuong/`

Sau khi có link, sửa trong `index.html`:
```
<meta property="og:image" content="https://TENBAN.github.io/thiep-cuoi-trung-phuong/img/share.jpg">
```
(để Zalo/Facebook hiện ảnh xem trước khi gửi link)

## Sổ lưu bút dùng chung (Google Sheet)
`SHEET_URL` trong `js/main.js` đã trỏ tới Web App của Google Sheet "Thiệp cưới Trung Phương - Lời chúc" (nếu để trống thì lời chúc chỉ lưu trên máy người gửi). Cách tạo lại:
1. Tạo Google Sheet mới → Tiện ích mở rộng → Apps Script
2. Dán nội dung `google-apps-script/Code.gs` → Lưu
3. Triển khai → Tùy chọn triển khai mới → Ứng dụng web → Quyền truy cập: Bất kỳ ai → Triển khai
4. Copy URL `.../exec` → dán vào `js/main.js`: `var SHEET_URL = "URL_vừa_copy";`
