# Phương án tái cấu trúc khóa học Video Online và hợp nhất trang bán video.fedu.vn

Ba trang bán lẻ và bốn khóa học rời trên Skool hiện nay không thiếu bài giảng; chỗ làm gãy mạch vận hành nằm ở việc ba mặt tiền đang hứa ba kết quả ngược nhau nhưng đổ chung vào một kho bài cũ nặng thao tác phần mềm, lệch khỏi hệ logic tạo niềm tin của `kenh.fedu.vn` và lớp trực tiếp Offline K5. Tài liệu này trình bày bản thiết kế làm lại tổng thể đã qua hai vòng kiểm toán mã nguồn và phản biện đối kháng hai chiều giữa Gemini 4 Carbon và Thư ký Quân 2 (`Claude Opus 5.5`), sẵn sàng để anh Việt duyệt triển khai trước khi viết lời chi tiết cho từng bài giảng.

> **Tài liệu đối chiếu cặp đôi (File số 1):** Toàn bộ số liệu kiểm kê 4 khóa gốc trên Skool, bảng đối soát từng học phần cũ và hiện trạng mã nguồn hai trang bán được lưu tại [Tổng quan sản phẩm và dữ liệu Video Skool](./tong-quan-san-pham-va-du-lieu-video-skool.html).

## 1. Chẩn đoán 7 điểm lệch lớn của 2 web hiện tại và lớp Skool cũ so với logic K5

Khi đặt `video.fedu.vn`, `30ngayviral.fedu.vn`, `xaykenh-video.fedu.vn` cùng 4 khóa học trong `skool.com/nguyenducviet-8640/classroom` lên bàn cân đối chiếu với `kenh.fedu.vn`, `k5.fedu.vn` và các luồng quảng cáo đang chạy, bảy điểm vênh dưới đây đang trực tiếp làm hao hụt hiệu quả quảng cáo và gây rủi ro hỗ trợ học viên.

### 1.1. Điểm lệch 1: Phân mảnh 3 vỏ trang bán cho cùng một gói học 999.000đ

Hệ thống đang duy trì song song ba tên miền độc lập để bán cùng một quyền truy cập vào cộng đồng Skool mức phí `999.000đ`, nhưng mỗi nơi lại khoác một màu áo và hứa với một tệp người mua khác hẳn nhau.

- **[VỎ TRANG 1]** `video.fedu.vn` dùng nền tối (Dark Mode), nói bằng ngôn ngữ của người mê hình ảnh đẹp, nhấn mạnh kỹ thuật giấu vết cắt và chuyển cảnh mượt bằng điện thoại.
- **[VỎ TRANG 2]** `30ngayviral.fedu.vn` dùng nền sáng (Light Mode), hứa hẹn lộ trình 30 ngày làm kênh lên xu hướng cho người mới bắt đầu, kèm cam kết hoàn tiền trong 7 ngày tại `30ngayviral/index.html:9`.
- **[VỎ TRANG 3]** `xaykenh-video.fedu.vn` tập trung vào định dạng ngồi nói trước ống kính (Talking Head), tên miền lại đặt sát cạnh `kenh.fedu.vn` làm người đọc nhầm lẫn giữa trang tư duy miễn phí và trang bán khóa học.
- **[HỆ QUẢ VẬN HÀNH]** Dữ liệu học của Pixel quảng cáo bị chia nhỏ ra ba miền rời rạc; ba nhóm khách bước vào cùng một lớp Skool với ba kỳ vọng trái chiều nên người thích kinh doanh thấy toàn bài dạy kỹ xảo, còn người mê hiệu ứng lại không hiểu cách làm kênh ra khách.

### 1.2. Điểm lệch 2: Lời hứa sai thực tế đang chạy công khai trên video.fedu.vn

Kiểm tra chéo giữa nội dung chữ trên trang bán `video.fedu.vn` và cây bài giảng thực tế bên trong Skool phát hiện hai điểm vênh cần khóa ngay lập tức.

- **[LỜI HỨA THIẾU BÀI]** Chương 2 trên mặt trang `video.fedu.vn` đang hứa hướng dẫn *"Ánh sáng tôn khối 3D với 2 đèn giá rẻ"*, nhưng mở Mục 05 của Khóa 2 trên Skool ra kiểm tra thì có `0` bài dạy đặt hai đèn ánh sáng (bên trong chỉ có bài ngồi nói chuyện trước máy quay).
- **[SÓT MÃ GIÁ CŨ]** Trong tệp thanh toán `video.fedu.vn/src/Checkout.tsx:708` vẫn còn nằm nguyên chuỗi dự phòng `"VIDEO 599K"` từ đợt giá cũ, dễ gây thắc mắc không đáng có ngay ở bước quét mã ngân hàng.

### 1.3. Điểm lệch 3: Khái niệm "Viral" đâm ngược trực diện vào hệ logic kenh.fedu.vn và K5

Khóa 3 cũ trên Skool mang tên *Từ Ý Tưởng Đến Kịch Bản Viral* cùng vỏ trang `30ngayviral.fedu.vn` đều xoay quanh mục tiêu đi tìm kịch bản nhiều lượt xem đại trà. Cách đặt mục tiêu này mâu thuẫn thẳng với nguyên lý bán hàng và dịch vụ giá cao mà anh Việt đang xác lập trên `kenh.fedu.vn` và giảng tại lớp K5.

- **[QUY LUẬT 7 GIỜ]** Khách mua dịch vụ vài triệu đến vài chục triệu không đặt lịch vì một clip bắt xu hướng triệu lượt xem, nên kênh cần tích lũy đủ khoảng **7 giờ niềm tin** qua giọng nói thật, gương mặt thật và thao tác làm nghề thật của chủ cơ sở.
- **[90% KHÁCH XEM IM LẶNG]** Trên kênh của người làm nghề đàng hoàng, khoảng **90% khách có tiền thuộc nhóm xem im lặng (Lurker)**; vì giữ sự kín đáo nên họ không thả tim hay bình luận hỏi giá công khai dưới bài, nghĩa là họ âm thầm bấm giữ đường dẫn gửi qua Zalo bàn riêng với người nhà rồi mới nhắn tin đặt lịch.
- **[NGUỒN KỊCH BẢN THẬT]** Kịch bản ra khách không phải thứ ngồi đoán xem mạng xã hội đang chuộng gì, do đó toàn bộ đề tài được lấy trực tiếp từ **5 câu khách hàng hay hỏi thật tại quầy** mỗi tuần kết hợp với những bằng chứng tốn công sức thật tại cơ sở.

### 1.4. Điểm lệch 4: Nghịch lý thời đại và nhịp bài giảng chậm trong ruột Skool cũ

Cấu trúc bài học hiện có bên trong Skool phản ánh cách dựng thủ công của giai đoạn trước, chưa khớp với nhịp làm việc gọn nhẹ bằng điện thoại và công cụ AI hiện nay của anh Việt.

- **[70% THỜI LƯỢNG NÚT BẤM]** Khoảng `70%` dung lượng kho cũ dạy bấm nút và ghép kỹ xảo lẻ trên CapCut (39 bài hiệu ứng tay khổng lồ, đánh bóng, phân thân, búng tay tách nền; cộng thêm 2 bài đọc toàn bộ nút bấm dài `23p58s` và `49p46s`). Nhịp giảng cũ kéo dài `24–49 phút/bài` làm người tự học từ xa nản lòng bỏ dở trước khi cầm máy quay được cảnh đầu tiên.
- **[TRÙNG LẶP & TRANG TRỐNG]** Có `15` bài bị nhân đôi nguyên văn giữa Khóa 1 (Mục 03) và Khóa 2 (Mục 02); `8` trang học chỉ có dòng chữ tiêu đề mà chưa gắn video (riêng Mục 02 Khóa 2 có tới 8/21 bài chưa có hình) kèm `2` trang `New page` bỏ không.
- **[CÔNG CỤ AI LỆCH TRỤC]** Trong lớp còn gắn `4` con bot GPT đời cũ (`Miss Video Ads`, `Miss Vlog`, `Miss Idea`...), còn Khóa 4 mang tên *AI Video* nhưng ruột bên trong lại dạy dùng AI ghép ảnh bìa tĩnh và thay quần áo trên ảnh.

### 1.5. Điểm lệch 5: Nguy cơ tự dẫm chân trong thang giá trị giữa Online 999.000đ và Offline K5 4.000.000đ

Đọc trực tiếp mã nguồn `k5.fedu.vn/index.html:482` thấy gói học trực tiếp 4 triệu đang ghi quyền lợi tặng kèm chính khóa Online này: *"Khóa Online để tra cứu, bộ dựng đã cài trên laptop, 30 ngày sửa bài qua nhóm Zalo"*. Đồng thời dòng `345` của `k5.fedu.vn` cũng đã chia sẵn hai làn công cụ rõ ràng, trong đó có *"Làn CapCut: chưa quen AI thì cắt thô và ráp tay bằng CapCut"*.

- **[VỠ TRẬN HỖ TRỢ TỪ XA]** Nếu khóa Online `999.000đ` hứa quá đà rằng *"AI tự dựng hết mọi khâu"*, học viên ở xa dùng đủ đời máy tính Windows và Mac khác nhau sẽ vướng ngay ở bước cài môi trường dòng lệnh, Python, khóa API và xử lý tệp quay nặng vài GB. Chỉ cần mỗi người nhắn hỏi kỹ thuật vài lượt là chi phí nhân sự hỗ trợ nuốt sạch khoản thu `999.000đ`.
- **[XÓA MẤT LÝ DO LÊN K5]** Nếu gói Online được quảng cáo như một bản thu nhỏ có đủ bộ dựng tự động trên máy, chủ cơ sở sẽ không còn lý do rõ ràng để đóng `4.000.000đ` đến lớp K5 nhận bộ công cụ cài tận laptop và được sửa tay trực tiếp.

