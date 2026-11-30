# Giao nhà máy: vá đường ghi nguồn quảng cáo + dựng bộ theo dõi quảng cáo K5

Anh Việt đã duyệt (29/11/2026). KHÔNG bật chiến dịch K5 (giữ PAUSED cho tới khi anh duyệt nội dung). Không đụng camp khác trên VNCreative 01.

## Bối cảnh đã có (đừng làm lại)
- Tài khoản: VNCreative 01 `act_1165709932387415`, thẻ mặc định VISA ···· 9431 (thẻ anh), dư nợ 0.
- Chiến dịch `viet_chay_k5` `120252834436340283` (PAUSED), trần chiến dịch 7.500.000đ. Trần tài khoản 15.324.470đ (= đã tiêu 7.824.470 + 7,5tr).
- Nhóm đúng: `viet_k5_A_3video_300k_px479` `120252874590030283` (pixel 479117096849432, tối ưu PURCHASE, 300k/ngày). Nhóm cũ `120252834512500283` pixel sai — để PAUSED, không bật.
- 3 bài video (PAUSED): xem `/Users/vietmac/Documents/CODE/meta-ads-manager/db/k5_runtime_ids.json`. Mọi bài có `utm_content={{ad.name}}`.
- Quy tắc Meta đã có: `29712699455021689` "K5 · Báo: bài ≥500k mà 0 form" (chỉ báo, không tắt). Meta KHÔNG hỗ trợ điều kiện tin nhắn Page và Hook trong quy tắc tự động → việc tắt bài do máy làm (phần B).
- Công cụ gọi Meta (cookie Chrome, không cần token): `python3 /Users/vietmac/Documents/CODE/k/k5_ads/meta_k5.py status | call GET/POST <ep> [json] | multi <in.json> <out.json>`. Mỗi lần gọi mở 1 Chromium (~40–60s) → gom nhiều GET vào `multi`.
- Bộ cũ K4 để tham khảo phần an toàn: `meta-ads-manager/scripts/ads_guardrail.py`, `k4_executor.py` (fresh-check, không tắt bài cuối của nhóm, sổ thao tác), `cut_gate.py` (bắt bài 0 hiển thị). BỎ phần chấm 5 tầng Bayes và việc tự mở luồng Antigravity hằng ngày.

## A. Vá trang offline.fedu.vn (việc 3 + 4)
Kiểm toán: chỉ 1/437 khách trong sổ LED có `utm_content` → máy không ghép được người giữ chỗ với bài quảng cáo.
1. Trong `/Users/vietmac/Documents/CODE/offline/api/register.ts`: form K5 đã gửi `url` (link có utm, từ `getSubmitUrl()`); đảm bảo khi đẩy sang LED (led.fedu.vn) có lưu `utm_source, utm_campaign, utm_content` (cột/trường riêng hoặc trong notes/tags dạng `utm_content=<ad.name>`), và dòng Telegram báo khách mới có in `utm_content`.
2. `src/utils/pixel.ts`: `content_name` mặc định sửa "Lớp Offline 1 ngày K5" → "Lớp Offline 2 ngày K5".
3. Build + deploy lên Cloudflare project `offline-fedu-vn` theo cách trong bộ nhớ (wave.py ... `--no-env`; env nhiều dòng nạp bằng dotenv).
4. Test 1 lượt đăng ký thật với link `https://offline.fedu.vn/?utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=TEST_K5_UTM`, tên "TEST K5 UTM — xoá". Kiểm: LED có dòng mới mang `TEST_K5_UTM`, Telegram nhận đủ. Sau đó xoá/đánh dấu test trong LED.
5. Kiểm trang vẫn 200, form không báo lỗi cho khách.

