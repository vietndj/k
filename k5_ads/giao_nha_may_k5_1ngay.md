# K5 đổi sang khóa 1 ngày: sửa 2 video quảng cáo

Thông tin đã chốt (anh Việt, 29/11):
- Khóa K5 học **1 ngày, Chủ nhật 20/12/2026, 9h–17h, Long Biên, Hà Nội**.
- Học phí 5.000.000đ (người thứ 2 cùng cơ sở 4.500.000đ).
- Mọi chữ "2 ngày", "21–22/12", "Thứ 2–3", "ngày 2" trong video đều sai, phải đổi.

## Việc 1: Reel sân cỏ, làm tiếp bản PA1 MasterClass (luồng cũ 9d485479-4c2c-47b6-aeb5-2bad1ebf86d0)

- Thư mục: `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/k5_ads_masterclass_outro/`
- Anh chọn hướng của `Preview_Duoi_PA1_MasterClass.mp4` (đuôi 12s) / bản đủ `K5_Ads_0815_PA1_MasterClass_PullBack.mp4` (63s). Script: `render_pa1.py`, `render_common.py`, `config_slots.py`, `step2_build_audio_mixes.py`.
- Anh nhận xét: "khá ổn nhưng chưa đủ dài, thiếu SFX, nhạc, thông tin chưa đúng".

Yêu cầu:
1. Kéo đuôi lên **khoảng 20 giây** (giữ phần kéo lùi MasterClass, thêm thời lượng cho lưới video các ngành và màn chốt).
2. **Âm thanh:** nhạc MasterClass lấy từ kho nhac.fedu.vn (đã ổn định), có nhịp lên cao trào ở đoạn kéo lùi, né giọng nói. SFX chồng 2–5 lớp theo chuẩn V4 (`sfx-fedu/build_stack_v4.py`): whoosh lúc kéo lùi, tick/pop khi từng ô video hiện, hit trầm ở màn chốt. Giọng các ô vẫn chồng lớp kiểu phim tài liệu.
3. **Sửa chữ:** viên chữ cuối hiện đang ghi "Video Offline · Khóa 5 · 21–22/12 · Long Biên, Hà Nội" → đổi thành **"Video Offline · Khóa 5 · Chủ nhật 20/12 · Long Biên, Hà Nội"**.
4. Thêm **màn chốt 3–4 giây** cuối, chữ to dễ đọc trên điện thoại:
   - Dòng 1: **Học 1 ngày · Chủ nhật 20/12**
   - Dòng 2: 9h–17h · Long Biên, Hà Nội
   - Dòng 3 (nhỏ): Bấm Đăng ký bên dưới để giữ chỗ
   Không in học phí trên video.
5. Ghép đuôi mới vào video 08:15 sân cỏ → ra bản đầy đủ `K5_Ads_0815_1Ngay_PA1.mp4`, 9:16, 1080x1920.
6. Soát toàn bộ video (cả phần nói 08:15): nếu chữ hoặc lời nói có "2 ngày", "ngày 2", "21–22" thì liệt kê mốc giây. Chữ thì sửa luôn; lời nói thì chỉ báo, không cắt.

## Việc 2: Video 07 thuê ngoài (đang chạy trong quảng cáo K5_01)

- Bản đang tải lên Meta: `/Users/vietmac/Documents/CODE/k/k5_ads/vids/2172566910301874.mp4` (61s). Nếu tìm được dự án gốc (Remotion/CapCut) của video 07 thì sửa ở dự án gốc, không tìm được thì vá chữ trên bản này.
- Màn chữ cuối đang ghi **"TỰ TAY CẦM KÊNH CỦA BẠN / 2 ngày bóc tách, Hà Nội"** → đổi dòng dưới thành **"1 ngày · Chủ nhật 20/12 · Hà Nội"**, giữ nguyên font và hiệu ứng cũ.
- Soát cả video 05 (`/Users/vietmac/Documents/CODE/k/k5_ads/vids/1121794480615618.mp4`, 109s) và video 07: liệt kê mọi chỗ chữ hoặc lời nói nhắc "2 ngày", "ngày đầu", "ngày 2", "21–22". Chữ thì sửa, lời nói chỉ báo mốc giây.
- Ra file: `.../k5_ads/vids/K5_vid07_1ngay.mp4` (và `K5_vid05_1ngay.mp4` nếu phải sửa).

## Bàn giao
- KHÔNG tải lên Meta, KHÔNG đụng quảng cáo. Phiên Claude sẽ tự thay video vào quảng cáo (đang PAUSED).
- Xong thì gửi Telegram (bot 1 · Nhanh) cả 2–3 video. Mỗi video chạy `python3 "/Users/vietmac/Documents/CODE/Quản gia/noi_luu_video.py" "<file.mp4>"` và dán khối đó vào câu trả lời, kèm nút Chrome 9000.
- Ghi đường dẫn file thành phẩm vào `/Users/vietmac/Documents/CODE/k/k5_ads/vids/xong_1ngay.json` (khoá: reel, vid07, vid05, cac_moc_noi_2ngay).
