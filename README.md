# BINEC 3.0 LMS — Cloudflare Pages + D1

BINEC 3.0 được nâng cấp từ tệp HTML BINEC 2.0 người dùng cung cấp. Giao diện thư viện hiện tại được giữ làm trang chủ; dữ liệu học tập được tách thành JSON dùng chung cho cổng LMS.

## 1. Nội dung đã được kế thừa

- 24/24 lĩnh vực đào tạo.
- 47/47 ngành và lộ trình (13 hồ sơ mã ngành gốc và 34 lộ trình tham khảo mang mã nội bộ `REF-*`, đúng theo ghi chú trong dữ liệu nguồn).
- Giữ nội dung song ngữ, mô tả ngành, kiến thức cốt lõi, chuyên môn, nghề nghiệp, bối cảnh nơi làm việc, từ vựng, IPA, ví dụ, mẫu câu, hội thoại, tình huống, bài tập và giải thích đáp án.
- Dữ liệu chuẩn: `public/data/catalogue.json`. Bản HTML trang chủ cũng giữ dữ liệu nhúng để thư viện BINEC 2.0 tiếp tục hoạt động như trước.
- Bản gốc đính kèm được lưu tại `archive/index-binec-2.0-original.html` để đối chiếu/khôi phục.

## 2. Chức năng LMS trong gói này

- Đăng ký và đăng nhập bằng email/mật khẩu; mật khẩu được băm PBKDF2-SHA-256 với salt riêng.
- Phiên đăng nhập bằng cookie `HttpOnly`, `SameSite=Lax`, thời hạn 7 ngày; không lưu token phiên trong localStorage.
- Ba vai trò: học viên, giảng viên, quản trị viên. Đăng ký công khai chỉ tạo vai trò học viên.
- Học viên ghi danh lộ trình và lưu tiến độ 6 phần: tổng quan, từ vựng, mẫu câu, hội thoại, tình huống, luyện tập.
- Giảng viên xem khóa học được phân công và số liệu ghi danh/tiến độ tổng hợp.
- Quản trị viên quản lý vai trò/trạng thái tài khoản, bật/tắt hiển thị khóa học và phân công giảng viên.
- D1 lưu tài khoản, phiên, ghi danh, tiến độ, phân công và audit log. Nội dung học liệu song ngữ vẫn được phục vụ từ JSON tĩnh để tải nhanh và giữ nguyên nội dung gốc.
- API có kiểm tra cùng nguồn gốc, giới hạn tốc độ cho đăng nhập/đăng ký/khởi tạo admin và phân quyền phía máy chủ.

## 3. Cấu trúc dự án

```text
public/
  index.html                 Trang thư viện BINEC kế thừa
  account.html               Cổng tài khoản/LMS
  assets/lms.css             Giao diện LMS
  assets/account.js          Logic giao diện LMS
  data/catalogue.json        Dữ liệu 24 lĩnh vực / 47 lộ trình
functions/
  _lib/                      Auth, cookie, crypto, rate limit, HTTP helpers
  api/auth/                  Register, login, logout, me, bootstrap admin
  api/                       Courses, enrollments, progress
  api/admin/                  Quản trị user, khóa học, phân công
  api/teacher/                Tổng quan giảng viên
migrations/
  0001_schema.sql            D1 schema
  0002_seed_catalogue.sql    Seed 24 lĩnh vực, 47 khóa, 282 phần học
.github/workflows/deploy.yml Test → migrate D1 → deploy Cloudflare Pages
```

## 4. Cấu hình Cloudflare một lần

**Quan trọng để giữ URL cũ:** không tạo Pages project mới, không xóa project hiện tại. URL mục tiêu là:

`https://tienganhgiaotiepchonguoidilam.pages.dev`

Tên project Pages thường là `tienganhgiaotiepchonguoidilam`; hãy xác nhận trong Cloudflare Dashboard trước khi chạy deploy. Workflow đang nhắm đến project có đúng tên đó. Nếu tên project trong Dashboard khác, sửa `--project-name` ở `.github/workflows/deploy.yml` cho khớp.

1. Mở Cloudflare Dashboard → **Workers & Pages** → chọn đúng Pages project hiện đang phục vụ URL cũ.
2. Tạo một D1 database tên chính xác `binec-lms` (Workers & Pages → D1 SQL Database → Create).
3. Trong Pages project → **Settings → Bindings → Add → D1 database bindings**, thêm binding:
   - Variable name: `DB`
   - D1 database: `binec-lms`
   - Áp dụng cho Production; cấu hình Preview nếu cần. Sau khi thêm binding, redeploy project để binding có hiệu lực.
4. Trong Pages project → **Settings → Variables and Secrets**, thêm secret:
   - `ADMIN_SETUP_TOKEN`: một chuỗi ngẫu nhiên dài, tối thiểu 32 ký tự. Không commit secret vào GitHub.
5. Trong GitHub repository → **Settings → Secrets and variables → Actions → New repository secret**, tạo:
   - `CLOUDFLARE_API_TOKEN`: API Token có quyền Account **Cloudflare Pages: Edit** và **D1: Edit** trên đúng account.
   - `CLOUDFLARE_ACCOUNT_ID`: Account ID của Cloudflare.
