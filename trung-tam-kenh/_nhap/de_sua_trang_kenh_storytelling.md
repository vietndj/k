# Đề: Sửa trang kênh theo logic storytelling mới (anh đã CHỐT 14/12)

Đọc kỹ: `/Users/vietmac/Documents/CODE/k/trung-tam-kenh/_nhap/storytelling_logic_moi.md` (mục 2, 5, 6, 7 và đặc biệt mục 9 là bản mới nhất, thay mục 3 và 8). Hồ sơ nguồn: `_nhap/storytelling_ho_so.md`.

## Việc
0. Sao lưu trước: chép `/Users/vietmac/Documents/CODE/k/trung-tam-kenh/` sang `/Users/vietmac/Documents/CODE/k/_backup/trung-tam-kenh_20261214/`.
1. Storytelling KHÔNG còn là định dạng. Thang định dạng còn 4 theo trục hình: thu giọng + cảnh trám, đi bộ nói, ngồi nói chuyên gia, nói không kịch bản. Sửa `index.html`, `05-dinh-dang-2.0.html`, `megaprompt2.0.html`, `logic44.html`, `khongkichban.html` cho khớp.
2. Trang kỹ thuật mới `dinh-dang/lat-cat-that.html` (đi chung nhóm kỹ thuật nền với 5.6, 5.7): công thức 4 bước + 2 phép thử + ví dụ Taylor Swift, Adele, cà phê, 2 chuyện thật của anh (mục 9); luật Tầng 3 theo chủ thể và luật kết bài (mục 5); 4 câu hỏi học viên (mục 8). Không bịa chi tiết ngoài nguồn.
3. `storytelling2.0.html` đổi thành bài tập tổng hợp (không phải định dạng), trỏ sang trang lát cắt.
4. Mỗi trang định dạng thêm mục ngắn "Cài lát cắt" (mục 6).
5. Dọn: `04-niem-tin.html` bỏ "2.5 là đích đến của lời thoại", thay bằng luật mục 9; chữ "Tầng 3" chỉ nghĩa nỗi sợ gốc (đổi tên ở `logicquay.html`, MASTER nghĩa chia sẻ chuyên môn → không sửa MASTER, chỉ trang kênh); gương: thống nhất "gương phẳng" = đúng.
6. Văn: xưng mình/anh chị, gu GU_VIET.md, không chữ FEDU, không dùng ca An đèn đá/Hà BĐS/Huê spa.
7. Chép bản đã sửa sang `/Users/vietmac/Documents/CODE/kenh.fedu.vn/` theo cách các lần trước (KHÔNG dùng ship.py --site k). Không deploy nếu nghiệm thu trượt.

## NGHIỆM THU
- `test -f /Users/vietmac/Documents/CODE/k/_backup/trung-tam-kenh_20261214/index.html` → có.
- `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:9188/k/trung-tam-kenh/dinh-dang/lat-cat-that.html` → 200; tương tự `index.html`, `05-dinh-dang-2.0.html` → 200.
- `grep -c "All Too Well\|Someone Like You" k/trung-tam-kenh/dinh-dang/lat-cat-that.html` ≥ 2.
- `grep -c "đích đến của lời thoại" k/trung-tam-kenh/04-niem-tin.html` = 0.
- `grep -ci "An đèn đá\|Huê\|Hà BĐS" ` trên các file đã sửa = 0.
- Chụp ảnh trang lát cắt + trang 05 (Playwright, 1440px) lưu `_nhap/anh_nghiem_thu/`.

## Trả kết quả
≤15 dòng: file đã sửa, link 9188 các trang, đường dẫn ảnh. Xong gửi Telegram bot 1.
