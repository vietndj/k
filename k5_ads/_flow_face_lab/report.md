# Báo cáo Thực nghiệm Sửa Triệt Để Lỗi Mặt Google Flow (`0512_kb_qc_k5_flow` · `Q1..Q4`)

## 1. Bộ Bằng Chứng Trực Quan & Dữ Liệu Đã Xuất
- **Thư mục Quân 2 & Main đọc trực tiếp:** `/Users/vietmac/Documents/CODE/k/k5_ads/_flow_face_lab/`
  - `closeup_face_compare.jpg` (`1500x3656`): Đối chiếu cận mặt–cổ–vai 1:1 (`300x300`) trên **4 cảnh × 3 trạng thái** (`1.Khép miệng`, `2.Đang nói`, `3.Cử chỉ/Nghiêng`) giữa 5 cột:
    1. `REAL DJI` (Mặt thật gốc cùng thời điểm, LUT D-Log2 + `dji_post_match.cube`)
    2. `V8/V6 Cũ` (Sony Flow góc thẳng crop cận `0.68..0.72`)
    3. `M1` (`DJI M5 Flow Pure` — góc nghiêng trái cỡ trung thoáng `0.78..0.84`, áo mỏng không độn vai, prompt khóa mặt gầy má hóp + tóc ngắn mái tự nhiên + khóa góc 3/4)
    4. `M2/M5` (`DJI Flow + Mặt thật tới sát đường hàm` — Jawline Slimming Pre-Warp + Spatial LAB Relight + Resolution Match `0.72x` + 3-level Ghost-Free Laplacian Pyramid)
    5. `M3` (`Sony V8 Flow + Mặt thật 4K tới sát đường hàm` + Pose Safety Gate)
  - `benchmark_5rows_4scenes.jpg` (`1440x3200`): Toàn khung 9:16 của 5 hàng (`REAL DJI`, `M1`, `M2/M5 Full nói`, `M4/M5-Multi B-Roll 1.1s + Góc nghiêng mặt thật`, `M3 Sony + Mặt thật`) × 4 cột `Q1..Q4`.
  - `broll_4scenes_strip.jpg`: 4 đại cảnh Google Flow mở câu (`1A.mp4` Hội An `1.22s`, `2B.mp4` Vỉa hè trà đá `1.05s`, `3C.mp4` Ban công Hà Nội lên đèn `1.22s`, `4C.mp4` Sau lưng diễn giả hội trường `1.12s`).
  - `_sync_truth_check.jpg` & `_dji_m5_inputs_check.jpg`: Bằng chứng kiểm tra đồng bộ frame 1:1 giữa Input và Flow V2V.
  - `metrics_face_lab.json`: Điểm đo chuẩn với **Frame mặt thật cùng thời điểm** và **8 ảnh Mỏ Neo Vàng thật của anh Việt** (`viet_neutral_master_01..04.jpg`, `dna1..3.jpg`, `viet_vid2026_34_expressive.jpg` — tuyệt đối không dùng `~/.mfx_v3/student_profile/anchors/`).

- **6 bản video Intro nháp 60fps (`1080x1920`, đã có âm thanh 4 lớp + pill `"AI · Google Flow"` + phụ đề Báo Đen `y=1485`, sẵn sàng ghép 1 bước với `ban7_work/p2_yap.mp4`):**
  - `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/intro_M1.mov` — Góc nghiêng trái DJI M5 Flow Pure.
  - `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/intro_M2.mov` — Full nói góc nghiêng trái DJI M5 Flow + Ghép mặt thật tới đường hàm (`Q1..Q4`).
  - `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/intro_M3.mov` — Góc thẳng Sony V8 Flow + Ghép mặt thật Sony 4K.
  - `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/intro_M4.mov` — Multishot: Đại cảnh B-Roll Flow (`1.05–1.22s`) + Góc nghiêng trái `M1` Pure.
  - `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/intro_M5.mov` — Đề xuất Quân 2: Đại cảnh B-Roll Flow (`1.05–1.22s`) + Góc nghiêng trái `M2/M5` ghép mặt thật cả 4 cảnh.
  - `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/intro_M5_best.mov` — Bản chọn lọc theo ngưỡng góc 3D: Đại cảnh B-Roll Flow (`1.05–1.22s`) + Ghép mặt thật cho `Q1, Q3, Q4` (nơi lệch góc 3D `< 4°`, đạt `0.92–0.95` không vết ghép) + giữ `M1 DJI Pure` cho `1.8s` cuối của `Q2` (tránh lệch góc cúi Pitch `18°`).

