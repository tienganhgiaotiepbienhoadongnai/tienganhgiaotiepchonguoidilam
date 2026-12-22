# Tiếng Anh Giao Tiếp Cho Người Đi Làm
- SEO các tab, tên, địa chỉ, SĐT: `seo.config.json`. Mẫu SEO trang ngành/nghề/lĩnh vực: hàm `meta` trong `build.js`.
- Nội dung, giao diện: `template.html`, `data.js`, `binec.js`, `binec.css`. KHÔNG sửa các file .html được build ra.
- Build: `npm ci && npm run build`. Đẩy lên nhánh `main` thì GitHub Actions tự build và commit.
- Thêm ngành (bài mới): thêm vào `majors` trong `data.js`.
- Thêm tab: thêm `<section id="...">` vào `template.html` (kèm liên kết menu `#id`), rồi thêm một mục vào `tabs` trong `seo.config.json`.
- Cloudflare Pages: không cần lệnh build, thư mục xuất là gốc `/`. `node_modules` không được commit.
- Link cũ dạng `#neo` được chuyển bằng JavaScript (máy chủ không nhận được phần sau dấu #, nên không làm 301 được).
