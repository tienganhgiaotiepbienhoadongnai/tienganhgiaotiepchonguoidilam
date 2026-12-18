# BINEC – Communicative English for All

Website tĩnh (không cần build). Tất cả tệp nằm ở thư mục gốc.

| Tệp | Vai trò |
|---|---|
| `index.html` | Trang chính; dữ liệu 24 lĩnh vực / 47 ngành nằm trong thẻ `siteData` |
| `binec.css`, `binec.js` | Giao diện và logic |
| `hero.webp`, `og.jpg`, `favicon.svg` | Ảnh đầu trang, ảnh chia sẻ, biểu tượng |
| `sitemap.xml`, `robots.txt`, `_headers` | SEO và header cho Cloudflare Pages |
| `google…html`, `BingSiteAuth.xml`, `yandex…html` | Xác minh công cụ tìm kiếm (giữ nguyên) |

## Điền thông tin lớp học
Mở `binec.js`, tìm `SITE_PROFILE` và điền `teacherBio`, `schedule`, `fees`, `testimonials`. Trường để trống sẽ tự ẩn.

## Triển khai
Cloudflare Pages: không cần lệnh build, thư mục xuất bản là thư mục gốc. Sau khi deploy, mở `/` và kiểm tra trên điện thoại.

## Lưu ý
Mở trực tiếp `index.html` bằng file vẫn chạy được. Học liệu cần được thẩm định chuyên môn trước khi dùng như tài liệu chính thức.
