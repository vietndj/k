# Bản thiết kế hệ thống khung Slide Figma 3.0 (Đã chốt cùng Quân 1)

## 1. Chẩn đoán gốc: Vì sao 17 khuôn ghép cặp cũ bị đơn điệu khi đưa lên Figma Slide?
17 khuôn `K01..K17` trên `font.fedu.vn` vốn là bản thử chữ đơn lẻ, chưa có cấu trúc của một bài thuyết trình dài hơi. Khi áp vào bài giảng 40–60 trang, hệ thống bộc lộ 4 khoảng trống:
- **Trộn lẫn ý đồ và mật độ chữ:** Gộp "Nhiều chữ" thành một danh mục riêng khiến người làm không biết khi nào dùng khung giải thích, khi nào dùng khung so sánh.
- **Thiếu phân cấp Cấp 1 → Cấp 2 → Cấp 3:** Mục lớn, mục vừa và quy tắc nhỏ đều lặp lại một kiểu thanh tiêu đề đen hoặc bìa số lớn giống nhau, làm người nghe mất phương hướng.
- **Thiếu khung nghiệp vụ thực tế:** Chưa có màn hình thao tác phần mềm kèm số chỉ dẫn `① ② ③`, chưa có sân khấu video kèm nút bấm mở thẳng YouTube, chưa có ma trận `2×2`, tháp lọc người xem, kịch bản 7 câu hay hồ sơ học viên trước/sau.
- **Thiếu bộ linh kiện phụ trợ đồng bộ:** Mũi tên, ngoặc gom nhóm, huy hiệu `VS / HAY / ✓ / ×` trước đây vẽ rời rạc nét `1.5–2px`, chiếu lên màn hình lớn bị mờ nhạt.

## 2. Kiến trúc mới: Hệ 3 trục độc lập (37 khung gốc × Biến thể × 3 bộ phông chữ)
Thay vì nhân bản hàng trăm khuôn cứng, toàn bộ hệ thống tách thành **3 trục độc lập**:
- **Trục 1 — Ý đồ nội dung (8 Danh mục · 37 Khung gốc `S01–S37`):** Mã khung cố định vĩnh viễn, kế thừa toàn bộ 17 khuôn cũ và bổ sung 20 khuôn thực tế còn thiếu.
- **Trục 2 — Biến thể hiển thị:** Mật độ chữ (`S ≤ 25 từ` · `M 26–70 từ` · `L 71–140 từ`, quá 140 từ tự động tách trang), giao diện nền (`Sáng` / `Tối`), số mục (`2–5 mục`) và trạng thái (`normal` / `recap`).
- **Trục 3 — Bộ phông chữ chuẩn kép (`P1 · P2 · P3`):** Tách riêng tên gọi trong Figma (`figma_family`) và tên gọi trên Web (`css_family`), mỗi bộ chỉ định đúng 1 phông cho từng vai trò, cấm trộn lẫn trong cùng 1 bài giảng.

## 3. Phân bổ chi tiết 8 danh mục × 37 khung chuẩn hóa (`S01–S37`)

| Mã danh mục | Vai trò trong bài giảng | Số khung | Danh sách khung & Ánh xạ từ 17 khuôn cũ |
|---|---|---|---|
| **D1 · Điều hướng & Phân cấp** | Mở bài, lộ trình tổng, chuyển Phần (Cấp 1), Chương (Cấp 2), Mục con (Cấp 3) | **6 khung** (`S01–S06`) | `S01` Bìa số neo tràn trái (`K01`) · `S02` Bìa mảng chéo (`K17`) · `S03` Bản đồ lộ trình & biến thể `recap` · `S04` Bìa Phần Cấp 1 nền tối (`K03`) · `S05` Bìa Chương Cấp 2 khối màu 1/3 · `S06` Dải đầu Mục Cấp 3 kèm Khẩu quyết Tracker |
| **D2 · Tuyên bố & Nhịp thở** | Mệnh đề ngắn ≤ 25 từ, tạo điểm nhấn và khoảng nghỉ giữa bài | **5 khung** (`S07–S11`) | `S07` Tuyên ngôn song tấu 1 dòng (`K02`) · `S08` Lật bản chất (Không phải A → Mà là B) · `S09` Một con số neo lớn · `S10` Câu hỏi mở hội trường (`K16`) · `S11` Khoảng lặng 4 câu thơ lục bát (`K15`) |
| **D3 · Giải thích & Đọc hiểu** | Trình bày 40–140 từ thoáng mắt, không tạo bức tường chữ | **4 khung** (`S12–S15`) | `S12` Tạp chí trái neo luận điểm – phải chia mục · `S13` Lưới Bento bất đối xứng 4 ô (`nâng cấp K07`) · `S14` Hai khối nguyên nhân – hệ quả nối cung (`K08`) · `S15` Bảng thông số & Lỗi thường gặp |
| **D4 · So sánh & Đối chiếu** | Đặt cạnh nhau các hướng làm để thấy ngay sự khác biệt | **5 khung** (`S16–S20`) | `S16` Đối chiếu 2 cột Sai `×` / Đúng `✓` (`K05, K06`) · `S17` Trước → Sau có cầu nối 1 thao tác đổi · `S18` Bảng đa tiêu chí ngang nút `HAY/VS` (`K04`) · `S19` Ma trận tư duy `2×2` · `S20` Thang độ lệch `A ↔ B` |
| **D5 · Quy trình & Tầng tâm lý** | Sơ đồ hóa các bước thực hiện, vòng lặp và cấu trúc 3 tầng | **6 khung** (`S21–S26`) | `S21` Chuỗi ngang 3–5 bước (`K10`) · `S22` Trục thời gian triển khai · `S23` Vòng lặp tam giác 3 đỉnh (`K09`) · `S24` Tháp 3 tầng SAFE–REAL–RAW (`K12`) · `S25` Tháp lọc người xem Lurker · `S26` Công thức toán tử `+ × =` |
| **D6 · Bằng chứng & Số liệu** | Chứng minh bằng con số thật, tỷ trọng và kết quả học viên | **4 khung** (`S27–S30`) | `S27` Lưới 100 chấm `90–9–1` (`K13`) · `S28` Thanh tỷ trọng `20/80` & Donut (`K14`) · `S29` Bảng 3–4 chỉ số KPI kèm mức tăng · `S30` Hồ sơ thực tế học viên (nền cũ → kết quả mới) |
| **D7 · Hình ảnh, Video & Thao tác** | Minh họa trực quan cỡ cảnh, clip mẫu và giao diện phần mềm | **4 khung** (`S31–S34`) | `S31` Dải ảnh cỡ cảnh 3–5 khung dọc (`K_GALLERY`, biến thể 1 ảnh tràn) · `S32` Lưới Storyboard 9 cảnh `3×3` · `S33` Sân khấu Video kèm nút mở thẳng YouTube · `S34` Màn hình thao tác có số chỉ dẫn `① ② ③` |
| **D8 · Thực hành & Đóng gói** | Biến bài giảng thành bảng rà soát, kịch bản nói và bài tập | **3 khung** (`S35–S37`) | `S35` Sổ biên lai kiểm tra trước khi quay (`K11`) · `S36` Khung kịch bản mẫu 7 câu có mốc giây · `S37` Bài tập tại chỗ & Tổng kết 3 việc làm ngay cuối buổi |

