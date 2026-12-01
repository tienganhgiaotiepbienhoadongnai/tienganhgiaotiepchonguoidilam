# Hướng dẫn triển khai / Deployment guide

1. Giải nén ZIP / Extract the ZIP archive.
2. Kiểm tra và cập nhật dữ liệu / Review and update the data files.
3. Đẩy thư mục dự án lên GitHub / Push the project folder to GitHub.
4. Cloudflare Pages: connect repository; leave build command empty; set output directory to `/`.
5. GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## Kiểm tra trước khi phát hành / Pre-release checklist
- [ ] Xác minh mã ngành theo danh mục pháp lý hiện hành / Verify official major codes.
- [ ] Kiểm tra nội dung song ngữ và IPA / Review bilingual copy and IPA.
- [ ] Đảm bảo danh sách mặc định hiển thị, không bắt buộc nhập dữ liệu / Ensure browse-first experience; no required form.
- [ ] Kiểm thử trên điện thoại và máy tính / Test mobile and desktop.
- [ ] Kiểm tra các liên kết và dữ liệu JSON / Validate links and JSON.