## 2. Kết Quả Đo Đạc Định Lượng (`metrics_face_lab.json`)

| Cảnh | Chỉ số đối chiếu | `V8 Sony Cũ` | `M1 (DJI M5 Pure)` | `M2/M5 (DJI + Mặt thật)` | `M3 (Sony + Mặt thật)` | Độ lệch Yaw DJI Flow |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Q1 Hội An** | Cosine vs Mặt thật cùng frame | `0.7459` | `0.7329` | **`0.9166`** | `0.7783` | `2.77°` |
| **Q2 Trà đá** | Cosine vs Mặt thật cùng frame | `0.6889` | `0.7023` | `0.7624` *(lệch Pitch)* | `0.8030` *(lệch Pitch)* | `6.02°` *(Pitch ~18°)* |
| **Q3 Ban công** | Cosine vs Mặt thật cùng frame | `0.8394` | `0.7368` | **`0.9484`** | `0.9192` | `2.76°` |
| **Q4 Sân khấu** | Cosine vs Mặt thật cùng frame | `0.8387` | `0.8144` | **`0.9486`** | `0.9495` | `3.41°` |
| **Trung bình** | Cosine vs Mặt thật cùng frame | `0.7782` | `0.7466` | **`0.8940`** *(Q1,3,4: **0.938**)* | `0.8625` | **`3.74°`** |
| **Tỉ số độ nét** | `Face / Neck HF Ratio` (chuẩn `REAL=0.75`) | `0.915` | `0.955` | **`1.026`** *(tiệp cổ/tóc)* | `0.735` | `0% GFPGAN` |

## 3. Kiểm Định Vision Trung Thực 100% Từng Phương Án & Từng Cảnh

1. **Hiệu quả của bộ Input & Prompt M5 mới trên Google Flow V2V (`M1` — Cột 3 `closeup_face_compare.jpg`):**
   - Nhờ cắt cỡ cảnh trung thoáng (`0.78..0.84` khung DJI `1728x3072`, căn tâm người giữa khung, giữ trọn cả 2 bàn tay ở `Q4`) và thay áo măng tô/blazer dày bằng **áo mỏng ôm dáng không độn vai** (sơ mi linen cổ tàu `Q1`, polo dệt kim mỏng `Q2`, áo thun dài tay mock-neck xám than `Q3`, sơ mi khoác cổ tàu đen mỏng `Q4`), vóc dáng mảnh khảnh, vai gọn và góc đầu nghiêng trái 3/4 được bảo toàn rất tốt (`mean_yaw_diff` chỉ `2.76°–6.02°`, khắc phục hoàn toàn lỗi xoay đầu của `Q3 ban2` cũ).
   - Tuy nhiên, nếu để `M1 Pure` không khôi phục mặt thật, bộ decoder `Omni 1.2 Flash` vẫn tự làm mịn quầng mắt, làm đầy vùng gò má dưới và sửa nhẹ chóp mũi/khuôn miệng nên nhìn gần vẫn chỉ giống ~75% anh Việt.

