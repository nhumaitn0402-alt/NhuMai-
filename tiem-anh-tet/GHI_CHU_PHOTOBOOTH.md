# Ghi chú bàn giao: Tiệm ảnh Tết lớp mình (27/12/2026)

## Mai đã yêu cầu
- Xem video mẫu https://vt.tiktok.com/ZStL8mrp5/ (kênh Chiên đi dạy, "+30 khung Tết") và gợi ý làm photobooth Tết.
- Làm luôn bản chạy thử 3 khung.
- Chê hình vẽ đầu tiên xấu, xin prompt để tự tạo ảnh bằng ChatGPT, theo phong cách ảnh của cô Chiên.
- Cây mai: cây có các nhánh, không trồng trong chậu, làm nhóm 4.
- Gửi 4 ảnh khung đã tạo, rồi bảo lưu cloud.

## Đã chốt theo ảnh Mai gửi
- 8 khung: Cây mai lớp mình (6 bạn), Cưỡi dê bạn nam, Cưỡi dê bạn nữ, Hashtag Tết, Bao lì xì, Chuyến xe về quê (4 bạn), Bốn ô cửa nhà Tết (4 ảnh), Báo Xuân.
- Chữ không nằm trong ảnh; trang tự đặt tên lớp và lời chúc lên bảng tên.

## Đã bỏ
- Hình vẽ SVG ban đầu, và cây mai trồng trong chậu có 5 bông.

## Mới là gợi ý của Claude, Mai chưa chốt
- Mở miễn phí 3 khung, phần còn lại có phí; chế độ chụp cả lớp rồi xếp nhiều ảnh trên một tờ A4.

## Đã làm
- `index.html`: một tệp, chạy không cần mạng, ảnh chỉ xử lý trên máy. Đếm 3 giây, lấy ảnh có sẵn, kéo, phóng, lật ảnh, đổi tên lớp và lời chúc, chọn và kéo hashtag, tải JPG 1200 x 1800, in A4.
- Chụp xong có nút dẫn tới món tương ứng trên web; trang không ghi giá.
- `nguon/`: `trang.html`, `khung.js`, `may.js`, 8 khung `.webp`, `cat-khung.py` (cắt ô hồng #FF00FF), `dong-goi.py` (gộp lại thành `index.html`, cần gói @fontsource/baloo-2 và @fontsource/be-vietnam-pro). Sửa trong `nguon/` rồi đóng gói lại, đừng sửa thẳng `index.html`.
- Kiểm tra trên Chromium với camera giả lập: chụp hoặc lấy ảnh có sẵn, tải về ở cả 8 khung; in một trang; màn hình điện thoại; máy không có camera.
- Trên Google Drive của Mai đang là bản cũ 4 khung.

## Còn dở
- Chưa thử camera thật và khuôn mặt thật, nhất là ô mặt nhỏ ở khung Cây mai. Mức phóng sẵn là 1.7, nằm trong `khung.js`.
- Khung Mâm ngũ quả (5 bạn): đã đưa prompt, chờ Mai gửi ảnh.
- Chưa đưa lên web.
- Không có tệp bản in riêng; in từ nút "In khổ A4". Ảnh gốc Mai gửi chưa lưu ở đây, chỉ có bản đã cắt ô.

## Chờ Mai quyết
- Cây mai giữ 6 bạn như ảnh đã gửi, hay làm lại 4 bạn như lời dặn.
- Có đưa lên comaitieuhoc-web.netlify.app không, khung nào miễn phí.