### 1.6. Điểm lệch 6: Thiếu trục ngữ pháp Cảnh Trám 6 quy tắc, Cảnh Chính và 5 Bậc Lên Hình

Khoảng `13–15` clip quay mẫu bằng điện thoại thực sự có hình trong Mục 02–03 của Khóa 2 có chất lượng khung hình rất sáng và gọn, nhưng toàn bộ lời dẫn đều đang gọi theo tên cũ là *"quay chuyển cảnh"*. Lớp Online hiện thiếu hẳn bộ khung ngôn ngữ đồng bộ với K5: chưa phân biệt rạch ròi vai trò của **Cảnh Chính** (giữ mạch tin cậy) và **Cảnh Trám** (6 quy tắc `Giờ – Sáng – Đường – Tĩnh – Động – Vào`), cũng như chưa sắp theo **5 Bậc Định Dạng Lên Hình** để người nhát ống kính leo dần từng nấc.

### 1.7. Điểm lệch 7: Lỗ hổng kỹ thuật và bảo mật thanh toán khi nuôi 2 hệ thống Backend rời

Việc vận hành song song hai thư mục `api/payment/` trên hai dự án độc lập đang để hở hai lỗ hổng bảo mật nghiêm trọng cần khóa lại ngay khi hợp nhất.

- **[WEBHOOK CHƯA KHÓA CỬA]** Tại `video.fedu.vn/api/payment/webhook.ts:169-173`, hàm nhận tin báo tiền về chỉ kiểm tra mã bí mật *nếu* biến môi trường `SEPAY_WEBHOOK_KEY` đã được khai báo (thiếu cơ chế từ chối bắt buộc khi vắng khóa bảo vệ). Trong trường hợp biến môi trường bị bỏ trống, người ngoài có thể gửi yêu cầu giả mạo giao dịch thành công thẳng vào đường dẫn webhook.
- **[LỘ KÊNH NTFY CÔNG KHAI]** Tên kênh thông báo đẩy `fedu_skool_auto_invite_vietmac_tpbank888041` đang bị viết cứng ngay trong mã nguồn (`30ngayviral.fedu.vn/api/payment/confirm.ts:313`). Do kênh mặc định trên `ntfy.sh` không gắn mã truy cập là kênh mở hoàn toàn, ai biết chuỗi tên này đều đọc được thông báo đơn hàng hoặc tự bắn gói tin giả để đánh lừa tiến trình lắng nghe tự động gửi thư mời vào lớp Skool miễn phí.
- **[VÊNH CƠ CHẾ ĐỐI SOÁT GIÁ]** Phía `video.fedu.vn` đã có tệp `_sepay.ts` gọi đối soát ngược giao dịch thực tế với máy chủ SePay và khóa cứng mức thu `999000` tại dòng 6, trong khi phía `30ngayviral.fedu.vn` không có `_sepay.ts` và vẫn đọc số tiền qua biến môi trường `COURSE_AMOUNT` dễ bị lệch cấu hình.

## 2. Biên bản hội ý và phản biện đối kháng 2 chiều (Gemini 4 Carbon × Quân 2 Claude Opus)

Trước khi khóa bản thiết kế này, phương án sơ bộ của Gemini 4 Carbon đã được đưa qua hai vòng phản biện độc lập trên mã nguồn thật cùng Thư ký Quân 2 (`Claude Opus 5.5` — phiên kiểm toán `3c58f90b` và phiên thống nhất `3d9939ec`). Dưới đây là toàn bộ diễn biến năm cuộc tranh biện lớn nơi hai bên bắt lỗi, lật lại giả định bằng dữ liệu trên máy Mac và đi tới điểm thống nhất cuối cùng.

| Hạng mục tranh biện | Đề xuất đầu của Gemini | Phản biện bắt lỗi của Quân 2 | Quyết định thống nhất sau 2 vòng |
| :--- | :--- | :--- | :--- |
| **1. Lưu trữ bản cũ `/cu`** | Giữ bản tối tại `video.fedu.vn/cu` để anh Việt xem lại. | Khuyên bỏ `/cu`, chỉ lưu `git tag` vì sợ lộ hứa 2 đèn & mã `599K`. | **Giữ `video.fedu.vn/cu`** dạng tĩnh `public/cu/`, gắn `noindex`, sửa lỗi `599K` & trỏ chung cổng `999k`. |
| **2. Phạm vi dạy AI** | Mở học phần dạy công cụ AI dựng video trong lớp Online. | Cảnh báo vỡ trận cài máy từ xa và ăn lẹm giá trị lớp K5 `4tr`. | **Chia AI 3 Tầng A / B / C**: chỉ hứa Tầng A trên Web; Tầng B (`Edit Video Lite`) làm quà tự cài; Tầng C chỉ demo dẫn lên K5. |
| **3. Vị trí bài AI Tầng A** | Đặt bài AI lọc câu nói lặp ở Chặng 3 (cuối khóa). | Học viên quay Video 1 ở Chặng 2 sẽ không biết cắt nháp bằng gì. | **Đẩy lên Bài số 05 (đầu Chặng 2)** ngay trước khi học viên bấm máy quay bài nói đầu tiên. |
| **4. Nền code & Thanh toán** | Gộp về một dự án thống nhất trên tên miền `video.fedu.vn`. | Vòng 1 chọn nền `30ngayviral`; Vòng 2 phát hiện `_sepay.ts` bên `video` an toàn hơn hẳn. | **Giao diện sáng lấy từ `30ngayviral` (+3 khối `xaykenh`), Backend thanh toán lấy `_sepay.ts` của `video.fedu.vn`** kèm vá khóa bảo mật. |
| **5. Kho bài cũ trên Skool** | Ẩn 27 mục trùng/trống, gom 72 bài kỹ xảo xuống kho phụ. | Học viên cũ mất bài quen thuộc sẽ phàn nàn hoặc đòi hoàn phí. | **Không xóa/ẩn bài cũ**: giữ nguyên 4 khóa cũ dưới nhãn `[Thư Viện Bản Cũ]`, mở khóa mới 14 bài đứng số 1. |

### 2.1. Tranh biện 1: Giữ đường dẫn video.fedu.vn/cu trên web hay cất vào Git Tag?

- **[ĐỀ XUẤT BAN ĐẦU GEMINI]** Đưa toàn bộ trang `video.fedu.vn` giao diện tối hiện tại vào đường dẫn phụ `video.fedu.vn/cu` đúng theo yêu cầu của anh Việt để tiện mở trình duyệt đối chiếu trực quan hoặc đảo chiều nhanh nếu cần.
- **[PHẢN BIỆN VÒNG 1 QUÂN 2]** Phản đối việc đưa `/cu` lên môi trường mạng công khai; đề nghị chỉ đóng nhãn `git tag` trong kho mã nguồn. Lý do Quân 2 đưa ra là bản cũ đang chứa lời hứa thiếu bài (*"Ánh sáng 2 đèn giá rẻ"*) và đoạn mã dự phòng `"VIDEO 599K"` tại `Checkout.tsx:708`, để sống trên mạng dễ bị Google lập chỉ mục nhầm hoặc khách cũ vào thanh toán lệch giá.
- **[KIỂM CHỨNG MAC & PHẢN BIỆN NGƯỢC]** Gemini giữ nguyên yêu cầu lưu tại `video.fedu.vn/cu` của anh Việt vì cất trong `git tag` buộc phải mở máy chạy lệnh biên dịch mới xem lại được mặt trang, rất bất tiện khi anh Việt cần mở nhanh trên điện thoại để so câu chữ. Toàn bộ rủi ro mà Quân 2 lo ngại đều khóa sạch được chỉ bằng 3 thao tác kỹ thuật nhỏ trước khi đóng gói tĩnh.
- **[ĐIỂM THỐNG NHẤT VÒNG 2]** Quân 2 đồng thuận giữ `video.fedu.vn/cu` với quy chuẩn đóng gói an toàn: biên dịch bản giao diện tối thành bộ tệp tĩnh đặt trong `public/cu/` (cấu hình Vite `base: '/cu/'`), đặt quy tắc điều hướng `/cu/(.*)` nằm **trước** quy tắc trang đơn chung trong tệp cấu hình máy chủ, gắn thẻ `<meta name="robots" content="noindex, nofollow">` chặn máy tìm kiếm, gỡ dòng hứa 2 đèn, sửa `Checkout.tsx:708` từ `599K` thành `VIDEO` và nối thẳng vào cùng cổng thanh toán `999.000đ` đã vá bảo mật.

### 2.2. Tranh biện 2: Dạy AI đến đâu ở gói Online 999.000đ và vị thế gói Edit Video Lite