2. **Hiệu quả & Giới hạn vật lý khi Ghép Khôi Phục Mặt Thật Tới Đường Hàm (`M2/M5` — Cột 4 & `M3` — Cột 5):**
   - **3 cảnh `Q1, Q3, Q4` trên nhánh góc nghiêng trái DJI (`Cột 4`):** Đạt chất lượng **rất cao và tự nhiên (`cos = 0.917, 0.948, 0.949`)**. Kỹ thuật `Jawline Slimming Pre-Warp` đã kéo gọn phần má phồng của Flow ôm sát vào xương hàm gầy chữ V của anh Việt; `eff_scale = 0.72` khớp độ hạt da mặt ăn nhập với cổ/tai Flow; giữ nguyên 100% má hóp, quầng mắt, rãnh cười, ly nâu đá thủy tinh trên tay (`Q1`) và gọng mic sân khấu (`Q4`). Ở `Q3 f=16` (0.26s đầu) có vệt bóng rất nhỏ 2px dưới mép phải, nhưng ở `M5-Multishot` (`1.22s` đầu là đại cảnh `3C.mp4`), toàn bộ phần cảnh nói từ `1.22s..3.88s` (`f=73..233`, đại diện bởi `f=176, f=200`) sạch không vết lộ.
   - **Phát hiện giới hạn vật lý trung thực tại `Q2` (Vỉa hè trà đá) và `Q1 Sony`: Lệch góc 3D Pitch / Yaw do Google Flow tự bịa tư thế đầu (`_sync_truth_check.jpg`):**
     - Ở **`Q2`** (cả DJI lẫn Sony): Trong video gốc anh Việt ngồi ghế thấp **cúi gập đầu sâu xuống (`Pitch ~ -18°`)**, nhưng Google Flow V2V tự ý dựng thẳng đầu nhân vật ngẩng cao lên (`Pitch ~ 0°`). Do góc Pitch lệch `~18°`, phép chiếu mặt thật đang cúi đè lên sọ Flow đang ngẩng làm nhánh `M3 Sony Q2` bị nhòe sẫm vùng trán-mắt rõ rệt (bắt buộc loại `M3` ở `Q2`), và nhánh `M2/M5 DJI Q2` dù đỡ hơn nhiều ở góc nghiêng (`f=136` sạch) vẫn hơi mềm/tối nhẹ vùng ấn đường ở `f=16, f=88` (`cos = 0.7624`).
     - Ở **`Q1 Sony`** (`0.0..0.8s` đầu): Google Flow tự bịa động tác ngoảnh đầu sang trái 45° trong khi video gốc Sony nhìn thẳng (`max_yaw_diff = 22.45°`); nhờ `Pose Safety Gate` tự nhả ghép khi `yaw_diff > 12°` nên không bị rách mặt, nhưng 0.8s đầu đó trên `M3` vẫn là mặt AI Flow. Hơn nữa toàn bộ nhánh `M3 Sony` bị tỉ lệ đầu hơi to do tiêu cự crop cận `0.68..0.72` của `V6`.

## 4. Kiến Nghị Chốt Phương Án Thực Chiến Cho Hội Ý Vòng 2 Với Quân 2
- **Phương án tối ưu nhất để ghép ra bản cuối:** **`intro_M5_best.mov`** (hoặc **`intro_M5.mov`**):
  1. Mở đầu mỗi câu `1.05–1.22s` bằng **4 đại cảnh B-Roll Google Flow (`1A / 2B / 3C / 4C`)** tạo quy mô điện ảnh thật sự và che hoàn toàn giai đoạn khởi động chuyển động đầu câu.
  2. Phần nói còn lại của câu cắt mượt vào **Góc nghiêng trái DJI cỡ trung thoáng áo mỏng không độn vai**:
     - Tại **`Q1, Q3, Q4`** (góc 3D khớp khít `< 3.5°`): dùng bản **Ghép mặt thật tới sát đường hàm (`M2/M5`)** -> đạt `92%–95%` đồng nhất mặt thật anh Việt (đầy đủ má hóp, quầng mắt, rãnh cười, đường hàm gầy) trên nền/áo/ánh sáng động Google Flow, 0% viền tách nền.
     - Tại **`Q2`** (`1.8s` sau đại cảnh `2B.mp4`, nơi Flow tự ngẩng đầu lệch Pitch `18°` so với đầu cúi thật): trong `intro_M5_best.mov` dùng bản `M1 DJI M5 Flow Pure` cỡ trung thoáng sắc nét 0% bóng mờ Pitch (hoặc Quân 2 đối chiếu trực tiếp với `intro_M5.mov` trên `closeup_face_compare.jpg` hàng `Q2` để quyết định).