6. Trong Pages project, đặt Compatibility Date của Functions ít nhất là `2026-12-04` và đảm bảo production branch khớp nhánh GitHub đang deploy (`main` hoặc `master`).
7. Nếu Pages project đang bật Git automatic build riêng, chỉ giữ một cơ chế deploy. Gói này dùng GitHub Actions để chạy test, áp dụng D1 và deploy; tránh để hai pipeline cùng deploy một commit.

## 5. Đưa mã nguồn lên GitHub và tự động deploy

1. Giải nén gói ZIP.
2. Đưa toàn bộ nội dung thư mục `BINEC-3.0-LMS` vào repository GitHub hiện có, giữ nguyên cấu trúc thư mục và các tệp ẩn như `.github/workflows/deploy.yml`.
3. Commit/push lên nhánh `main` hoặc `master`.
4. Sau khi đã cấu hình Cloudflare D1 binding và hai GitHub secrets ở mục 4, vào GitHub → **Actions** → chạy workflow **BINEC 3.0 - Test, migrate D1 and deploy Pages** bằng **Run workflow** nếu lần push đầu tiên diễn ra trước khi secrets được thiết lập.
5. Workflow sẽ chạy kiểm thử, build, chạy hai tệp SQL theo cách idempotent và deploy vào Pages project cũ. Các lần push tiếp theo sẽ tự chạy.

Thiết lập deploy dùng Wrangler Pages Direct Upload tới project đã có tên; cách này tránh phải đổi hostname `pages.dev` sang một Pages project mới. Không thể bảo đảm URL cũ nếu project hiện tại đã bị xóa/đổi tên hoặc slug thực tế khác; hãy xác nhận trước lần deploy đầu tiên.

## 6. Khởi tạo tài khoản quản trị đầu tiên

Sau khi deploy thành công và D1 migrations hoàn tất, kiểm tra `https://tienganhgiaotiepchonguoidilam.pages.dev/api/health` phải trả về `status: ok` và `database: connected`.

1. Mở `https://tienganhgiaotiepchonguoidilam.pages.dev/account.html`.
2. Chọn tab **Quản trị lần đầu**.
3. Nhập đúng `ADMIN_SETUP_TOKEN` đã đặt trong Cloudflare, họ tên, email và mật khẩu quản trị (tối thiểu 12 ký tự).
4. Chức năng khởi tạo chỉ hoạt động khi chưa có tài khoản admin. Sau khi tạo thành công, nên xóa secret `ADMIN_SETUP_TOKEN` khỏi Cloudflare Pages để đóng bề mặt khởi tạo.
5. Đăng xuất/đăng nhập lại bằng tài khoản admin; từ đó cấp vai trò giảng viên trong bảng quản trị.

Không có tài khoản/mật khẩu admin mặc định được nhúng trong source.

## 7. Kiểm thử tại máy trước khi deploy

Yêu cầu Node.js 20 trở lên.

```bash
npm test
npm run build
```

Chạy local với Cloudflare Pages emulator sau khi cài Wrangler:

```bash
npx wrangler@4 d1 execute binec-lms-local --local --config wrangler.local.toml --file=./migrations/0001_schema.sql
npx wrangler@4 d1 execute binec-lms-local --local --config wrangler.local.toml --file=./migrations/0002_seed_catalogue.sql
```

Tạo tệp `.dev.vars` (không commit) có một dòng `ADMIN_SETUP_TOKEN=` với chuỗi ngẫu nhiên dài, rồi chạy:

```bash
npx wrangler@4 pages dev dist --config wrangler.local.toml
```

Local D1 được tách riêng với D1 production. Không dùng dữ liệu production để thử nghiệm.

## 8. Giới hạn cần biết trước khi mở rộng

Đây là bản LMS MVP có backend thật, không phải tuyên bố chứng nhận an toàn hoặc hệ thống thương mại hoàn thiện. Trước khi mở đăng ký diện rộng nên bổ sung/kiểm thử: xác minh email, luồng quên/đặt lại mật khẩu, Turnstile chống bot, chính sách quyền riêng tư/điều khoản, sao lưu D1 định kỳ, giám sát lỗi và kiểm thử tải/bảo mật độc lập. Chưa tích hợp thanh toán, upload tệp học liệu, chấm điểm bài tập có lưu kết quả phía máy chủ, email thông báo hoặc phòng học video. Nội dung gốc được giữ nguyên; việc hiệu đính học thuật chuyên ngành cần chuyên gia từng lĩnh vực thẩm định.

## 9. Bảo vệ dữ liệu và rollback

- Không đưa API token, `ADMIN_SETUP_TOKEN`, mật khẩu hoặc dữ liệu học viên vào Git.
- Trước khi chuyển production, tạo backup D1 và lưu bản deployment hiện tại.
- Nếu có lỗi sau deploy, rollback về deployment Pages trước đó trong Dashboard; không xóa D1.
- Không thay/xóa project Pages cũ trong quá trình kiểm tra.
