# Đề: Tổng hợp TOÀN BỘ logic storytelling của anh Việt (hồ sơ thô cho não)

Dùng kỹ năng: kho-logic (nếu hợp), tim-video (tra lời thoại). Chỉ ĐỌC và TỔNG HỢP. Không sửa trang thật nào.

## Mục tiêu
Anh Việt đang nghĩ lại định dạng storytelling. Gom mọi thứ anh từng nói/viết về storytelling (kể chuyện, lát cắt thật, kể chuyện đời, cầu nối nghề) để não (Claude) viết lại logic mới sắc hơn. Nhà máy KHÔNG viết logic mới, chỉ gom đủ, trích nguyên văn, chỉ ra chỗ mâu thuẫn.

## Nguồn phải quét (tối thiểu, tự mở rộng thêm)
1. `/Users/vietmac/Documents/CODE/k/trung-tam-kenh/` toàn bộ (đặc biệt `dinh-dang/storytelling*.html`, `05-dinh-dang*.html`, `04-niem-tin.html`, `megaprompt2.0.html`, `khongkichban.html`, `logicquay.html`, `logic44.html`, `index.html`) + bản `kenh.fedu.vn/`.
2. Kho ý tưởng (kho v2: taxonomy_v2, labels_v2, kho.html) và mọi trang trong kho có chữ storytelling/kể chuyện/lát cắt.
3. `MASTER_CONTEXT_FEDU.md`, `KENH_FEDU_COMPACT.md`, `GU_VIET.md`, kỹ năng `3-tang`, `kich-ban-yap` (`~/.gemini/config/skills/`).
4. Kịch bản: `/Users/vietmac/Documents/CODE/kichban.fedu.vn/_vault/` (bài 28 + mọi bài khác có storytelling) và lời gốc `_vault/_loigoc/*.yaml`. Bài 28 = SUY NGHĨ MỚI của anh, trích riêng.
5. Lời thoại video: `python3 "/Users/vietmac/Documents/CODE/file.fedu.vn/tim_video.py" "storytelling"`, "kể chuyện", "lát cắt", "câu chuyện của mình" → lấy đoạn anh nói kèm mốc giây.
6. Nháp trước: `k/trung-tam-kenh/_nhap/storytelling.html`.
Dùng `grep -ril "storytelling\|kể chuyện\|lát cắt" ` trên `/Users/vietmac/Documents/CODE` (bỏ node_modules, .git, ảnh/video) để không sót.

## Đầu ra: `/Users/vietmac/Documents/CODE/k/trung-tam-kenh/_nhap/storytelling_ho_so.md`
A. Bảng nguồn: đường dẫn:dòng, ngày sửa, 1 dòng nói nguồn đó định nghĩa storytelling thế nào.
B. Dòng thời gian logic: storytelling đổi vị trí/định nghĩa qua các bản (bậc 04 → 5.4 → bài 28...), trích nguyên văn.
C. Mọi định nghĩa/luật/công thức hiện có (3 nhịp, 4 mẩu thật, cầu nối 5s, Tầng 3/T2.5, tỷ lệ lộ mặt...), trích nguyên văn + nguồn.
D. Kho ví dụ: mọi ca/chuyện thật (của anh, học viên, kênh mẫu) kèm số liệu, nguồn. Đánh dấu ca nào là chuyện THẬT của anh. Gắn cờ ⚠️ ca bị cấm: An đèn đá, Hà BĐS, Huê spa, và ca nào ghi "học viên" mà chưa chắc học đủ.
E. Lời anh nói về storytelling trong video (mốc giây, trích ≤3 câu mỗi đoạn).
F. Chỗ mâu thuẫn/vênh giữa các nguồn (đặc biệt: định dạng hay kỹ thuật), mỗi chỗ trích 2 phía.
G. Khoảng trống: câu hỏi mà chưa nguồn nào trả lời.
Trích nguyên văn, không diễn giải hoa mỹ. Dài bao nhiêu cũng được, nhưng phần đầu có tóm 15 dòng.

## NGHIỆM THU
- `test -f "/Users/vietmac/Documents/CODE/k/trung-tam-kenh/_nhap/storytelling_ho_so.md" && find "/Users/vietmac/Documents/CODE/k/trung-tam-kenh/_nhap/storytelling_ho_so.md" -mmin -240` → in ra đường dẫn.
- `grep -cE "^## ?[A-G]\." storytelling_ho_so.md` → 7.
- Mục A ≥ 15 nguồn; mục D ≥ 10 ví dụ; mục E ≥ 3 đoạn video (nếu tim_video có kết quả).
- `git status`/mtime các trang thật trong `k/trung-tam-kenh/` (ngoài `_nhap/`) không đổi.

## Trả kết quả
≤15 dòng: số nguồn, số ví dụ, 3 mâu thuẫn lớn nhất, đường dẫn file. Xong gửi Telegram bot 1.
