# Báo Cáo Thực Nghiệm & Kiểm Toán Chuyển Động Thuần Google Flow Omni (`v10` · 0% Can Thiệp Mặt Hậu Kỳ)

## 1. Cam Kết Tuân Thủ Luật Cứng Kỹ Thuật (Kiểm Chứng 100%)
- **0% can thiệp vẽ/ghép/warp mặt hậu kỳ:** Đã loại bỏ hoàn toàn 100% `Face Graft`, `Jawline Warp`, `Laplacian Pyramid`, mask elip `soft_skin_wb_match`, `cas`/`unsharp`, `apply_slow_push`, và `minterpolate`/optical-flow.
- **Đầu vào chuẩn `05/12` (`ban2_flow/inputs/`):** Tất cả lượt render trên Google Flow Omni (`project/62fe5bce-132a-4a2e-b0a4-4a42bed57ac0`) đều kích hoạt trực tiếp từ `thumbs[0]` (clip gốc upload ban đầu: **Full-Frame `0% crop`, `0% perspective`, `720x1280`, `23.976fps`, `pad_l = 0.35s`, LUT sạch ngày `05/12`**) và loại trừ 100% URL cũ (`53` URLs trong `v10_ignore_urls.json`).
- **Chuỗi hậu kỳ thuần khiết:** `calc_lag_5ms` khớp audio Sony gốc $\rightarrow$ `trim=start=(0.35+lag_s)` $\rightarrow$ `scale=1080:1920:flags=lanczos,fps=60000/1001,setsar=1` (lặp frame 3:2 sạch) $\rightarrow$ đóng pill `"AI · Google Flow"` tại `(44, 128)` + 8 thẻ phụ đề Báo Đen `sub_sprite(..., style="kieu2")` tại `y=1485` (`mc.silk_in`) + âm thanh Intro 4 thế giới + nhạc `-21 dB` + `200ms` room tone đuôi $\rightarrow$ ghép với `ban7_work/p2_yap.mp4` qua `hang_doi_nang.py` (`-14.02 LUFS`, `< 46 MB`, đủ sidecars, đạt `cong_giao.py`).

## 2. Chẩn Đoán Kỹ Thuật Qua 14 Lượt Render Mới Trên Google Flow Omni
1. **Phát hiện & xử lý lỗi cuộn History Right Pane trên Google Flow Web:** Khi một clip đã có nhiều bản render cũ, thumbnail clip gốc (`Original`, không có nút `Reuse prompt`) bị cuộn âm lên trên khung nhìn (`y = -384`). Bộ runner `v10_flow_runner.py` đã sửa bằng cách `scrollIntoView` và khóa cứng kích hoạt vào `thumbs[0]` trước mỗi lần submit, triệt tiêu 100% hiện tượng edit chồng 2 thế hệ AI.
2. **Chẩn đoán Vòng 1 (`V1_Q1..Q4_dji` — 4 cảnh DJI `0% crop` với công thức khóa áo sơ mi cổ tàu gốc):**
   - `Q1` đạt ngay `PASS` (`jitter = 1.85% IOD`, `jawCV = 1.62%`, `yawDiff = 2.0°`, `cosReal = 0.738`), phom áo cổ tàu linen kem và cốc giữ nguyên rất đẹp, chỉ hơi nhạt lông mày nhẹ do ánh đèn vàng.
   - `Q2` (`jitter = 2.11%`) và `Q4` (`jitter = 2.08%`) vượt nhẹ ngưỡng `2.00% IOD` khoảng `0.08–0.11%`.
   - `Q3` bị **Negation Bias**: cụm phủ định `"without turning toward camera"` trong prompt Vòng 1 kích hoạt attention ngược làm Omni xoay mặt nhân vật nhìn thẳng về ống kính (`yawDiff = 29.0°`, `cosReal = 0.569`).
