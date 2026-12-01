# Bách khoa toàn thư Tiếng Anh Giao Tiếp Chuyên Ngành
# Encyclopedia of Professional English — 24 Fields & 377 University Majors

Website tĩnh song ngữ Việt–Anh (HTML/CSS/JavaScript/JSON), có thể triển khai miễn phí trên GitHub Pages và Cloudflare Pages.

## Trải nghiệm người dùng / User experience
- Toàn bộ nhãn giao diện chính hiển thị song ngữ Việt–Anh.
- Danh sách 24 lĩnh vực và tất cả hồ sơ ngành đã có dữ liệu được hiển thị ngay khi mở trang.
- Người học không cần đăng ký, đăng nhập hay nhập thông tin để xem bài.
- Ô tìm kiếm và sắp xếp chỉ là tiện ích tùy chọn; người học có thể bỏ qua và chọn thẳng lĩnh vực/ngành.
- Chọn một ngành để xem chương học: giới thiệu, kiến thức cốt lõi, chuyên ngành, vị trí việc làm, từ vựng IPA, ví dụ song ngữ, mẫu câu, hội thoại, tình huống và bài tập.

## Chạy thử / Run locally
- Mở thư mục bằng VS Code và chạy Live Server, hoặc chạy `python -m http.server 8000`.
- Truy cập `http://localhost:8000`.
- Không mở trực tiếp bằng `file://`, vì trình duyệt có thể chặn `fetch()` JSON.

## Triển khai Cloudflare Pages
1. Đẩy toàn bộ nội dung thư mục lên GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command: để trống.
4. Build output directory: `/`.
5. Deploy.

## Triển khai GitHub Pages
Settings → Pages → Deploy from a branch → chọn `main` và `/ (root)`.

## Cấu trúc
- `index.html`: giao diện song ngữ.
- `styles.css`: giao diện responsive.
- `app.js`: hiển thị danh sách mặc định, lọc/tìm kiếm tùy chọn, mở chương học và kiểm tra đáp án.
- `data/fields.json`: 24 lĩnh vực khung.
- `data/majors.json`: dữ liệu học tập mẫu cho các ngành hiện có.
- `data/major.schema.json`: cấu trúc dữ liệu chuẩn để mở rộng.

## Trạng thái nội dung — cần đọc trước khi công bố
Phiên bản này có **24 lĩnh vực khung và 13 ngành mẫu**, không phải 377 ngành đã hoàn thành. Mỗi ngành mẫu hiện chỉ có một bộ nội dung khởi đầu, chưa đạt định mức 100 từ vựng, 100 mẫu câu, 50 hội thoại, 50 tình huống và 50 bài tập. Không nên quảng bá đây là bộ 377 ngành hoàn chỉnh.

Để hoàn thành quy mô đề ra, cần:
1. Xác minh danh mục chính thức, mã ngành và nhóm ngành theo văn bản có hiệu lực tại ngày phát hành.
2. Nhập đủ ngành và liên kết đúng lĩnh vực.
3. Biên soạn nội dung riêng cho từng ngành; không sao chép nguyên bộ nội dung rồi thay tên ngành.
4. Rà soát bản dịch, IPA, ngữ cảnh nghề nghiệp bởi biên tập viên tiếng Anh và chuyên gia ngành.
5. Bổ sung âm thanh, bài nghe, ghi âm nói, rubric và dữ liệu tiến độ nếu phát triển nền tảng học tập nâng cao.

## Bài kiểm tra và CEFR
Một bài trắc nghiệm 50 câu không thể tự đo đầy đủ Listening, Speaking, Reading và Writing. Điểm CEFR chỉ nên là tham chiếu; không phải chứng chỉ. IELTS, TOEFL iBT, TOEIC và PTE Academic có cấu trúc/thang điểm khác nhau, vì vậy không tự quy đổi điểm nếu chưa có phương pháp kiểm định. Cần tách đánh giá từng kỹ năng, đặc biệt Speaking và Listening.

## Danh mục pháp lý
Đối chiếu Thông tư 09/2022/TT-BGDĐT và văn bản sửa đổi/thay thế có hiệu lực tại ngày triển khai. Thông tin về Thông tư 74/2026/TT-BGDĐT cần được kiểm tra lại thời điểm hiệu lực và phụ lục chính thức trước khi dùng làm căn cứ mã ngành. Không mặc định mã ngành mẫu trong dữ liệu hiện tại đã được xác nhận theo danh mục mới.

## Mở rộng dữ liệu
Mỗi ngành có các trường `code, vi, en, field, description, core, specializations, careers, level, vocabulary, expressions, dialogues, situations, practice`, cùng các trường mở rộng `learning_outcomes` và `workplace_contexts`. Xem `data/major.schema.json`.

## License
Mã nguồn nền tảng được cung cấp để tùy chỉnh và phát triển. Nội dung chuyên ngành cần được rà soát chuyên môn trước khi sử dụng trong đào tạo chính thức.


## Final release branding and contact

Project name: **Communicative English for All**. The supplied banner is stored at `assets/banner.webp` and displayed responsively without cropping or distortion (`width: 100%; height: auto; object-fit: contain`). The footer includes the Biên Hoà centre contact details and the supplied Google Maps embed.

**Trung Tâm Tiếng Anh Giao Tiếp Biên Hoà**  
Địa chỉ: Số 19/6 Đường Thầy Trần, khu phố 6, phường Long Bình, thành phố Đồng Nai (ngay công viên 30/4 Hố Nai – hông giáo xứ Hà Nội).  
Hotline: 0903774745 – Thầy Trần.