- **[ĐỀ XUẤT BAN ĐẦU GEMINI]** Đưa quy trình dùng AI hỗ trợ cắt ghép vào chương trình chính của khóa Online để thay thế hàng chục bài bấm nút thủ công cũ.
- **[PHẢN BIỆN VÒNG 1 QUÂN 2]** Chỉ ra nguy cơ gãy vận hành thực tế: người mua khóa `999.000đ` tự học ở nhà không thể tự cài đặt trơn tru hệ thống Agent phức tạp vốn đòi hỏi môi trường dòng lệnh, khác biệt giữa macOS và Windows, khóa API trả phí và dung lượng video hàng gigabyte; đồng thời lúc quét nhanh thư mục `/Users/vietmac/Documents/CODE`, Quân 2 chưa thấy thư mục `edit-pro-lite` nên cảnh báo nếu dạy bộ dựng AI ở gói 999k thì lớp trực tiếp K5 `4.000.000đ` sẽ mất điểm khác biệt lớn nhất.
- **[KIỂM CHỨNG MAC & PHẢN BIỆN NGƯỢC]** Gemini trích xuất trực tiếp hồ sơ kỹ thuật thật trên máy Mac tại `~/.gemini/config/skills/edit-pro-lite/SKILL.md`: gói **Edit Video Lite (Bản cộng đồng đa Agent)** là có thật, chạy cục bộ `100%` trên máy cá nhân với **0 đồng phí API**, gồm đủ 3 chế độ dựng sắc bén là `basic` (cắt khoảng lặng > 0.65s, đắp cảnh trám, lên phụ đề), `coa` (giữ câu nói đúng cuối cùng khi vừa đi vừa nói) và `cine` (cắt cảnh không lời khớp phách nhạc). Tuy nhiên, đọc kỹ dòng `11–12` của `SKILL.md` thì Quân 2 hoàn toàn có lý ở khâu cài đặt: gói này vẫn yêu cầu máy tính có sẵn môi trường Python riêng `~/.mfx_v3/venv` (`faster_whisper` + `ffmpeg`) kèm ứng dụng Agent (`Antigravity`, `Claude` hoặc `Codex`), không phải tệp bấm đúp là chạy ngay cho người không rành máy tính.
- **[ĐIỂM THỐNG NHẤT VÒNG 2]** Hai bên thống nhất thiết lập **Kiến trúc AI 3 Tầng A / B / C** vừa trung thực với người mua, vừa miễn nhiễm rủi ro quá tải hỗ trợ, vừa tạo đường dẫn tự nhiên lên K5:
  1. **Tầng A (Phần cam kết chính thức trên trang bán — Chạy 100% trên trình duyệt & điện thoại):** Đóng khung lời hứa đo đếm được: *"AI chỉ chỗ cắt trong 5 phút, bạn bấm cắt trong CapCut khoảng 15 phút."* Học viên dùng phụ đề tự động sẵn có trong CapCut kết hợp với **3 trợ lý Gem/GPT chạy thẳng trên trình duyệt web** (lọc câu nói vấp trả danh sách mốc thời gian cắt; gợi ý cảnh trám theo 6 quy tắc; kiểm tra 3 chốt trước khi đăng). Bấm đường dẫn là chạy, khớp hoàn toàn với tên gọi *"Làn CapCut"* tại `k5.fedu.vn/index.html:345`.
  2. **Tầng B (Quà tặng cộng đồng tự cài — Miễn hỗ trợ kỹ thuật 1-1):** Tặng gói `Edit Video Lite` chạy cục bộ 0 phí API ở mục Quà tặng bên dưới (tuyệt đối không đưa lên tiêu đề mở đầu trang bán), ghi minh bạch yêu cầu máy tính, cung cấp kèm **1 bộ cài tự động bằng 1 lệnh** cho Mac/Windows và **1 video hướng dẫn cài 5 phút**.
  3. **Tầng C (Chỉ quay màn hình cho xem thực tế — Cầu nối thẳng lên Offline K5):** Trong Bài 11 có một phân đoạn ngắn quay màn hình anh Việt chạy bộ `edit-video-pro` bản đầy đủ may đo riêng theo nhận diện thương hiệu trên chính clip thô của học viên (so sánh dựng tay 2 giờ với máy chạy vài phút), kèm dòng chú thích rõ: *"Hệ thống may đo này được trợ giảng cài trực tiếp tận laptop và tinh chỉnh tại lớp Offline K5."*

### 2.3. Tranh biện 3: Đảo vị trí bài AI Tầng A lên đầu Chặng 2 để không tắc đầu ra

- **[ĐỀ XUẤT BAN ĐẦU GEMINI]** Ở cả bản nháp 12 bài trước đó (`khung-12-bai-khoa-online-skool.md`, Bài 09) lẫn bản khung 14 bài vòng đầu, Gemini xếp toàn bộ các bài về công cụ AI nằm gom ở Chặng 3 sau khi học viên đã đi qua Chặng 2 (quay các định dạng có lời nói).
- **[PHẢN BIỆN VÒNG 2 QUÂN 2]** Phát hiện điểm nghẽn trình tự học tập: ở Chặng 2 học viên đã được giao nhiệm vụ bấm máy quay và nộp **Video 1** cùng **Video 2**, nhưng mãi sang Chặng 3 mới được chỉ cách dùng AI lọc câu nói lặp và cắt ghép cơ bản. Người mới quay xong một đoạn nói vấp vài lần sẽ lúng túng không biết cắt thế nào để ra bài nộp.
- **[ĐIỂM THỐNG NHẤT VÒNG 2]** Chuyển bài **AI Tầng A: Dựng nhanh tối thiểu** từ Chặng 3 lên đứng làm **Bài số 05 (bài mở đầu Chặng 2)**. Ngay khi bước sang phần có giọng nói, học viên nắm trong tay thao tác lọc câu vấp và cắt CapCut 15 phút trước, nhờ vậy từ Bài 06 đến Bài 10 học đến bậc nào là tự cắt sạch xuất ra sản phẩm thật ngay ở bậc đó.

### 2.4. Tranh biện 4: Phối hợp Giao diện sáng của 30ngayviral với Lõi thanh toán của video.fedu.vn

- **[ĐỀ XUẤT & PHẢN BIỆN VÒNG 1]** Cả hai bên nhanh chóng đồng thuận chọn tên miền đích là `video.fedu.vn` (ngắn, đúng bản chất sản phẩm, lâu bền), nhưng lấy mã nguồn giao diện của `30ngayviral.fedu.vn` làm khung hiển thị vì trang này dùng nền sáng đồng bộ với `kenh.fedu.vn` và `k5.fedu.vn`, toàn bộ nội dung chữ đã tách sạch vào `src/content.ts` (`SECTIONS_MAP.md`), đồng thời ghép thêm 3 khối giao diện rất chắc tay từ `xaykenh-video.fedu.vn` là `GuaranteeSection`, `PriceAnchorSection` và `TargetAudienceSection`.
- **[PHÁT HIỆN MÃ NGUỒN VÒNG 2 CỦA QUÂN 2]** Khi mổ sâu vào hai thư mục `api/payment/` để chuẩn bị gộp, Quân 2 lật lại quyết định về phần máy chủ thanh toán: **Không được lấy bộ xử lý thanh toán của `30ngayviral`**. Mã nguồn `video.fedu.vn/api/payment/_sepay.ts` vượt trội hơn hẳn vì đã có bước gọi kiểm tra ngược giao dịch thực tế với SePay và khóa cứng con số `999000` ở dòng 6 (ngăn biến môi trường cũ `599000` ghi đè), trong khi `30ngayviral` không có `_sepay.ts` và vẫn phụ thuộc biến `COURSE_AMOUNT`.
- **[ĐIỂM THỐNG NHẤT VÒNG 2]** Kiến trúc hợp nhất lấy phần tốt nhất của cả hai kho code: **Tầng giao diện sáng (Frontend) lấy từ `30ngayviral` + 3 khối `xaykenh-video`; Tầng xử lý đơn và đối soát tiền (Backend) lấy nguyên cụm `_sepay.ts` + `webhook.ts` + `confirm.ts` + `check.ts` của `video.fedu.vn`** sau khi đã vá kín lỗ hổng `SEPAY_WEBHOOK_KEY`, khóa trùng mã giao dịch và bảo mật kênh `ntfy`.

### 2.5. Tranh biện 5: Giữ nguyên 4 khóa cũ làm Thư viện bản cũ để bảo vệ học viên đã mua

- **[ĐỀ XUẤT BAN ĐẦU GEMINI]** Dựa trên khung 12 bài cũ, dự kiến tắt ẩn 27 bài trùng/trống và gom 72 bài hiệu ứng CapCut lẻ sang một mục phụ để mặt lớp gọn sạch.
- **[PHẢN BIỆN VÒNG 1 QUÂN 2]** Nhắc nhở rủi ro chăm sóc khách hàng: hàng trăm học viên cũ đã trả tiền mua gói gồm 4 khóa hiện hữu trên Skool; nếu sáng ngủ dậy thấy hàng chục bài học quen thuộc bị ẩn mất hoặc xáo trộn hoàn toàn, họ sẽ hoang mang khiếu nại. Thêm vào đó, cần khóa lại một danh sách bài chuẩn duy nhất thay vì để tồn tại các con số thống kê lệch nhau (121 bài 2 khóa CapCut so với tổng 132–142 mục khi tính cả Khóa 3, Khóa 4 và trang nháp).
- **[ĐIỂM THỐNG NHẤT VÒNG 2]** Áp dụng chính sách **Không tước bớt bất kỳ bài học nào đã xuất bản của người cũ**: giữ nguyên toàn bộ 4 khóa hiện có, chỉ gắn thêm nhãn tiền tố `[Thư Viện Bản Cũ]` vào tên từng khóa (dọn bỏ đúng `2` trang `New page` rỗng không có nội dung và sửa lại tiêu đề Mục 05 Khóa 2 đang ghi nhầm chữ *"ánh sáng"*). Khóa học mới **14 bài · 4 chặng đầu ra** được mở thành khóa số 1 đặt trang trọng ngay đầu trang Classroom: học viên mới vào đi thẳng một mạch không lạc đường, học viên cũ vừa còn nguyên kho tra cứu xưa vừa được học thêm khóa mới hoàn toàn miễn phí.

