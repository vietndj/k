# K5: cắt chữ "2 ngày" trong lời nói (video 07 và 05)

Ở lượt trước, phụ đề đã đổi sang "1 ngày" nhưng tiếng vẫn nói "2 ngày". Người xem nghe một đằng, đọc một nẻo, nên phải sửa trước khi chạy quảng cáo.

Cách làm: cắt bỏ đúng đoạn tiếng và hình của các từ đó (cắt mịn, có crossfade âm 20–40ms, không để hụt hơi), rồi dời phụ đề, B-Roll, SFX và nhạc phía sau cho khớp. Mốc whisper ở `/Users/vietmac/Documents/CODE/k/k5_ads/vids/xong_1ngay.json`.

1. **Video 07** (`vids/K5_vid07_1ngay.mp4`): "Ở trong lớp offline **2 ngày** ở Hà Nội" (khoảng 45.86–46.32s) → cắt thành "Ở trong lớp offline ở Hà Nội". Phụ đề đổi thành "Ở trong lớp offline / ở Hà Nội,". Màn chữ cuối giữ "1 ngày · Chủ nhật 20/12 · Hà Nội".
2. **Video 05** (`vids/K5_vid05_1ngay.mp4`): "kỹ thuật cao cấp này, **trong hai ngày** offline ở Hà Nội" (khoảng 84.44–84.92s) → cắt "trong hai ngày" thành "kỹ thuật cao cấp này, offline ở Hà Nội". Phụ đề đổi thành "offline ở Hà Nội". Nếu nghe không tự nhiên thì cắt cả cụm tới hết "ở Hà Nội" và báo lại.
3. Chạy whisper lại cả 2 bản mới, xác nhận không còn "2 ngày", "hai ngày", "ngày 2", "ngày đầu", "21", "22".
4. Ra file `vids/K5_vid07_1ngay_v2.mp4` và `vids/K5_vid05_1ngay_v2.mp4`, rồi ghi vào `vids/xong_1ngay.json` (khóa vid07_v2, vid05_v2, whisper_sach: true/false).
5. KHÔNG tải lên Meta. Xong thì gửi Telegram (bot 1 · Nhanh), kèm khối noi_luu_video.py.