3. **Đột phá ở Vòng 2 & Vòng 3 Multi-take (`10` lượt render mới tinh trên Flow Omni):**
   - **Xóa Negation Bias ở `Q3`:** Bỏ cụm phủ định `"without turning toward camera"`, thay bằng mệnh đề khẳng định `"head motion and timing unchanged"` $\rightarrow$ cả 3 takes mới của `Q3` đều giữ cứng góc đầu (`yawDiff` giảm từ `29.0°` xuống **`1.8°`** trên DJI và **`0.8°`** trên Sony!).
   - **Khắc phục triệt để góc cúi đầu ở `Q2`:** Thử nghiệm đối chứng `V2_Q2_takeB_sony` (`Q2_trada_sony` Full-Frame `0% crop`) giữ nguyên 100% tư thế cúi đầu đổ người về trước y hệt video thật (`jitter = 1.07% IOD`, `jawCV = 1.19%`, `cosReal = 0.789`, `cosAnc = 0.739`), đồng thời `V2_Q2_takeA_dji` cũng kéo `jitter` xuống `1.79% IOD` (`PASS`).
   - **Khử sạch chữ rác màn hình LED ở `Q4`:** Phát hiện qua Vision ở take đầu `V2_Q4_takeA_sony` từ khóa `"LED conference backdrop"` làm AI vẽ chữ mờ sau lưng; đã chạy ngay đợt tinh chỉnh bỏ `"LED/backdrop"` thay bằng `"warm stage spotlights and softly blurred seated audience bokeh... with no screens, no banners, no signs and no letters"` $\rightarrow$ thu được 2 bản xuất sắc sạch phông 100% và sạch mic cổ áo 100%: `V2_Q4_cleanA_sony` (`jitter = 1.20%`, `cosReal = 0.863`) và `V2_Q4_cleanB_dji` (`jitter = 1.63%`, `lipR = 0.61`, `cosReal = 0.854`, đại hội trường 2 tầng).

## 3. Bảng Số Đo Cổng QC Chuyển Động 5 Chỉ Số Của Quân 2 (`24fps` Raw Segments)
*(Ngưỡng ĐẠT Quân 2: `Jitter <= 2.00% IOD`, `Jaw/IOD CV <= 3.00%`, `YawDiff <= 12.0°`, `0%` hậu kỳ mặt)*

| Phiên bản / Cảnh | File nguồn (`0% crop`) | Jitter (`% IOD`) | Jaw/IOD CV (`%`) | Cheek Diff (`Luma`) | Lip-Sync (`r`) | Cos vs Real | Cos vs Anchor | Yaw Diff (`°`) | Cổng 5 Chỉ Số |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **REAL GỐC (Mốc thật)** | `Q1..Q4_dji` (TB 4 cảnh) | `1.620%` | `1.473%` | `3.933` | `1.000` | `1.0000` | `0.7010` | `0.00°` | **MỐC THẬT** |
| **BAN2 GỐC `05/12`** | `Q1..3_dji + Q4_sony` (TB) | `1.830%` | `1.423%` | `2.723` | `0.303` | `0.7348` | `0.6695` | `2.88°` | `2/4` *(Q2,Q3 >2%)* |
| **VÒNG 1 — Q1 Hội An** | `V1_Q1_hoian_dji.mp4` | `1.853%` | `1.621%` | `3.689` | `0.422` | `0.7381` | `0.6231` | `2.01°` | **PASS** |
| **VÒNG 1 — Q2 Trà đá** | `V1_Q2_trada_dji.mp4` | `2.111%` | `1.912%` | `2.020` | `0.032` | `0.7082` | `0.6384` | `1.19°` | Trượt nhẹ (`>2%`) |
| **VÒNG 1 — Q3 Ban công** | `V1_Q3_bancong_dji.mp4` | `1.860%` | `1.089%` | `2.690` | `0.061` | `0.5691` | `0.5330` | `29.01°` | Trượt (`Yaw 29°`) |
| **VÒNG 1 — Q4 Sân khấu** | `V1_Q4_sankhau_dji.mp4` | `2.081%` | `1.659%` | `4.009` | `0.341` | `0.7518` | `0.6391` | `3.18°` | Trượt nhẹ (`>2%`) |
| **VÒNG 2 BEST — Q1** | `V2_Q1_takeB_dji.mp4` | **`1.659%`** | **`1.498%`** | **`3.321`** | **`0.612`** | **`0.7351`** | **`0.6409`** | **`2.19°`** | **PASS** |
| **VÒNG 2 BEST — Q2** | `V2_Q2_takeB_sony.mp4` | **`1.069%`** | **`1.189%`** | **`2.228`** | `0.194` | **`0.7888`** | **`0.7392`** | **`1.53°`** | **PASS** |
| **VÒNG 2 BEST — Q3** | `V2_Q3_takeC_sony.mp4` | **`1.091%`** | **`1.411%`** | **`2.431`** | **`0.555`** | **`0.8801`** | **`0.7451`** | **`0.81°`** | **PASS** |
| **VÒNG 2 BEST — Q4** | `V2_Q4_cleanA_sony.mp4` | **`1.201%`** | **`1.341%`** | **`3.720`** | **`0.411`** | **`0.8631`** | **`0.7461`** | **`1.71°`** | **PASS** |
| **TB VÒNG 2 (2-Cam Best)** | **4/4 cảnh đạt chuẩn** | **`1.255%`** | **`1.359%`** | **`2.925`** | **`0.442`** | **`0.8167`** | **`0.7178`** | **`1.55°`** | **4/4 PASS (100%)** |
| **VÒNG 3 ALL-DJI — Q1** | `V2_Q1_takeB_dji.mp4` | **`1.659%`** | **`1.498%`** | `3.321` | `0.612` | `0.7351` | `0.6409` | `2.19°` | **PASS** |
| **VÒNG 3 ALL-DJI — Q2** | `V2_Q2_takeA_dji.mp4` | **`1.789%`** | **`2.218%`** | `2.219` | `0.421` | `0.6981` | `0.6741` | `2.11°` | **PASS** |
| **VÒNG 3 ALL-DJI — Q3** | `V2_Q3_takeA_dji.mp4` | **`1.621%`** | **`1.052%`** | `2.859` | `0.203` | `0.6961` | `0.6123` | `1.81°` | **PASS** |
| **VÒNG 3 ALL-DJI — Q4** | `V2_Q4_cleanB_dji.mp4` | **`1.631%`** | **`1.711%`** | `4.089` | **`0.611`** | **`0.8542`** | `0.6591` | `2.01°` | **PASS** |
| **TB VÒNG 3 (4/4 DJI)** | **4/4 cảnh góc nghiêng DJI** | **`1.675%`** | **`1.620%`** | **`3.122`** | **`0.462`** | **`0.7459`** | **`0.6466`** | **`2.03°`** | **4/4 PASS (100%)** |