## 3. Phương án hợp nhất thành 1 sản phẩm và 1 trang duy nhất trên video.fedu.vn

Toàn bộ lượng khách từ các luồng quảng cáo và các kênh nội dung tự nhiên được gom về một mặt tiền duy nhất là `video.fedu.vn`, dùng giao diện sáng đồng bộ thị giác với `kenh.fedu.vn` và `k5.fedu.vn`, trong khi vẫn bảo toàn thông điệp riêng của từng mẫu quảng cáo đang chạy thông qua tham số nhận diện nguồn truy cập.

### 3.1. Bảng quy hoạch 6 tên miền và lộ trình điều hướng an toàn 302 sang 301

| Địa chỉ miền / Đường dẫn | Vai trò trong hệ sinh thái | Thao tác kỹ thuật cụ thể khi triển khai |
| :--- | :--- | :--- |
| **`video.fedu.vn`** | Trang bán chính thức duy nhất của gói Video Online `999.000đ`. | Ráp giao diện sáng từ `30ngayviral` (+3 khối từ `xaykenh-video`) chạy trên lõi thanh toán `_sepay.ts` đã vá khóa bảo mật của `video.fedu.vn`. |
| **`video.fedu.vn/cu`** | Kho lưu trữ trực quan bản giao diện tối cũ để anh Việt đối chiếu hoặc đảo chiều nhanh. | Biên dịch bản cũ với `base: '/cu/'` đặt vào `public/cu/`; xếp luật `/cu/(.*)` đứng trước luật chung; gắn `noindex, nofollow`; sửa `Checkout.tsx:708` (`599K` → `VIDEO`) và gỡ dòng hứa 2 đèn. |
| **`30ngayviral.fedu.vn`** | Cổng tiếp nhận khách từ quảng cáo cũ điều hướng về trang chính. | Điều hướng mẫu `/((?!api/).*)` sang `video.fedu.vn/?v=30ngay` kèm giữ nguyên toàn bộ chuỗi UTM; **giữ nhánh `/api/*` hoạt động đủ 30 ngày** để đón khách đã lưu ảnh mã QR cũ chuyển khoản muộn. |
| **`xaykenh-video.fedu.vn`** | Thu gọn mặt tiền thứ ba đang gây trùng tên với `kenh.fedu.vn`. | Điều hướng sang `video.fedu.vn/?v=xaykenh` (bảo toàn UTM) **chỉ sau khi anh Việt xác nhận** đã tắt quảng cáo trên miền này; bản sao lưu DNS giữ tại `Quản gia/cf_port/dns_backup/`. |
| **`k5.fedu.vn`** | Sản phẩm bậc cao hơn (Lớp trực tiếp 2 ngày, mức phí `4.000.000đ`). | Cập nhật dòng `482` của `k5.fedu.vn/index.html` khớp với tên khóa Online mới; bổ sung dòng quyền lợi trừ `999.000đ` cho học viên Online nâng cấp trong 60 ngày nếu anh Việt duyệt. |
| **`kenh.fedu.vn`** | Nền tảng đọc miễn phí giải thích tư duy xây kênh ra khách. | Nối hai chiều: trên `kenh.fedu.vn` đặt nút *"Bắt đầu tự quay bằng 1 điện thoại"* dẫn sang `video.fedu.vn`; trên `video.fedu.vn` gắn đường dẫn *"Đọc trước tư duy gốc"* trỏ về `kenh.fedu.vn`. |

- **[PHA 1 — 14 NGÀY ĐẦU DÙNG MÃ 302]** Trong hai tuần đầu sau khi lên trang mới, toàn bộ lệnh điều hướng từ `30ngayviral.fedu.vn` (và `xaykenh-video.fedu.vn`) bắt buộc dùng mã tạm thời **`302 Found`**. Vì mã `302` không bị trình duyệt của khách khóa cứng vào bộ nhớ đệm như `301`, nên anh Việt có thể kiểm tra thực tế tỷ lệ đăng ký và quay lại bản dự phòng `/cu` bất cứ lúc nào trong vài phút nếu muốn chỉnh sửa.
- **[PHA 2 — GIỮ ĐƯỜNG ỐNG API CŨ 30 NGÀY]** Khách hàng Việt Nam thường chụp màn hình mã QR ngân hàng trên `30ngayviral.fedu.vn` rồi vài ngày sau mới mở ứng dụng chuyển tiền; do đó nhánh `/api/*` của `30ngayviral` được giữ sống trọn **30 ngày** nên không lo mất đơn thanh toán muộn.
- **[PHA 3 — KHÓA MÃ 301 VĨNH VIỄN]** Sau 14 ngày số đơn và Pixel chạy ổn định, nghĩa là trang mới đã chứng minh được hiệu quả thực tế, anh Việt nghiệm thu xong mới nâng mã điều hướng từ `302` lên **`301 Moved Permanently`** để gom trọn điểm uy tín tên miền về `video.fedu.vn`.

### 3.2. Thiết kế chi tiết 11 Section của trang video.fedu.vn bản mới

Khung giao diện kế thừa kiến trúc dữ liệu tách rời trong `src/content.ts` của `30ngayviral.fedu.vn` (`SECTIONS_MAP.md`), loại bỏ hoàn toàn các khối hù dọa thuật toán hoặc hứa hẹn lên xu hướng ảo, thay bằng 11 phần mạch lạc đi đúng tâm lý của chủ cơ sở làm nghề thật:

| Thứ tự | Tên khối trên trang (`#id`) | Nguồn kế thừa & Cấu trúc hiển thị cốt lõi |
| :--- | :--- | :--- |
| **01** | **Mở đầu linh hoạt theo luồng quảng cáo (`#hero`)** | Kế thừa `HeroSection.tsx`, tự đổi dòng tiêu đề theo tham số `?v=30ngay`, `?v=video` hoặc `?v=xaykenh` để khớp 100% với lời hứa trên mẫu quảng cáo khách vừa bấm. Khi khách vào thẳng không có tham số, hiển thị câu chuẩn: *"Tự quay cảnh thật bằng 1 điện thoại, để AI chỉ chỗ cắt. Kênh ra khách thật, không học thuộc kịch bản, không thức đêm dựng."* Đi kèm 1 video ngắn `30–45 giây` và 1 nút đăng ký rõ ràng. |
| **02** | **Nhánh chọn điểm xuất phát: Bạn đang ở đâu? (`#starting-point`)** | Tái cấu trúc từ `solutionsTabs` với 3 thẻ bấm thực tế: *(1) Chưa dám lộ mặt trước ống kính*, *(2) Đã quay đều nhưng chỉ có người xem chùa, không ra khách hỏi*, *(3) Quay được nhưng mỗi clip ngồi cắt ghép mất cả buổi tối*. Bấm vào thẻ nào trang nhảy thẳng tới đúng bậc tháo gỡ tương ứng trong lộ trình. |
| **03** | **Đối chiếu Trước – Sau từ bài nộp thật (`#before-after`)** | Kế thừa `BeforeAfterSection.tsx`: đặt cạnh nhau bản quay thô lần đầu và bản hoàn thiện sau khi chỉnh cự ly máy, hướng đón sáng cửa sổ cùng nhịp 3 giây của **anh Nhật Anh (`#549`)** và **anh Thái Salem (`#548`)**. Tuyệt đối không dùng clip biểu diễn kỹ xảo rời rạc. |
| **04** | **Vì sao kênh ít tim vẫn ra khách đều (`#trust-logic`)** | Đồng bộ trực tiếp với `kenh.fedu.vn`: giải thích quy luật tích lũy **7 giờ niềm tin**, hành vi của **90% khách Lurker** có khả năng chi trả cao (xem im lặng, gửi link qua Zalo bàn riêng với người nhà rồi nhắn đặt lịch) và sức nặng của cảnh quay tốn công thật; gắn kèm nút mở bài đọc sâu trên `kenh.fedu.vn`. |
| **05** | **Lộ trình 4 chặng tính bằng 4 video đầu ra (`#roadmap`)** | Nâng cấp `RoadmapSection.tsx`: không liệt kê tên bài lý thuyết dài dòng mà neo thẳng vào 4 thành phẩm người học cầm về tay từ **Video 0** (15 cảnh trám nhịp 3 giây), **Video 1** (tay làm nghề lồng tiếng thật), **Video 2** (vừa đi vừa nói hoặc ngồi bàn 20/80) tới **Video 3** (bản dựng sạch qua 3 chốt xuất bản). |
| **06** | **Cảnh Trám sống và kỹ thuật Mồi & Nối (`#craft-broll`)** | Dựng từ `SkillsSection.tsx` với 1 video ngắn cắt khớp mượt trên cử động đời thường và 6 quy tắc `Giờ – Sáng – Đường – Tĩnh – Động – Vào`, giúp nhóm khách yêu hình ảnh đẹp từ trang `video.fedu.vn` cũ thấy rõ phần kỹ thuật họ tìm kiếm vẫn nằm trọn tại đây nhưng phục vụ trực tiếp cho bài nói có khách. |
| **07** | **AI giúp bạn đến đâu — Phân định 3 Tầng trung thực (`#ai-honest`)** | Chỉ đóng khung lời hứa thương mại ở **Tầng A**: *"AI chỉ chỗ cắt trong 5 phút, bạn bấm cắt trong CapCut khoảng 15 phút"* (ai cũng làm được ngay trên Web & điện thoại). Giới thiệu **Tầng B** (`Edit Video Lite`) ở đúng vai trò quà tặng kèm điều kiện cấu hình máy; mở khung xem trước **Tầng C** (màn hình chạy thật trên máy anh Việt) để dẫn người cần cài sẵn tận máy sang `k5.fedu.vn`. |
| **08** | **Bộ quà tặng hệ sinh thái dùng ngay (`#bonus`)** | Kế thừa `BonusSection.tsx`: tặng quyền dùng kho nhạc nền chuẩn mức âm `nhac.fedu.vn`, bộ thẻ bốc câu hỏi mở luyện phản xạ nói `tuimu.fedu.vn`, thư viện mẫu quan sát góc quay `brollbank.fedu.vn` (ghi rõ dùng để học góc máy, không tải đắp hộ làm giả kênh) và bộ cài `Edit Video Lite` (có ghi điều kiện máy). |
| **09** | **Cam kết hoàn phí 7 ngày & Khung giới hạn chữa bài (`#guarantee`)** | Lấy `GuaranteeSection` từ `xaykenh-video`: giữ nguyên cam kết **hoàn tiền 100% trong 7 ngày đầu** (bảo toàn uy tín đã hứa trên `30ngayviral`). Quy định minh bạch mức hỗ trợ của gói 999k: **chữa 3 video đầu tiên trong vòng 60 ngày**, trợ giảng phản hồi trong **72 giờ**, mỗi tuần anh Việt chọn bài tiêu biểu quay video chữa chung — tách bạch rõ với chế độ sửa bài 30 ngày liên tục qua nhóm Zalo riêng của lớp K5. |
| **10** | **Bảng đối chiếu Online 999.000đ và Offline K5 4.000.000đ (`#compare-k5`)** | Ghép `PriceAnchorSection` và `TargetAudienceSection` từ `xaykenh-video` thành bảng 3 cột sáng rõ: *Tự làm tại nhà qua Web & CapCut (Online 999k)* · *Được trợ giảng cài bộ dựng tận laptop (K5 4tr)* · *Được sửa góc quay và giọng nói trực tiếp 2 ngày tại lớp (K5 4tr)*, kèm dòng ưu đãi trừ `999.000đ` nếu nâng cấp trong 60 ngày (khi anh Việt bật). |
| **11** | **Hỏi đáp thực tế & Khu vực thanh toán VietQR (`#faq-checkout`)** | Kế thừa `FaqSection.tsx` (viết lại trọn vẹn câu hỏi về AI và máy tính cho khớp 3 tầng A/B/C) nối liền xuống khung điền thông tin tạo mã VietQR TPBank tự động. |

