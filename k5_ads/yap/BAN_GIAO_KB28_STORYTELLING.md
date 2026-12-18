# Bàn giao: Kịch bản 28 + Khung Câu Hỏi Nối + Storytelling (13/12/2026)

Luồng cũ: Claude 41fd9f97 (đã dài 163k, dừng).

## Đã xong (đừng làm lại)
- Kịch bản bài 28, anh đã quay xong: `/Users/vietmac/Documents/CODE/k/k5_ads/yap/28-khoa-hoc-khong-lan-nao-giong-lan-nao.md`. Bản vault đã chép: `/Users/vietmac/Documents/CODE/kichban.fedu.vn/_vault/28-khoa-hoc-khong-lan-nao-giong-lan-nao.md` (đã có vòng 5: khúc 2 thêm logic điện ảnh và nhịp, khúc 3 AI xử lý nhịp và cảnh trám, khúc 6 "Kể lan man cho máy, rồi chê nó").
- Lời gốc 5 đợt đã biên tập: `kichban.fedu.vn/_vault/_loigoc/claude_41fd9f97.yaml`, goc-lint 0 lỗi.
- Kỹ năng kich-ban-yap lên V2.5 (khung Câu Hỏi Nối, 5 phép thử, đúc rút bài 28): `~/.claude_tk3/skills/kich-ban-yap/SKILL.md` mục 6 (symlink chung với `~/.gemini/config/skills/kich-ban-yap`), ghi chú ở `references/luong_5_chang.md`.
- Máy soát khung: `~/.gemini/config/skills/kich-ban-yap/scripts/soat_khung.py <file.md>`. Bài 28 ra ĐẠT, 0 lỗi, 0 cảnh báo. Câu tự hỏi kiểu "Lúc đầu mình dạy gì?" được dùng (anh chốt).
- Luồng con storytelling đã giao nhà máy: `conversation://d3dfdbad-125f-45a0-8021-f7e16268420b` (Carbon High), làm nháp `/Users/vietmac/Documents/CODE/k/trung-tam-kenh/_nhap/storytelling.html`, không sửa trang kênh thật.

## Trạng thái hiện tại
- Trang https://kichban.fedu.vn/kb/28-khoa-hoc-khong-lan-nao-giong-lan-nao/ đang là bản vòng 4 (có PIN, 401 là bình thường). Lần build vòng 5 bị dừng giữa chừng (exit 144): file `kb/28-.../index.html` chưa có chữ "chê bốn vòng".

## VIỆC CỦA LUỒNG MỚI
1. Chạy `cd /Users/vietmac/Documents/CODE/kichban.fedu.vn && python3 scripts/kichban_ctl.py build --deploy` (chạy nền, timeout dài; có thể mất >5 phút). Nghiệm thu: `grep -c "chê bốn vòng" kb/28-khoa-hoc-khong-lan-nao-giong-lan-nao/index.html` ≥ 1 và dòng "Deployment complete".
2. Khi luồng con d3dfdbad báo DONE: tự chạy mục NGHIỆM THU của nó (file storytelling.html tồn tại và mới, html_link.py ra link 200, đủ 4 phần: cách cũ, quan điểm, thực hành từng định dạng, phương án trang kênh). Trượt thì trả về luồng con sửa (tối đa 2 vòng). Đạt thì báo anh ≤ 10 dòng kèm nút link 9188.
3. Chờ anh chốt storytelling là định dạng hay kỹ thuật rồi mới giao nhà máy sửa trang kênh thật (`k/trung-tam-kenh/`, chép sang `kenh.fedu.vn/`, không dùng ship.py --site k).

## Luật trả kết quả
- Tiếng Việt, xưng em, gọi anh. Link nội bộ qua html_link.py (curl 200), link web dạng nút Markdown.
- Phiếu cần anh quyết còn treo: 9baf5caa (spotlight_loai_tru), nhắc 1 dòng cuối bài.

## CẬP NHẬT 14/12 (luồng Claude kế tiếp)
- Xong: vòng 5 bài 28 đã deploy; hồ sơ `k/trung-tam-kenh/_nhap/storytelling_ho_so.md`; logic mới `_nhap/storytelling_logic_moi.md` (mục 9 là bản mới nhất: công thức lát cắt 4 bước, ví dụ Taylor Swift/Adele/cà phê).
- Anh CHỐT 14/12: storytelling = kỹ thuật, không phải định dạng. Đã giao nhà máy luồng d3dfdbad đề `_nhap/de_sua_trang_kenh_storytelling.md`. Việc tiếp: khi DONE tự chạy NGHIỆM THU trong đề, đạt thì báo anh ≤10 dòng + link 9188.
- Anh vẫn đang bàn tiếp mục 9 (chưa thuyết phục hẳn): chờ phản hồi về công thức + ví dụ; nếu anh sửa logic thì gửi bổ sung vào d3dfdbad.
- Phiếu 9baf5caa: anh đã làm. Phiếu mới claude_arc_start_cascade_404 (luồng mới không mở được) nhà máy xử lý.