## 4. Quy tắc nhận diện phân cấp trong 0.5 giây & Chống đơn điệu
- **Cấp 1 (Phần lớn — `S04`):** Nền tối tràn màn hình, số thứ tự `460pt`, tiêu đề `112pt`, đáy trang có thanh `PHẦN I · II · III · IV` làm sáng phần đang học.
- **Cấp 2 (Chương — `S05`):** Nền sáng kết hợp mảng màu chiếm `1/3` bên trái, số chương `2.3` cỡ `156pt`, tiêu đề `72pt`.
- **Cấp 3 (Quy tắc / Bài nhỏ — `S06`):** Không tách trang bìa riêng mà đặt thành **Dải đầu ngay trên trang nội dung**, đi kèm hàng chữ **Khẩu quyết Tracker** (ví dụ `ĐƯỜNG · ĐỘNG · SÁNG · GIỜ · TĨNH · VÀO`, mục đang giảng nổi màu đậm, các mục khác mờ).
- **4 khóa chọn khuôn tự động:** `intent` (ý đồ) + `so_muc` (số mục) + `so_tu` (số từ) + `co_anh_so` (chất liệu). Kèm 3 chốt chặn: không lặp 2 khung liền kề, không quá 3 trang liên tiếp cùng danh mục, cứ 5–6 trang chèn 1 trang nhịp thở `D2`.

## 5. Bộ 56 linh kiện Vector nét `3px` & 3 bộ phông chữ chuẩn
- **56 linh kiện phụ trợ (`slide_kit.json`):** Gồm 8 nhóm (Mũi tên dẫn hướng, Ngoặc gom nhóm, Huy hiệu so sánh, Toán tử công thức, Thanh chỉ mục 3 cấp, Khung thiết bị `9:16` / `16:9` / Lưới `3×3`, 16 Icon quay dựng & xây kênh, Linh kiện số liệu). Toàn bộ dùng nét chính `3px` rõ sắc nét trên máy chiếu `1920×1080`.
- **3 bộ phông chữ chuẩn kép:**
  1. **P1 · Biên tập (Mặc định, 100% miễn phí OFL):** `Newsreader` (`FD Newsreader Display`) × `Be Vietnam Pro` × `JetBrains Mono` — hiển thị đồng nhất trên cả Figma lẫn mọi trình duyệt Web.
  2. **P2 · Thực chiến:** Figma & Mac nội bộ dùng `FD Monument Grotesk` × `FD Aeonik` × `FD Monument Grotesk Mono` (Web công khai tự chuyển sang `Archivo` × `Be Vietnam Pro`).
  3. **P3 · Tinh tuyển:** Figma & Mac nội bộ dùng `FD Freight Display` × `FD Untitled Sans` × `FD Aeonik Mono` (Web công khai tự chuyển sang `FD Spectral` × `Be Vietnam Pro`). Vai phụ thơ lục bát dùng `FD Bluu Next`.

## 6. Những việc sẽ triển khai tiếp ngay sau khi anh Việt duyệt trên Web
1. Chốt danh sách phiếu duyệt `Giữ / Sửa / Bỏ` từ trang Web xem trước.
2. Cài bổ sung file `FD Bluu Next` (OFL Việt hóa) vào `~/Library/Fonts` trên máy Mac để Figma Desktop nhận diện vai thơ lục bát.
3. Dựng bộ **Figma Master Components (`FEDU Slide Kit 3.0`)** có Auto Layout & thuộc tính biến thể (`Density`, `Theme`, `Items`).
4. Nâng cấp `tao-slide-pro/scripts/helper.py` đọc trực tiếp `slide_system.json` + `slide_kit.json`, tự động chấm 4 khóa chọn khuôn và nhân bản Component điền nội dung sạch gọn.