### 3.3. Kiến trúc Backend thanh toán và tự động hóa hợp nhất (Đã vá bảo mật)

Toàn bộ đường ống nhận tiền, đối soát và cấp quyền vào lớp Skool được gom về một đầu mối duy nhất trên `video.fedu.vn/api/payment/`, khóa chặt các khe hở bảo mật đã phát hiện ở Mục 1.7 theo 7 chặng nối tiếp nhau:

- **[CHẶNG 1 — FORM ĐĂNG KÝ & MÃ VIETQR EMVCO]** Học viên điền Họ tên, Số điện thoại và địa chỉ Email dùng đăng nhập Skool (hệ thống đính kèm tự động nhãn nguồn `?v=` và bộ tham số UTM từ phiên truy cập). Máy chủ sinh mã VietQR chuẩn EMVCo trỏ về tài khoản **TPBank `88804101986`**, số tiền khóa cứng `999.000đ`, nội dung chuyển khoản mang tiền tố chuẩn `VIDEO...` (bộ đọc nội dung ở cổng nhận vẫn mở tương thích ngược với cả tiền tố cũ của `30ngayviral` và `xaykenh-video` để không sót đơn giao thời).
- **[CHẶNG 2 — CỔNG SEPAY WEBHOOK KHÓA CHẶT FAIL-CLOSED]** Trên bảng điều khiển SePay chỉ giữ **1 đường dẫn webhook chính** trỏ về `video.fedu.vn/api/payment/webhook.ts` (đường dẫn cũ bên `30ngayviral` giữ song song 30 ngày rồi gỡ hẳn). Sửa trực tiếp đoạn mã dòng `169–173` của `webhook.ts`: bắt buộc kiểm tra sự tồn tại của biến môi trường `SEPAY_WEBHOOK_KEY`; nếu thiếu biến hoặc khóa gửi kèm trong tiêu đề gói tin không khớp thì trả lỗi từ chối ngay lập tức, tuyệt đối không cho chạy xuống nhánh mời lớp.
- **[CHẶNG 3 — ĐỐI SOÁT NGƯỢC GIAO DỊCH THỰC QUA _SEPAY.TS]** Ngay cả khi gói tin vượt qua lớp khóa webhook, máy chủ vẫn gọi hàm trong `video.fedu.vn/api/payment/_sepay.ts` hỏi ngược trực tiếp lên máy chủ SePay để xác nhận giao dịch đó có thật trên sổ ngân hàng và tổng tiền thực nhận đạt đúng `999000` (giá trị khóa cứng ở dòng 6 của `_sepay.ts`, loại bỏ hoàn toàn rủi ro đọc nhầm biến `COURSE_AMOUNT` cũ).
- **[CHẶNG 4 — CHỐNG XỬ LÝ TRÙNG GIAO DỊCH THEO TXID]** Trước khi phát sinh bất kỳ thư điện tử hay lệnh mời vào lớp nào, hệ thống tra cứu mã giao dịch ngân hàng (`txId`) trên sổ trạng thái. Nếu mã `txId` này đã được đóng dấu hoàn tất trước đó (do SePay gửi lặp lại khi mạng chập chờn), API trả mã `200 OK` và kết thúc êm, không gửi trùng hai email hay bắn hai lệnh mời Skool.
- **[CHẶNG 5 — ĐỒNG BỘ SỔ CÁI BA ĐIỂM]** Ngay khi giao dịch hợp lệ lần đầu, dữ liệu học viên cùng nguồn quảng cáo được ghi đồng thời vào **Google Sheets** quản lý đơn, cập nhật hồ sơ học viên trên **`stu.fedu.vn`** và cộng số liệu doanh thu tức thì lên bảng theo dõi **`led.fedu.vn`**.
- **[CHẶNG 6 — GỬI EMAIL RESEND & KÍCH HOẠT MỜI SKOOL CÓ TOKEN]** Hệ thống gọi **Resend API** gửi thư xác nhận kèm hướng dẫn vào Bài 01 cho học viên. Đồng thời, tên kênh `ntfy` được xóa bỏ hoàn toàn khỏi mã nguồn cứng (`confirm.ts:313`) để chuyển vào biến môi trường `NTFY_SKOOL_TOPIC` đi kèm khóa xác thực `NTFY_ACCESS_TOKEN`. Phía **HuggingFace Worker** lắng nghe kênh này để bấm mời tự động vào Skool bắt buộc thực hiện thêm một bước gọi kiểm tra chéo trạng thái đơn đã xác thực trước khi phát thư mời.
- **[CHẶNG 7 — THÔNG BÁO TELEGRAM QUẢN TRỊ]** Bắn tin nhắn tóm tắt đơn hàng mới (Họ tên, SĐT, Email, mã `txId`, luồng `?v=` và chiến dịch UTM) thẳng về kênh Telegram nội bộ để anh Việt và trợ giảng nắm bắt ngay.

## 4. Cấu trúc khóa học Online mới trên Skool (14 bài · 4 chặng đầu ra)

Trên trang Classroom của `skool.com/nguyenducviet-8640/classroom`, khóa học mới được ghim ở vị trí số 1 để đón toàn bộ học viên mới đi theo một đường thẳng duy nhất. Bốn khóa học cũ được giữ nguyên vẹn nội dung, đổi tên gắn nhãn `[Thư Viện Bản Cũ]` ở đầu để bảo toàn quyền lợi tra cứu cho người học cũ; đồng thời xóa bỏ `2` trang `New page` rỗng và sửa lại tên Mục 05 của Khóa 2 đang ghi sai chữ *"ánh sáng"*. Toàn bộ các bài quay mới đều giữ tiết tấu gọn sắc `3–5 phút/bài` đồng bộ với nhịp truyền đạt hiện tại của anh Việt tại lớp K5.

### 4.1. Đối chiếu sự nâng cấp từ bản nháp 12 bài lên khung chốt 14 bài

So với bản nháp 12 bài trước đó (`khung-12-bai-khoa-online-skool.md`), khung 14 bài sau hai vòng phản biện cùng Quân 2 đã khắc phục trọn vẹn bốn điểm gãy sư phạm:

| Hạng mục đối chiếu | Khung 12 bài nháp trước đó | Khung 14 bài chính thức đã thống nhất |
| :--- | :--- | :--- |
| **Thứ tự học dựng AI** | Đặt bài AI lọc câu nói lặp ở Bài 09 (Chặng 3), làm người học quay xong ở Chặng 2 chưa biết tự cắt nháp. | Đẩy **AI Tầng A lên ngay Bài 05 (mở đầu Chặng 2)** trước khi học viên bấm máy quay bài nói đầu tiên. |
| **Ngữ pháp Cảnh Trám** | Gom chung vào kỹ thuật chuyển cảnh đời thường và đặt quy tắc 80/20 ở cuối khóa. | Đưa **6 quy tắc `Giờ – Sáng – Đường – Tĩnh – Động – Vào`** vào Bài 02 và lập riêng **Bài 04: Kho 30 cảnh sống** để khóa chặt đầu ra *Video 0*. |
| **Các bậc lên hình** | Dừng ở 4 bậc (Thu âm đè hình, Vừa đi vừa nói, Ngồi bàn 20/80, Rút ý thẻ 4 dòng). | Tách riêng bài Kịch bản 5 câu khách hỏi thật (Bài 06) và mở đủ **5 Bậc Định Dạng Lên Hình**, bổ sung Lát cắt 5 giây chỗ khó nói giấu kín (`Tầng 2.5`) cùng phản xạ nói qua `tuimu.fedu.vn` (Bài 10). |
| **Cơ chế vận hành cuối khóa** | Kết thúc tĩnh ở Bài 12 chữa hai ca đầu tay. | Tách thành **Chặng 4 gồm Bài 13 (Con mắt tự chấm)** và **Bài 14 (Thư viện chữa bài sống)** tự dày thêm 1 ca Trước–Sau mới mỗi tuần. |