## 5. Kết Xuất & Kiểm Định Thành Phẩm Bản 9 (`0512_kb_qc_k5_flow_ban9_mat_that.mp4`)
Thực thi đúng 100% phán quyết chốt của Quân 2:
- **0% B-Roll (`1A/2B/3C/4C` đã loại bỏ hoàn toàn):** Mặt thật anh Việt ở góc nghiêng trái xuất hiện ngay từ giây `0.0s`.
- **Cấu hình từng cảnh của `ban9_lab/intro_ban9.mov` (`14.1642s`, `60fps`, `1080x1920`):**
  1. **`Q1` (Hội An):** Dùng `M2` (`seg_M2_Q1.mov`, `cos_same_real = 0.917`, đạt 3/3 frame); trích `ban9_lab/poster.jpg` tại `frame=60` (mở mắt sáng tự nhiên).
  2. **`Q2` (Trà đá):** Đã chạy thử 1 attempt trên Google Flow CDP `9223` với khóa `"CRITICAL POSE LOCK: Keep his exact downward head tilt... do NOT lift his head or chin up"`, kết quả Flow vẫn tự dựng đầu (`pitch_ratio_diff = 0.1659` > `0.1143` bản trước). Theo đúng lệnh chốt của Quân 2, dùng **trọn shot `Q2: M1` (`seg_M1_Q2.mov`, DJI M5 Flow Pure)** sắc nét, không trộn M1/M2 trong cùng 1 shot.
  3. **`Q3` (Ban công):** Dùng `M2` tinh chỉnh (`seg_BAN9_Q3.mov`), tăng feather viền mask dưới mép miệng phải trong `f=0..24` (chuyển mượt tới `f=32`), xóa sạch vệt bóng 2px ở `f=16`, giữ nguyên đủ `233` frames (`cos_same_real = 0.948`).
  4. **`Q4` (Sân khấu):** Dùng `M2` tinh chỉnh (`seg_BAN9_Q4.mov`), kiểm soát tỉ số sáng mặt/cổ `mean_L_face / mean_L_neck = 0.955` (`<= 1.04`, kéo mượt các frame vượt ngưỡng xuống tiệp da cổ 100%, `cos_same_real = 0.949`).
- **Thông số thành phẩm & Cổng kiểm định:**
  - File thành phẩm: `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/0512_kb_qc_k5_flow_ban9_mat_that.mp4`
  - Thời lượng: `143.871s` (`Intro 14.1642s` + `P2 129.692s`), dung lượng `43.49 MB` (`41.48 MiB < 46 MB`), âm lượng chuẩn **`-14.02 LUFS`**, True Peak **`-1.43 dBTP`**.
  - Đủ sidecars: `.bang_nhip.json`, `.mp4.dung.json`, `.motion_manifest.json`, `.mp4.nhan.json`, `.mp4.cong_man_chu.json`, `.mp4.cong_motion.json`.
  - Kết quả `cong_giao.py`: **`✅ CỔNG GIAO ĐẠT · 99.5 (EDITORIAL_MASTER)`**.
  - Ảnh kiểm chứng cuối: `/Users/vietmac/Documents/CODE/k/k5_ads/_flow_face_lab/ban9_final_vs_real.jpg`, `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/sheet_12frames.jpg`, `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban9_lab/poster.jpg`.
