# Hai clip quảng cáo Tiệm ảnh Tết lớp mình (27/12/2026)

| File | Nội dung | Dài |
|---|---|---|
| `clip1_khong-thieu-mot-ai.mp4` + `bia1_…jpg` | Bạn nữ đứng nép ngoài mép ảnh, rồi có chỗ trong Cây mai | 37,6 giây |
| `clip2_ai-dat-de-vo-lop.mp4` + `bia2_…jpg` | Hài, dê trên tivi, bốn bước chụp, đố chọn khung | 63 giây |

Mặt học sinh trong khung là nhân vật minh họa, không phải học sinh thật. Giọng đọc AI (Nhi). Lời đọc và caption ở hai file `.md` cùng tên.

## Đang làm dở
- Thay nhạc nền bằng nhạc Tết Mai tạo: `tet 1.mp3`, `tet 2.mp3` đang ở trên máy của Mai, cần gửi lên. Nhạc trong clip hiện tại là nhạc tạm.
- Thêm hiệu ứng âm thanh: chưa làm, mới có 6 tiếng cơ bản trong `nguon/clip1/hu/`.
- Mai chốt web dùng bộ 8 khung hay 9 khung. Clip 2 nói "tám khung".

## Khi đăng
- Chỉ đăng sau khi Tiệm ảnh đã lên web. Bật nhãn "Nội dung do AI tạo".

## Dựng lại
1. Trong `nguon/clip2`, chép mọi file hình, chữ (`.ttf`) và thư mục `hu` từ `nguon/clip1` sang, giữ nguyên các file clip2 đã có. Chép thêm `nha-tet.webp` từ `tiem-anh-tet/nguon` vào cả hai thư mục.
2. Tạo `giong.wav` từ `nhi.mp3` (clip 1 lùi 0,3 giây, clip 2 lùi 0,15 giây); đổi `nhac.mp3`, `nhac2.mp3` sang `.wav`.
3. `node quay.js thu 1` ra `moc.json`, `python3 tron.py` ra `tieng.wav`.
4. `mkdir ra`, `node quay.js q <từ> <đến>` chụp khung hình (clip 1: 0 đến 1128, clip 2: 0 đến 1890, 30 hình một giây), rồi ghép bằng ffmpeg với `tieng.wav`.