### 4.2. Chặng 1 — Mắt nhìn và kỹ thuật quay Cảnh Trám sống (Đầu ra Video 0)

Chặng mở đầu gỡ bỏ sự e ngại máy quay ngay trong ngày thứ nhất: học viên chưa phải ngồi nói câu nào trước ống kính mà rèn con mắt quan sát ánh sáng, cự ly và nhịp cử động thực tế để xuất ra **Video 0 (15 cảnh trám đời thực cắt gọn theo nhịp 3 giây)**.

#### Bài 01: Bản đồ 3 tuần ra 3 video và cách học để không bỏ dở giữa chừng

- **[MỤC TIÊU ĐẦU RA]** Nắm rõ đích đến tính bằng sản phẩm thật qua từng tuần, bỏ thói quen ngồi xem hết danh sách bài giảng phần mềm rồi mới dám cầm điện thoại lên bấm máy.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt đi bộ nói ngoài trời (`YAP`), thay thế hoàn toàn bài mở đầu cũ dài `11p36s` và bài tóm tắt cũ `2p41s`.
- **[THỜI LƯỢNG DỰ KIẾN]** `3–4 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Sơ đồ 4 chặng đầu ra (Video 0 → Video 3) và đường dẫn đọc bài nền tảng tư duy miễn phí trên `kenh.fedu.vn`.

#### Bài 02: Tổ hợp Toàn – Trung – Cận, nhịp 3 giây và 6 quy tắc Cảnh Trám

- **[MỤC TIÊU ĐẦU RA]** Biết đứng trong không gian hẹp đổi 3 cỡ cảnh xa – vừa – sát tay theo nhịp 3 giây, đồng thời áp đúng 6 quy tắc ngữ pháp Cảnh Trám: **`Giờ – Sáng – Đường – Tĩnh – Động – Vào`**.
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay mới đoạn đi bộ nói ngoài trời (`YAP`) giải thích 6 quy tắc Cảnh Trám + ghép liền 3 clip thực hành sắc nét sẵn có ở Khóa 2 Mục 02 (`Lý thuyết quay và cắt bằng điện thoại 1p14s`, `Quy tắc 3s với điện thoại 0p33s`, `Thực hành quay trong phòng nhỏ với 3 cảnh 0p41s`).
- **[THỜI LƯỢNG DỰ KIẾN]** `5 phút` (gồm ~2p30s dẫn mới + 2p28s clip mẫu thực tế).
- **[TÀI NGUYÊN GẮN KÈM]** Thẻ nhắc nhanh 6 chữ `Giờ – Sáng – Đường – Tĩnh – Động – Vào` lưu ảnh trên màn hình điện thoại trước khi bấm quay.

#### Bài 03: Cử động đời thường và kỹ thuật Mồi & Nối chỗ đông người

- **[MỤC TIÊU ĐẦU RA]** Tự cầm chân máy đi một mình ngoài phố, quán cà phê hay tại phòng làm việc đông người vẫn lấy được cảnh tự nhiên, cắt khớp mượt trên cử động tay chân mà không thừa đoạn đứng chờ đầu đuôi.
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay mới `20–30 giây` mở đầu định nghĩa lại theo ngôn ngữ *"Cảnh Trám"* + ghép chùm clip thực hành sẵn có ở Khóa 2 Mục 02–03 (`6 bài tập đi bộ, lấy sách, gõ máy tính, pha cà phê, uống nước`, video `Chữa bài thực hành 7p16s`, `Chuyển cảnh cấp 1 chỗ đông người 5p55s`, `Kỹ thuật Mồi và Nối 4p44s`, `Cấp 2 đặt chân máy thả lỏng cơ thể 4p41s`).
- **[THỜI LƯỢNG DỰ KIẾN]** Bài học dạng mô-đun thực hành chọn lọc: mở đầu `0p30s` + học viên chọn đúng tình huống sát mình để xem và tập theo (`4–7 phút/clip`).
- **[TÀI NGUYÊN GẮN KÈM]** Đường dẫn xem thư viện mẫu `brollbank.fedu.vn` kèm lưu ý rõ: chỉ xem để học cách đặt góc máy và hướng sáng, không tải về đắp vào kênh bán hàng.

#### Bài 04: Xây dựng Kho 30 cảnh sống của riêng cơ sở mình (Nộp Video 0)

- **[MỤC TIÊU ĐẦU RA]** Tự quay tích lũy một thư mục 30 cảnh dọc từ chính đôi tay làm nghề, khay dụng cụ, mặt tiền và không gian làm việc thật (giữ trần tối thiểu `80%` cảnh thật tự quay trên kênh), cắt nối hoàn chỉnh thành **Video 0** gồm 15 cảnh trám nhịp 3 giây.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt đi bộ nói ngoài trời (`YAP`), chỉ cách gom mỗi tuần 5–7 cảnh dọc vào album riêng trên điện thoại để cả tháng luôn sẵn nguyên liệu đắp bài nói.
- **[THỜI LƯỢNG DỰ KIẾN]** `3–4 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Danh sách gợi ý 30 góc cảnh sống theo 3 nhóm người học (chủ cơ sở dịch vụ/spa, người bán hàng có quầy kệ, người làm văn phòng hoặc tư vấn độc lập).

### 4.3. Chặng 2 — AI Tầng A, kỹ thuật quay Cảnh Chính và 5 bậc lên hình (Đầu ra Video 1 & 2)

Chặng 2 trang bị ngay công cụ cắt nháp nhẹ nhất ở bài mở màn để tháo bỏ tâm lý ngại ngồi cắt thủ công, sau đó dẫn học viên lấy đúng chất liệu khách hỏi thật ngoài đời để bước qua 5 bậc lên hình và hoàn thành **Video 1** cùng **Video 2**.

#### Bài 05: AI Tầng A — Dựng nhanh tối thiểu trên Web và CapCut trong 15 phút

- **[MỤC TIÊU ĐẦU RA]** Biết thói quen quay thô một mạch (nói vấp câu nào nghỉ 1 giây nói lại nguyên câu, không bấm tắt máy), đưa bản chữ qua trợ lý AI trên trình duyệt để nhận danh sách mốc thời gian cần cắt, rồi vào CapCut bấm cắt gọn và lên phụ đề tự động trong khoảng 15 phút.
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay màn hình ngắn trực quan từng thao tác từ lúc xuất bản chữ, chạy trợ lý lọc câu nói lặp trên web đến lúc bấm cắt trên CapCut *(bài này được chuyển từ Chặng 3 lên mở đầu Chặng 2 theo phản biện Vòng 2)*.
- **[THỜI LƯỢNG DỰ KIẾN]** `5 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Đường dẫn bấm dùng ngay **Trợ lý Gem/GPT số 1 (Lọc câu nói vấp & xuất mốc thời gian cắt)** chạy 100% trên trình duyệt không cần cài đặt.

#### Bài 06: Lấy kịch bản từ 5 câu khách hỏi thật tại quầy và thẻ 4 dòng (Bỏ máy nhắc chữ)

- **[MỤC TIÊU ĐẦU RA]** Thay bỏ hoàn toàn thói quen nhờ AI viết văn mẫu dài rồi liếc mắt đọc máy nhắc chữ; biết rút một câu hỏi thật khách vừa thắc mắc hôm qua thành đúng **thẻ 4 dòng ngắn** (mỗi dòng không quá 6 chữ) để nói bằng lời ăn tiếng nói tự nhiên của mình.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt đi bộ nói ngoài trời (`YAP`), thay thế toàn bộ tư duy *"tìm kịch bản viral"* của Khóa 3 cũ và 4 con bot GPT đời cũ.
- **[THỜI LƯỢNG DỰ KIẾN]** `4 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Khuôn thẻ 4 dòng ghi chú điện thoại và **Trợ lý Gem/GPT số 2 (Đọc bản nháp lời nói, gợi ý danh sách Cảnh Trám cần quay theo 6 quy tắc)**.

#### Bài 07: Định dạng Bậc 1 — Quay đôi tay làm nghề và thu âm giọng thật đè lên (Ra Video 1)

- **[MỤC TIÊU ĐẦU RA]** Tách đôi hai việc khó cho người còn ngại ống kính: ban ngày quay 10–12 cảnh đôi tay thao tác quen nghề, buổi tối ngồi phòng yên tĩnh mở hình lên nói chậm 5–6 câu giải thích và cắt gọn bằng AI Tầng A để xuất ra **Video 1**.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt đi bộ nói ngoài trời (`YAP`) + đính kèm clip thực hành sẵn có `Thực hành kỹ thuật quay BRoll Layer 1p32s` và `Video lồng tiếng mẫu 0p21s`.
- **[THỜI LƯỢNG DỰ KIẾN]** `4 phút` (phần nói mới) + `1p53s` (clip mẫu kèm theo).
- **[TÀI NGUYÊN GẮN KÈM]** Khung kiểm tra nhanh âm lượng thu âm bằng điện thoại trong phòng kín không cần mua micro đắt tiền.

#### Bài 08: Định dạng Bậc 2 — Vừa bước đi vừa nói từng nhịp 2 câu ngắn (Ra Video 2A)