## B. Bộ theo dõi K5 `k5_guardrail.py` (đặt trong `/Users/vietmac/Documents/CODE/k/k5_ads/`)
Chạy 3 lần/ngày 09:05, 13:05, 19:45 (launchd). Chỉ làm việc khi chiến dịch K5 ACTIVE; PAUSED thì im lặng thoát.
Dữ liệu từng bài (time_preset lifetime + hôm nay): spend, impressions, link CTR, 3s views (Hook = 3s/impressions), purchase pixel (= form), tin nhắn Page, LPV, frequency 7 ngày, effective_status, review/issues. Ghép CRM LED theo `utm_content` = tên bài: số giữ chỗ, đã gọi, chuyển khoản.

Luật (anh đã chốt):
- 🔴 TỰ TẮT bài khi: spend ≥ 500.000đ VÀ 0 form VÀ 0 tin nhắn Page VÀ Hook < 15% VÀ 0 người chuyển khoản theo CRM. Fresh-check lại số trước khi tắt; không tắt bài ACTIVE cuối cùng của nhóm; tối đa 2 bài/ngày; ghi sổ `k5_action_log.jsonl`.
- 🟢 Đang ăn: mỗi form ≤ 300k hoặc có người chuyển khoản → chỉ ĐỀ XUẤT +20% tiền ngày, KHÔNG tự tăng (anh bấm duyệt).
- 🟡 Cần sửa (bài đã ≥ 300k): Hook ≥ 18% mà link CTR < 1% → chữ/nút yếu; Hook < 15% mà CTR ổn → 3 giây đầu/ảnh bìa yếu. Ghi đề xuất, nhà máy soạn bản thay ở trạng thái PAUSED, chờ anh.
- 🟠 Nghi trang đích: LPV nhiều nhưng form ~0 → ghi phiếu cho trang, không tắt quảng cáo.
- 0 hiển thị cả chiến dịch sau 12h trưa, bài bị từ chối, thanh toán lỗi, tiêu hôm nay > 150% ngân sách ngày → tin KHẨN.

Telegram (luật nhà anh: chỉ nhắn khi cần anh):
- Bản tin 5 dòng, gộp vào bản tin tối 20:17 sẵn có, bot "1 · Nhanh", không chuông. Mẫu:
  ```
  K5 · Ngày 3/24 · Tiêu 298k (tổng 0,9tr / 7,5tr)
  Giữ chỗ 4 (tổng 11) · Đã gọi 3 · Chuyển khoản 1 (tổng 2 = 10tr)
  🟢 Video 07: 2 giữ chỗ, 1 chuyển khoản · 🔴 Ảnh KB_19 máy đã tắt (620k, 0 form)
  🟡 Video 05: Hook 24% nhưng ít người bấm → đã soạn chữ mới, chờ anh
  👉 Anh bấm: [Duyệt chữ mới Video 05]
  ```
  Dòng 👉 chỉ khi thật sự cần anh.
- Khẩn: bot "2 · Quan Trọng", có chuông, tối đa 2 tin/ngày.
- Tin vui (có người chuyển khoản ghép được với bài): bot "1 · Nhanh", không chuông.
- Tổng kết tuần thứ Hai.
- Lỗi máy (cookie hết hạn, lỗi đọc) → `python3 "/Users/vietmac/Documents/CODE/Quản gia/tele_loc.py" ghi k5_guardrail "<mô tả + log>"`, KHÔNG nhắn anh. Mỗi sáng tự kiểm cookie còn sống.

Nghiệm thu B: chạy `--dry-run` trên dữ liệu thật (chiến dịch đang PAUSED → giả lập ACTIVE trong dry-run) in bản tin mẫu; gửi bản tin mẫu cho anh qua Telegram bot 1 kèm chữ "MẪU — chưa chạy" để duyệt mặt chữ. Nạp launchd nhưng để tự thoát khi chiến dịch PAUSED.

## Báo lại
Telegram 1 tin gộp khi xong A+B: đã vá gì, test đăng ký ra sao (có/không thấy utm trong LED), bản tin mẫu, việc còn chờ anh.
