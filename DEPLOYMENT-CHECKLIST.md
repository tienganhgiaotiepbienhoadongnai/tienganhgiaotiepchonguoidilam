# Checklist triển khai BINEC 3.0

## Trước khi deploy production

- [ ] Xác nhận Pages project hiện tại đúng là project cấp URL `tienganhgiaotiepchonguoidilam.pages.dev`.
- [ ] Backup deployment đang chạy và database hiện có (nếu có).
- [ ] Tạo D1 database `binec-lms`.
- [ ] Thêm D1 binding tên `DB` vào đúng Pages project, cả Production và Preview nếu dùng.
- [ ] Thêm Cloudflare secret `ADMIN_SETUP_TOKEN`.
- [ ] Thêm GitHub Actions secrets `CLOUDFLARE_API_TOKEN` và `CLOUDFLARE_ACCOUNT_ID`.
- [ ] Kiểm tra Pages project slug trong `.github/workflows/deploy.yml`.
- [ ] Kiểm tra production branch là `main` hoặc `master`.
- [ ] Chỉ dùng một pipeline deploy; nếu dùng GitHub Actions trong gói này thì tạm dừng automatic build khác của Pages.
- [ ] Chạy `npm test` và `npm run build` trước khi push.

## Sau khi deploy

- [ ] `/` hiển thị thư viện BINEC.
- [ ] `/account.html` tải được cổng LMS.
- [ ] `/api/health` trả `status: ok`, `database: connected`.
- [ ] `/data/catalogue.json` tải đủ 24 lĩnh vực, 47 lộ trình.
- [ ] Tạo admin đầu tiên; sau đó xóa `ADMIN_SETUP_TOKEN` khỏi Pages Secrets.
- [ ] Đăng ký một tài khoản học viên thử nghiệm.
- [ ] Ghi danh một khóa học, hoàn thành một phần học, đăng xuất/đăng nhập lại và xác nhận tiến độ còn nguyên.
- [ ] Cấp vai trò giảng viên và phân công một khóa học.
- [ ] Kiểm tra quyền admin/teacher/learner bằng các tài khoản riêng.
- [ ] Kiểm tra trên điện thoại và trình duyệt desktop.
- [ ] Xác nhận URL cũ vẫn hoạt động trước khi thông báo học viên.

## Nguyên tắc rollback

Nếu kiểm tra không đạt, rollback deployment Pages trước đó. Không xóa Pages project, không xóa D1 database, không chạy migration phá hủy dữ liệu.