- **[MỤC TIÊU ĐẦU RA]** Biết cầm điện thoại ngang tầm ngực bước đi ngay tại cơ sở hoặc vỉa hè thoáng sáng, nói từng chặng 2 câu trọn ý rồi đổi góc đứng, nối thành bài tư vấn sinh động `45–60 giây` (**Video 2A**) xóa sạch nghi ngờ tài khoản ảo.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt vừa đi bộ ngoài trời vừa làm mẫu trực tiếp ngay trong chính cảnh quay của bài (`YAP`), thay bài cũ `Cách nói khi quay video quảng cáo 1p09s`.
- **[THỜI LƯỢNG DỰ KIẾN]** `4 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Bản vẽ góc cầm máy giảm rung khuỷu tay và cách đón hướng sáng thuận khi bước đi ngoài phố.

#### Bài 09: Định dạng Bậc 3 — Ngồi bàn tỷ lệ 20/80 và ánh sáng cửa sổ chéo 45 độ (Ra Video 2B)

- **[MỤC TIÊU ĐẦU RA]** Dựng được bài phân tích sâu để can khách trước một lựa chọn sai trong ngành cần uy tín cao (nha khoa, phun xăm, chăm sóc da, tư vấn tài chính/luật): đặt máy cạnh cửa sổ đón sáng tự nhiên chéo 45 độ, mặt người làm nghề xuất hiện `20%` thời lượng để đứng tên chịu trách nhiệm, `80%` thời lượng phủ cảnh cận bằng chứng ca việc thật (**Video 2B**).
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay mới `20–30 giây` mở đầu nhấn rõ tỷ lệ 20/80 và đón sáng cửa sổ (bỏ hẳn lời dẫn đặt 2 đèn cũ) + ghép liền video sẵn có ở Khóa 2 Mục 05 (`Lý thuyết ngồi nói Talking Head 5p19s` và `3 bài thực hành chèn cảnh cận insert shot`).
- **[THỜI LƯỢNG DỰ KIẾN]** Mở đầu `0p30s` + clip hướng dẫn sẵn có `5p19s` và cụm bài chèn cảnh cận.
- **[TÀI NGUYÊN GẮN KÈM]** Sơ đồ đặt ghế cạnh cửa sổ góc 45 độ không tốn tiền mua đèn phòng quay.

#### Bài 10: Định dạng Bậc 4 & Bậc 5 — Lát cắt 5 giây giữ thể diện và phản xạ nói cùng tuimu.fedu.vn

- **[MỤC TIÊU ĐẦU RA]** Luyện hai nấc nâng cao cho người đã quen máy: dùng lát cắt tình huống `5 giây` gợi đúng điều khách đang e ngại giấu kín trong lòng (`Tầng 2.5`), và tập phản xạ trả lời tự nhiên không cần soạn giấy trước bằng cách bốc câu hỏi mở ngẫu nhiên.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt đi bộ nói ngoài trời (`YAP`), bấm mở trực tiếp một câu hỏi trên điện thoại để làm mẫu phản xạ trả lời một mạch.
- **[THỜI LƯỢNG DỰ KIẾN]** `4–5 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Quyền truy cập bộ thẻ câu hỏi mở số hóa trên **`tuimu.fedu.vn`** để luyện phản xạ nói hằng ngày.

### 4.4. Chặng 3 — Dựng sâu AI Tầng B/C và 3 chốt xuất bản (Đầu ra Video 3)

Khi học viên đã làm chủ cách quay và cắt gọn bằng Tầng A, Chặng 3 mở tiếp cánh cửa tự động hóa trên máy tính cá nhân cho người muốn tăng tốc độ sản xuất, đồng thời khóa chặt 3 tiêu chuẩn kỹ thuật trước khi đăng để xuất ra **Video 3 hoàn chỉnh sẵn sàng đón khách**.

#### Bài 11: AI Tầng B (Gói Edit Video Lite 3 chế độ) và cửa sổ xem trước Tầng C lên K5

- **[MỤC TIÊU ĐẦU RA]** Người có máy tính đạt chuẩn biết tự chạy bộ quà tặng `Edit Video Lite` cục bộ 0 phí API ở 3 chế độ (`basic` tự cắt khoảng nghỉ > 0.65s và đắp cảnh trám; `coa` giữ lần nói đúng cuối cùng khi xoay người bước đi; `cine` cắt cảnh không lời khớp phách nhạc); đồng thời thấy tận mắt sự khác biệt khi một clip thô của học viên được chạy qua hệ thống may đo riêng ở Tầng C.
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay màn hình ngắn chia làm hai nửa rõ rệt: nửa đầu hướng dẫn chạy `Edit Video Lite` (Tầng B); nửa sau chạy thực tế bộ `edit-video-pro` bản thương hiệu đầy đủ (Tầng C) trên chính clip thô của học viên, ghi rõ phần cài đặt tận laptop này thuộc quyền lợi riêng của lớp trực tiếp Offline K5.
- **[THỜI LƯỢNG DỰ KIẾN]** `5–6 phút` (kèm riêng 1 video phụ 5 phút hướng dẫn chạy câu lệnh cài đặt môi trường cho ai muốn tự cài Tầng B).
- **[TÀI NGUYÊN GẮN KÈM]** Bộ cài tự động 1 lệnh của `Edit Video Lite` cho macOS/Windows (kèm bảng yêu cầu cấu hình máy miễn hỗ trợ 1-1) và đường dẫn tham khảo chương trình `k5.fedu.vn`.

#### Bài 12: Ba chốt kiểm tra trước khi đăng — Phụ đề vùng an toàn, nhạc nền -18dB và cửa đón Zalo (Ra Video 3)

- **[MỤC TIÊU ĐẦU RA]** Rà đúng 3 thông số quyết định độ chỉn chu của **Video 3** trước khi bấm đăng: (1) Phụ đề gọn một dòng đặt nằm hoàn toàn trong vùng an toàn không bị chữ giao diện TikTok/Reels che khuất; (2) Nhạc nền không lời hạ xuống khoảng `-18dB` để giọng nói làm chủ hoàn toàn; (3) Đầu trang cá nhân có ghim rõ thông tin dịch vụ và chỗ bấm nhắn Zalo riêng cho nhóm 90% khách xem im lặng.
- **[ĐỊNH DẠNG THỰC HIỆN]** Anh Việt đi bộ nói ngoài trời (`YAP`) kết hợp chèn hình minh họa vùng an toàn phụ đề và mức âm lượng thật trên màn hình.
- **[THỜI LƯỢNG DỰ KIẾN]** `4 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Kho nhạc nền đã phân loại sẵn theo nhịp nói tại **`nhac.fedu.vn`**, bộ mẫu chữ sạch cho CapCut PC (`4p19s` sẵn có) và **Trợ lý Gem/GPT số 3 (Kiểm tra bài dựng theo 3 chốt xuất bản)**.

### 4.5. Chặng 4 — Con mắt tự chấm và thư viện chữa bài Trước–Sau lớn lên mỗi tuần

Chặng 4 biến khóa học từ một danh sách video thu sẵn cố định thành một lớp học sống động tự dày thêm bằng chính bài làm thực tế của học viên qua từng tuần, giúp người vào sau nhìn lỗi của người đi trước để tự sửa ngay tại bàn.

#### Bài 13: Bảng tự chấm video trong 60 giây trước khi gửi chữa hoặc bấm đăng

- **[MỤC TIÊU ĐẦU RA]** Tự cầm bảng kiểm 5 tiêu chí (hướng sáng mặt, nhịp đổi hình 3 giây, tốc độ vào thẳng ý ở câu đầu, độ sạch câu lặp và tỷ lệ âm lượng nhạc trên thoại) để tự gọt hết lỗi sơ đẳng trước khi nộp bài vào đợt chữa của trợ giảng.
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay màn hình ngắn, anh Việt mở trực tiếp 1 video nháp và chấm mẫu từng dòng trong 60 giây.
- **[THỜI LƯỢNG DỰ KIẾN]** `3–4 phút`.
- **[TÀI NGUYÊN GẮN KÈM]** Biểu mẫu tự chấm 1 trang gắn ngay dưới bài học và mẫu câu nộp bài chuẩn để nhận phản hồi từ trợ giảng trong vòng 72 giờ (áp dụng cho 3 video đầu tiên trong 60 ngày).

#### Bài 14: Thư viện chữa bài Trước – Sau thực tế (Khởi đầu từ ca anh Nhật Anh & anh Thái Salem)

- **[MỤC TIÊU ĐẦU RA]** Xem trực diện cách sửa 5 lỗi đầu tay phổ biến nhất (ngược sáng cửa sổ, đặt máy quá xa, đoạn dạo đầu rườm rà, điểm cắt động tác bị trễ và tiếng nhạc lấn tiếng nói) qua cặp video Trước – Sau của hai học viên mở màn, từ đó áp thẳng vào bài quay của mình.
- **[ĐỊNH DẠNG THỰC HIỆN]** Quay màn hình mổ xẻ song song bản nộp lần đầu và bản làm lại; mở màn bằng hai bối cảnh đối lập rất điển hình là **anh Nhật Anh (`#549` · TP.HCM · tập quay quan sát đời thường)** và **anh Thái Salem (`#548` · chủ cơ sở phun xăm / spa)**. Mỗi tuần anh Việt chọn thêm 1 bài nộp tiêu biểu mới của lớp để quay chữa và đắp nối tiếp vào thư viện này.
- **[THỜI LƯỢNG DỰ KIẾN]** `5 phút` cho video mở màn + cập nhật định kỳ `1 ca chữa mới/tuần` (`3–5 phút/ca`).
- **[TÀI NGUYÊN GẮN KÈM]** Danh mục phân loại các ca chữa bài theo nhóm ngành (Dịch vụ làm đẹp/nha khoa, Cửa hàng bán lẻ, Tư vấn cá nhân, Người mới luyện ống kính) để học viên bấm xem đúng ngành của mình.

