# Báo cáo kiểm tra mã nguồn BINEC 2.0 và phạm vi nâng cấp 3.0

## 1. Tệp nguồn được kiểm tra

- Tệp người dùng gửi: `index(4).html`.
- Kích thước gốc: khoảng 621 KB; tài liệu HTML một trang, có 476 dòng.
- Mã JavaScript ứng dụng nằm trong một script inline; dữ liệu thư viện được nhúng trong thẻ JSON `siteData`.
- Không phát hiện API backend, `fetch`, XMLHttpRequest, cookie session, IndexedDB hay luồng đăng nhập trong mã JavaScript nguồn. Danh sách học liệu đã lưu dùng `localStorage` trên từng trình duyệt.
- Giao diện nguồn đã có thư viện ngành, lọc/tìm kiếm, hồ sơ nghề nghiệp, từ điển, nội dung 4 kỹ năng, công cụ giảng viên và liên hệ.

## 2. Kiểm kê dữ liệu nguồn

| Thành phần | Số lượng |
|---|---:|
| Lĩnh vực | 24 |
| Ngành/lộ trình | 47 |
| Mã ngành gốc | 13 |
| Lộ trình bổ sung mã tham chiếu nội bộ `REF-*` | 34 |
| Từ vựng | 263 |
| Mẫu câu | 201 |
| Hội thoại | 82 |
| Tình huống | 81 |
| Câu hỏi luyện tập | 183 |
| Kết quả học tập | 175 |
| Bối cảnh nơi làm việc | 141 |
| Hồ sơ nghề nghiệp | 141 |

Các kiểm tra cấu trúc xác nhận 24 mã lĩnh vực duy nhất, 47 mã lộ trình duy nhất, mọi lộ trình trỏ tới lĩnh vực tồn tại, danh sách mã ngành trong từng lĩnh vực khớp dữ liệu thực tế và tất cả chỉ số đáp án của bài tập nằm trong phạm vi lựa chọn. Mã `REF-*` vẫn được ghi chú là mã nội bộ, không phải mã tuyển sinh chính thức.

## 3. Các thay đổi kỹ thuật trong BINEC 3.0

- Giữ nguyên thư viện và nội dung học tập hiện hữu trên trang chủ; thêm lối vào cổng tài khoản.
- Tách dữ liệu JSON chuẩn để cổng LMS và thư viện dùng chung một nguồn dữ liệu.
- Bổ sung Pages Functions API, D1 schema/seed, đăng ký/đăng nhập, phiên cookie, vai trò, ghi danh, tiến độ, quản trị tài khoản/khóa học và phân công giảng viên.
- Thêm workflow GitHub Actions chạy test → build → D1 seed/migration → deploy Wrangler Pages vào project cũ theo slug cấu hình.
- Lưu snapshot HTML gốc trong `archive/` để đối chiếu.

## 4. Kết quả kiểm thử đã thực hiện trong môi trường dựng gói

- 10/10 bài test Node.js đạt.
- JavaScript client và toàn bộ Pages Functions qua `node --check`.
- Tất cả đường dẫn import tương đối trong Functions đã được kiểm tra tồn tại.
- D1 schema và seed đã chạy thành công bằng SQLite tương thích; tạo đúng 24 fields, 47 courses, 282 lesson slots; `PRAGMA foreign_key_check` không báo lỗi.
- Chạy lại schema/seed lần thứ hai không nhân đôi dữ liệu, xác nhận seed idempotent.
- Build tĩnh tạo thành công thư mục `dist/`.

## 5. Phạm vi xác nhận và điều chưa thể xác nhận

Các kết quả trên xác nhận mã nguồn, dữ liệu, cú pháp, build và logic schema trong môi trường kiểm thử cục bộ. Chưa có quyền truy cập Cloudflare account, D1 production, GitHub Actions secrets hoặc deployment project của người dùng trong phiên này. Vì vậy chưa thể xác nhận API chạy trực tiếp trên Cloudflare, phiên đăng nhập thực tế qua edge, khả năng tương thích chính xác của cấu hình tài khoản hoặc việc URL production cũ vẫn hoạt động sau deploy. Cần hoàn tất checklist triển khai và smoke test trên project hiện hữu trước khi thông báo học viên.
