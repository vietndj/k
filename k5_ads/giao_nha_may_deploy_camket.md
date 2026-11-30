# offline.fedu.vn: đưa cam kết mới lên trang thật

Claude đã sửa mã nguồn trong repo `/Users/vietmac/Documents/CODE/offline` (commit 3ea51e9, e726b9d): thay cam kết "3 video" và câu FAQ "không hoàn tiền" bằng
"Học hết buổi sáng, thấy không đáng tiền thì báo mình trước 12h. Mình hoàn đủ 5 triệu, anh chị khỏi học buổi chiều."

Việc:
1. CHỜ luồng nhà máy "offline.fedu.vn: sửa ghi 3 Google Sheet" xong trước (có file `/Users/vietmac/Documents/CODE/k/k5_ads/sheet_fix.json`), để 2 lần deploy không đè nhau. Chờ tối đa 90 phút.
2. Build và deploy project Cloudflare `offline-fedu-vn` (tài khoản cf_1_root) từ mã hiện tại, theo cách deploy đã dùng (xem `Quản gia/cf_port/` và ghi chú: wave.py ... --no-env, KHÔNG làm hỏng env khóa nhiều dòng). Không đổi env.
3. Kiểm trên https://offline.fedu.vn (điện thoại 390px): phải thấy "hoàn đủ 5 triệu" ở 3 chỗ (dưới nút giữ chỗ đầu trang, khung xanh cạnh form, FAQ "Học phí và cam kết thế nào?"). KHÔNG còn "3 video đăng được" và "không hoàn tiền". Chụp ảnh 3 chỗ đó.
4. Không gửi đơn thử (luồng sheet đã test rồi). Không đụng quảng cáo.
5. Xong gửi Telegram (bot 1 · Nhanh) kèm ảnh chụp, ghi kết quả vào `/Users/vietmac/Documents/CODE/k/k5_ads/deploy_camket.json`.
