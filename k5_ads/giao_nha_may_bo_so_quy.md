# Chuyển dữ liệu khỏi sổ của chị Mai Kim Quý, gỡ sổ đó khỏi hệ thống

Anh Việt yêu cầu (30/11): "sao chép nội dung sang file của mình và xóa các file của Quý ra khỏi hệ thống".

Bối cảnh: xem `/Users/vietmac/Documents/CODE/k/k5_ads/sheet_fix.json`. Sổ "Data - FEDU" (ID `1ZYfONTXG2yUAzC-laIOyJT6o-mA1yFbwp99ZIgNWwPE`, tab "Offline-VideoEdu") thuộc chị Quý. Chị đã hạ quyền xuống Chỉ xem, nên form offline.fedu.vn ghi vào sổ này bị lỗi (primarySheet=false).

Việc:
1. **Sao chép:** chép TOÀN BỘ tab "Offline-VideoEdu" (cả tiêu đề, mọi dòng, giữ định dạng ngày và số điện thoại dạng chữ) sang một sổ MỚI do **vietnd025@gmail.com** sở hữu, tên "[FEDU] Offline-VideoEdu (sao từ Data-FEDU 30-11)", tab tên "Offline-VideoEdu". Cấp quyền Người chỉnh sửa cho tài khoản máy chủ form-feedback-offline@vietndj-git-cms.iam.gserviceaccount.com và cho vietnd5@gmail.com. Đối chiếu số dòng nguồn và đích phải bằng nhau. CHỈ chép tab này, KHÔNG chép các tab khác của chị Quý.
2. **Trỏ form sang sổ mới:** đặt `PRIMARY_SPREADSHEET_ID` (và `PRIMARY_SHEET_NAME` nếu cần) trên Cloudflare project `offline-fedu-vn` (cf_1_root) sang sổ mới, rồi deploy lại theo cách lượt trước đã làm (wave.py … --no-env, giữ nguyên 14 biến khác). Gửi 1 đơn thử "TEST nhà máy sổ mới - XOA", SĐT 0999999999. Phải ra cả 3 sổ true, sau đó xóa dòng thử ở cả 3 sổ.
3. **Gỡ khỏi hệ thống:** tìm mọi chỗ còn trỏ tới sổ `1ZYfONTXG2yUAzC-laIOyJT6o-mA1yFbwp99ZIgNWwPE` trong `/Users/vietmac/Documents/CODE` (mã, .env, cấu hình, script đồng bộ, command_center/sync_sheets_to_led, telesale_radar…) và env Cloudflare/Vercel (project offline dự phòng). Đổi sang sổ mới, hoặc bỏ dòng đó nếu chỉ dùng để đọc dữ liệu của chị Quý. Rồi tìm thêm các sổ/file khác thuộc chị Quý mà hệ thống đang dùng (Google Drive "Được chia sẻ với tôi" của các Gmail trên Chrome 9223, các ID sheet trong code). Liệt kê ra, nhưng CHỈ gỡ ra khỏi cấu hình của mình. KHÔNG xóa, KHÔNG sửa, KHÔNG rời quyền trên file gốc của chị Quý: đó là tài sản của người khác. Nếu muốn bỏ khỏi "Được chia sẻ với tôi" thì chỉ liệt kê, để anh quyết.
4. Không đụng quảng cáo Meta. Commit các sửa mã (mỗi repo một commit rõ ràng).
5. Xong gửi Telegram (bot 1 · Nhanh) tóm tắt: link sổ mới, số dòng đã chép, 3 sổ true/false, danh sách chỗ đã gỡ, danh sách file của chị Quý còn thấy. Ghi chi tiết vào `/Users/vietmac/Documents/CODE/k/k5_ads/bo_so_quy.json`.