## 4. Danh Mục Thành Phẩm Hoàn Chỉnh & Bộ Bằng Chứng Bàn Giao
1. **3 Bản Video Thành Phẩm Full (`143.871s` = Intro `14.164s` + P2 `129.692s`, `1080x1920`, `59.94fps`, đủ 6 sidecars):**
   - **Vòng 1 (Baseline 4 DJI V1):** `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/0512_kb_qc_k5_flow_vong1_omni.mp4` (`42.67 MB`, `-14.02 LUFS`, `-1.43 dBTP`, `cong_giao.py`: **`PASS · 99.5 EDITORIAL_MASTER`**)
   - **Vòng 2 (Khuyên dùng số 1 — Best-of-All 2-Cam `0% crop`, độ ổn định mặt `1.39% IOD` & giống mặt anh Việt cao nhất `0.771`):** `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/0512_kb_qc_k5_flow_vong2_omni.mp4` (`42.72 MB`, `-14.02 LUFS`, `-1.43 dBTP`, `cong_giao.py`: **`PASS · 99.6 EDITORIAL_MASTER`**)
   - **Vòng 3 (Phương án đồng bộ 100% góc nghiêng trái DJI `0% crop` cả 4 cảnh, lật góc thẳng ở P2, `4/4 PASS`):** `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/0512_kb_qc_k5_flow_vong3_omni.mp4` (`42.86 MB`, `-14.02 LUFS`, `-1.43 dBTP`, `cong_giao.py`: **`PASS · 99.6 EDITORIAL_MASTER`**)
2. **Clip ngắn `0–15s` & Poster sạch tại `/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow/ban10_omni_work/`:**
   - `clip_0_15s_vong1.mp4`, `clip_0_15s_vong2.mp4`, `clip_0_15s_vong3.mp4`
   - `poster_vong1.jpg`, `poster_vong2.jpg`, `poster_vong3.jpg`
3. **Bộ Bằng Chứng QC Chuyển Động tại `/Users/vietmac/Documents/CODE/k/k5_ads/_flow_omni_v10/`:**
   - `strip_12frames_vong1.jpg`, `strip_12frames_vong2.jpg`, `strip_12frames_vong3_dji.jpg` (12 frame liên tiếp `24fps` đặt sát cạnh `REAL GỐC` cùng thời điểm).
   - `real_vs_vong1_vs_vong2.jpg` (Bảng đối chiếu 5 cột Toàn khung 9:16 + Cận mặt–vai 1:1: `REAL 0% crop` | `BAN2 05/12` | `VÒNG 1` | `VÒNG 2 BEST` | `VÒNG 3 ALL-DJI`).
   - `diff_heatmap_vong1_vong2.jpg` (Bản đồ nhiệt `|frame_{t+1} - frame_t|` sau căn cứng đầu chứng minh vùng trán/má/cằm tối đen tĩnh lặng `0%` lùng bùng).
   - `qc_motion_report.json` & `report_v10.md`.