## 5. Bảng tổng kiểm kê tài nguyên 5 nhóm và 6 quyết định mở cho anh Việt

Để quá trình chuyển giao diễn ra gọn nhẹ, không cuốn anh Việt vào việc ngồi quay lại hàng chục giờ bài giảng phần mềm, toàn bộ kho học liệu và hạ tầng kỹ thuật hiện có được phân bổ rành mạch vào 5 nhóm xử lý dưới đây.

### 5.1. Phân loại 5 nhóm tài nguyên triển khai

| Nhóm phân loại | Danh mục tài nguyên cụ thể & Quy tắc sử dụng |
| :--- | :--- |
| **1. Đã có sẵn — Đưa vào chạy ngay** | • `13–15` clip thực hành thực sự có hình sắc nét tại Khóa 2 Mục 02 và Mục 03 (cụm Toàn–Trung–Cận, quy tắc 3 giây, 6 bài tập đời thường, chữa bài `7p16s`, Mồi & Nối `4p44s`, chỗ đông người `5p55s`, đặt chân máy `4p41s`). • Clip lý thuyết ngồi bàn `5p19s` + 3 bài chèn cảnh cận (Mục 05) và clip `BRoll Layer 1p32s` + mẫu chữ CapCut PC `4p19s`. • Hệ thống web vệ tinh đang chạy ổn định: kho nhạc **`nhac.fedu.vn`**, thẻ câu hỏi mở **`tuimu.fedu.vn`**, nền tảng tư duy **`kenh.fedu.vn`**. • Mã nguồn giao diện sáng của `30ngayviral.fedu.vn` (`src/content.ts`), 3 component của `xaykenh-video.fedu.vn` và lõi đối soát `_sepay.ts` của `video.fedu.vn`. |
| **2. Cần nâng cấp hoặc đóng gói bổ sung** | • **Quay bù 20–30 giây dẫn nhập mới** cho chùm clip Mục 02–03 (đồng bộ sang tên gọi *"Cảnh Trám"*) và đầu bài Ngồi bàn Bài 09 (bỏ đoạn nhắc đặt đèn, nhấn rõ tỷ lệ `20% mặt – 80% cảnh thật` kèm sáng cửa sổ 45 độ). • **Khóa quy tắc dùng `brollbank.fedu.vn`:** đóng khung rõ trên cả trang bán lẫn trong Bài 03 rằng đây là **thư viện mẫu để học góc quay và ánh sáng**, nghiêm cấm học viên tải cảnh có sẵn về đắp giả làm cảnh cơ sở mình vì làm vậy sẽ phá hỏng tín hiệu thật trên kênh. • **Đóng gói cho `edit-pro-lite` (Tầng B):** soạn thêm **1 bộ cài tự động chạy 1 lệnh** cho macOS và Windows (tự tạo `~/.mfx_v3/venv`, kéo `faster_whisper` + `ffmpeg`) đi kèm **1 video hướng dẫn cài đặt dài 5 phút** và khung miễn trừ hỗ trợ cài máy 1-1. • **Dựng mới 3 trợ lý Gem/GPT trên trình duyệt** (thay hẳn 4 con bot GPT cũ `Miss Video Ads`, `Miss Vlog`, `Miss Idea`...): *(1) Lọc câu nói vấp trả bảng mốc thời gian cắt*, *(2) Đọc lời thoại gợi ý Cảnh Trám theo 6 quy tắc*, *(3) Chấm bài dựng theo 3 chốt xuất bản*. |
| **3. Cần quay mới đi bộ ngoài trời (`8` bài YAP)** | Anh Việt chỉ cần 2 buổi đi bộ sáng bấm máy nói ngắn gọn theo thẻ 4 dòng (mỗi bài `3–4 phút`, tổng thời lượng nói khoảng `28–30 phút`) cho các bài: **Bài 01, Bài 02 (phần 6 quy tắc), Bài 04, Bài 06, Bài 07, Bài 08, Bài 10 và Bài 12**. |
| **4. Cần quay màn hình thao tác (`4` bài ngắn)** | Quay trực tiếp trên máy Mac các bài thao tác thực tế: **Bài 05** (AI Tầng A + cắt CapCut 15 phút), **Bài 11** (chạy `Edit Video Lite` 3 chế độ + demo Tầng C `edit-video-pro` trên clip học viên để dẫn lên K5), **Bài 13** (chấm mẫu bảng tự kiểm 60 giây) và phần mổ xẻ trên màn hình của **Bài 14** (ca anh Nhật Anh & anh Thái Salem). |
| **5. Cất nguyên vẹn vào `[Thư Viện Bản Cũ]`** | Giữ nguyên không xóa để bảo vệ quyền lợi học viên cũ, chỉ gắn nhãn `[Thư Viện Bản Cũ]` lùi xuống dưới trục chính: `39` bài kỹ xảo vui trên CapCut ở Khóa 1, `2` bài đọc toàn bộ nút bấm (`23p58s` và `49p46s`), trọn bộ **Khóa 4** (AI ghép ảnh bìa, thay áo tĩnh), `7` bài công cụ AI đời cũ, `4` bot GPT cũ và **Khóa 3** *Từ Ý Tưởng Đến Kịch Bản Viral* (trừ bài Cấu trúc `20p19s` chờ anh Việt chốt ở bảng dưới). Xóa bỏ `2` trang `New page` rỗng chữ rỗng hình. |

### 5.2. Sáu quyết định kinh doanh chờ anh Việt chốt thêm (Kèm mặc định an toàn)

Mọi cấu phần kỹ thuật và sư phạm đã khớp kín. Để đội triển khai có thể bắt tay chạy ngay mà không bị chờ đợi, sáu câu hỏi thuộc thẩm quyền kinh doanh của anh Việt dưới đây đều đã được thiết lập sẵn một phương án mặc định an toàn nếu chưa có chỉ đạo khác:

| # | Quyết định cần anh Việt xác nhận | Phương án mặc định an toàn nếu triển khai ngay |
| :--- | :--- | :--- |
| **01** | **Chính sách trừ `999.000đ` học phí Online** khi học viên đăng ký nâng cấp lên lớp trực tiếp Offline K5 (`4.000.000đ`) trong vòng 60 ngày. | Tạm ẩn câu hứa trừ tiền trên cả hai trang `video.fedu.vn` và `k5.fedu.vn`, chỉ hiển thị bảng đối chiếu 3 cột quyền lợi rõ ràng cho tới khi anh Việt bật chính sách này. |
| **02** | **Tình trạng chạy quảng cáo của `xaykenh-video.fedu.vn`** và thời điểm cho phép đổi điều hướng về `video.fedu.vn/?v=xaykenh`. | Giữ nguyên trạng DNS và mặt trang `xaykenh-video.fedu.vn` (đã có bản sao lưu tại `Quản gia/cf_port/dns_backup/`), chỉ kích hoạt điều hướng `302` ngay sau khi anh Việt báo đã tắt chiến dịch quảng cáo trỏ vào miền này. |
| **03** | **Vị trí bài `Cấu trúc kịch bản 20p19s` của Khóa 3 cũ:** đưa sang làm tư liệu đọc thêm của khóa mới hay để nguyên trong kho cũ? | Để nguyên trong `[Thư Viện Bản Cũ]` nhằm giữ nhịp bài khóa mới đồng nhất ở mức `3–5 phút/bài` và không bị lẫn thuật ngữ *"viral"* cũ vào Bài 06 (*5 câu khách hỏi thật*). |
| **04** | **Mức trần cho phép dùng cảnh trám do AI tạo** trên kênh của học viên (so với cảnh tự quay bằng điện thoại). | Khóa trần cứng **tối đa `20%` cảnh trám/sơ đồ AI — bắt buộc tối thiểu `80%` cảnh quay thật bằng điện thoại**, và chỉ dùng hình AI cho sơ đồ giải thích cơ chế ngầm không thể cầm máy quay trực tiếp. |
| **05** | **Tên gọi chính thức của khóa học 14 bài mới** trên đầu trang Skool Classroom (đồng bộ với dòng `482` trên `k5.fedu.vn`). | Đặt tên rõ kết quả và công cụ: **`Quay Cảnh Thật & Dựng Nhanh Cùng AI (Trục Chính 14 Bài)`**. |
| **06** | **Mốc ngày nâng mã điều hướng từ `302` (tạm thời) lên `301` (vĩnh viễn)** cho `30ngayviral.fedu.vn` về `video.fedu.vn/?v=30ngay`. | Duy trì `302` trong đúng **14 ngày đầu** kể từ ngày xuất bản trang mới (giữ nhánh `/api/*` của `30ngayviral` sống đủ **30 ngày**); sang ngày thứ 15 kiểm tra số đơn ổn định mới khóa lên `301`. |

### 5.3. Liên kết hồ sơ dữ liệu gốc

- **[HỒ SƠ KIỂM KÊ SỐ 1]** Tra cứu toàn bộ bảng bóc tách chi tiết từng bài trong 4 khóa Skool hiện hữu, thông số thời lượng gốc và kiểm toán mã nguồn hiện trạng hai trang cũ tại: [Tổng quan sản phẩm và dữ liệu Video Skool (File HTML Số 1)](./tong-quan-san-pham-va-du-lieu-video-skool.html).
