# offline.fedu.vn: form đăng ký không ghi được 3 Google Sheet

Hiện trạng (Claude đã kiểm tra 29/11 20:27): gửi 1 đơn TEST thật lên https://offline.fedu.vn, API trả
`sync: {courseSheet:false, primarySheet:false, masterSheet:false, telegram:true, stuHub:true, ledHub:true}`.

Chẩn đoán đã chắc:
- Tài khoản máy chủ (GOOGLE_CLIENT_EMAIL trong `offline/.env`) KHÔNG bị từ chối quyền. Chạy trên Mac, `spreadsheets.get` vào sổ `1PaHkFMdY615FasQDcqqeia94L1662YKES7cPuFIpKhg` ("[FEDU] Danh Sách Học Viên - Khóa Làm Video Viral (Offline)", tab "Danh Sách Học Viên") vẫn OK.
- `offline/api/register.ts` → `getSpreadsheetConfig()` đọc `COURSE_SPREADSHEET_ID`, `PRIMARY_SPREADSHEET_ID`, `MASTER_SPREADSHEET_ID`, thiếu thì lấy chuỗi rỗng. `.env` chỉ có `GOOGLE_SPREADSHEET_ID`, nên rất có thể cả 3 mã trên Cloudflare (project `offline-fedu-vn`, tài khoản cf_1_root) đều rỗng.
- Site chạy trên Cloudflare Pages với shim `Quản gia/cf_port/googleapis_shim.ts`. Chú ý khóa nhiều dòng: theo ghi chú, `read_env` của wave.py làm hỏng khóa, phải nạp bằng dotenv hoặc `--no-env`.

Việc cần làm:
1. Xem env thật trên Cloudflare (tên biến) và lấy mã 3 sổ. Sổ con là "Data - FEDU" → tab "Offline-VideoEdu". Sổ mẹ là "Offline FEDU". Tìm mã trong `cf_port/vercel_backup/`, lịch sử git của offline, hoặc `vercel env pull` từ project Vercel 'offline' (còn giữ dự phòng). Sổ riêng dùng mã `1PaHk…` ở trên.
2. Đặt `COURSE_SPREADSHEET_ID` / `PRIMARY_SPREADSHEET_ID` / `MASTER_SPREADSHEET_ID` (và tên tab nếu cần) lên Cloudflare, rồi deploy lại cho nhận biến mới. Mỗi sổ phải có quyền Người chỉnh sửa cho tài khoản máy chủ; thiếu thì dùng Chrome 9223 (tài khoản Google sở hữu sổ) để bấm Chia sẻ.
3. Nếu sau bước 2 vẫn false: đọc log hàm (wrangler pages deployment tail) lấy lỗi thật rồi sửa (shim, khóa, tên tab có dấu…).
4. Test: gửi 1 đơn tên "TEST nhà máy sheet - XOA", SĐT 0999999999, nghề "TEST không gọi" qua form trên trang. Phải ra `courseSheet/primarySheet/masterSheet: true`. Sau đó xóa dòng TEST trong 3 sổ, cả dòng "TEST Claude kiem tra luong K5 - XOA" Claude gửi lúc 20:26 ngày 29/11 nếu có.
5. KHÔNG sửa nội dung trang và pixel, KHÔNG đụng quảng cáo. Commit sửa vào repo offline nếu có đổi mã.
6. Xong gửi Telegram (bot 1 · Nhanh) 1 dòng kết quả: 3 sổ true/false + nguyên nhân thật. Ghi kết quả vào `/Users/vietmac/Documents/CODE/k/k5_ads/sheet_fix.json`.
