/* =========================================================
   MANIFEST — Cây điều hướng chuẩn https://kenh.fedu.vn (22 trang)
   Gồm: Trục Logic 5 Mắt Xích · 4 Định Dạng Theo Trục Hình & Kỹ Thuật Nền · Thực Thi · Bản Cũ
   ========================================================= */
window.LINKS = {
  offline: "https://offline.fedu.vn",
  online:  "https://video.fedu.vn",
  ytuong:  "https://ytuong.fedu.vn",
  broll:   "https://brollbank.fedu.vn",
  nhac:    "https://nhac.fedu.vn",
  profile: "https://fedu.vn",
  backup:  "https://fedu.vn/kenh-goc/"
};

window.HUB = {
  name: "Trung tâm Logic Xây Kênh",
  sub: "Từ 0 → đủ 7 giờ → khách tự chốt",
  groups: [
    { id: "flow", title: "Trục logic & định dạng" },
    { id: "v1",   title: "Bản cũ" }
  ],
  pages: [
    // I. TRỤC LOGIC 5 MẮT XÍCH (6 trang)
    { id: "index",      file: "index.html",         group: "flow", n: "00",  title: "Bản đồ từ 0 đến tự chốt",         short: "Tổng quan",  stage: "ink",     icon: "00",  v2: true, q: "BẢN ĐỒ TỔNG THỂ • 5 MẮT XÍCH · 4 ĐỊNH DẠNG THEO TRỤC HÌNH & KỸ THUẬT LÁT CẮT THẬT" },
    { id: "goc-re",     file: "00-goc-re.html",     group: "flow", n: "0.1", title: "Gốc rễ: vì sao phải lên hình",    short: "Gốc rễ",     stage: "ink",     icon: "0.1", v2: true, q: "GỐC RỄ • MÁY LÀM PHẦN RẺ, NGƯỜI GIỮ PHẦN ĐẮT · MẶT × TÊN × MẮT · VIDEO LÀ MÓN QUÀ · 7–11–4" },
    { id: "tu-duy",     file: "01-tu-duy.html",     group: "flow", n: "01",  title: "Bản chất cuộc chơi & 7 giờ",       short: "Tư duy",     stage: "tuduy",   icon: "01",  v2: true, q: "CHẶNG 01 • BẢO KÊ ĐẦU RA, BỘ KỸ NĂNG MỚI THỜI AI, ĐÓNG GÓI SỰ THẬT & BÀI TOÁN 7 GIỜ" },
    { id: "bat-dau",    file: "02-bat-dau.html",    group: "flow", n: "02",  title: "Tín hiệu đắt giá & Vòng gửi xe",   short: "Bắt đầu",    stage: "batdau",  icon: "02",  v2: true, q: "CHẶNG 02 • TÍN HIỆU ĐẮT GIÁ, 3 ĐẦU RA & VÒNG GỬI XE 3 GIÂY" },
    { id: "logic-kenh", file: "03-logic-kenh.html", group: "flow", n: "03",  title: "5 mắt xích & 3 dòng nội dung",     short: "Logic kênh", stage: "logic",   icon: "03",  v2: true, q: "CHẶNG 03 • QUÁ TRÌNH NGƯỜI XEM THẦM LẶNG & CHỐT ĐƠN QUA ZALO" },
    { id: "niem-tin",   file: "04-niem-tin.html",   group: "flow", n: "04",  title: "Tâm lý 4 tầng & đào tới Tầng 3",   short: "Niềm tin",   stage: "niemtin", icon: "04",  v2: true, q: "CHẶNG 04 • 4 TẦNG ĐỂ ĐÀO CHỖ ĐAU · LÁT CẮT ĐỂ KỂ MÀ KHÔNG GỌI TÊN CẢM XÚC" },

    // II. 4 ĐỊNH DẠNG THEO TRỤC HÌNH & KỸ THUẬT THỰC CHIẾN (12 trang)
    { id: "dinh-dang-2",     file: "05-dinh-dang-2.0.html",          group: "flow", n: "05",   title: "4 định dạng theo trục hình & kỹ thuật nền", short: "Định dạng",      stage: "dinhdang", icon: "05",   v2: true, q: "CHẶNG 05 • HAI TRỤC TÁCH RỜI: 4 ĐỊNH DẠNG ĐẶT MÁY & KỸ THUẬT LÁT CẮT THẬT" },
    { id: "voice-over-2",    file: "dinh-dang/voiceover3.0.html",    group: "flow", parent: "dinh-dang-2", sub: true, n: "5.1",  title: "Thu giọng & cảnh trám (Voice-Over)",          short: "Voice-Over",     stage: "dinhdang", icon: "5.1",  v2: true, q: "ĐỊNH DẠNG 01 • KHÔNG LỘ MẶT, QUAY ĐÔI TAY LÀM VIỆC THẬT & THU GIỌNG SAU" },
    { id: "walk-and-talk-2", file: "dinh-dang/walkntalk2.0.html",    group: "flow", parent: "dinh-dang-2", sub: true, n: "5.2",  title: "Đi bộ nói (Walk & Talk)",                     short: "Walk & Talk",    stage: "dinhdang", icon: "5.2",  v2: true, q: "ĐỊNH DẠNG 02 • ĐI LẠI ĐỂ THẢ LỎNG & 5 DẢI GÓC MÁY LỆCH 45°" },
    { id: "talking-head-2",  file: "dinh-dang/talkinghead2.0.html",  group: "flow", parent: "dinh-dang-2", sub: true, n: "5.3",  title: "Ngồi nói chuyên gia (Talking Head)",          short: "Talking Head",   stage: "dinhdang", icon: "5.3",  v2: true, q: "ĐỊNH DẠNG 03 • MẶT ĐỂ TIN, CẢNH ĐỂ HIỂU, NHỊP ĐỂ XEM HẾT (20/80)" },
    { id: "khong-kich-ban",  file: "dinh-dang/khongkichban.html",    group: "flow", parent: "dinh-dang-2", sub: true, n: "5.4",  title: "Nói không kịch bản (Từ quan điểm riêng)",     short: "Không kịch bản", stage: "dinhdang", icon: "5.4",  v2: true, q: "ĐỊNH DẠNG 04 • XẾP Ý CÙNG AI · CHỐT · KỂ · HỎI · CHUỖI CÂU HỎI" },
    { id: "lat-cat-that",    file: "dinh-dang/lat-cat-that.html",    group: "flow", parent: "dinh-dang-2", sub: true, n: "5.5",  title: "Kỹ thuật lát cắt thật (Storytelling)",        short: "Lát cắt thật",   stage: "dinhdang", icon: "5.5",  v2: true, q: "KỸ THUẬT NỀN • 4 BƯỚC THU CHUYỆN THẬT VỀ 1 VẬT/CÂU NÓI · TẦNG 3 THEO CHỦ THỂ · KẾT THEO MỤC ĐÍCH" },
    { id: "chuyen-canh-2",   file: "dinh-dang/chuyencanh2.0.html",   group: "flow", parent: "dinh-dang-2", sub: true, n: "5.6",  title: "Chuyển cảnh 2.0: Cỡ cảnh, góc máy & 4 cấp độ",short: "Chuyển cảnh",    stage: "dinhdang", icon: "5.6",  v2: true, q: "KỸ THUẬT NỐI • CỠ CẢNH GÓC MÁY • CẤP CƠ BẢN 70/30 • CẦM TAY • CHÂN MÁY ĐIỆN ẢNH • INSERT SHOT" },
    { id: "logic-quay",      file: "dinh-dang/logicquay.html",       group: "flow", parent: "dinh-dang-2", sub: true, n: "5.7",  title: "Logic quay vượt chuẩn",                       short: "Logic quay",     stage: "dinhdang", icon: "5.7",  v2: true, q: "KỸ THUẬT QUAY • 5 BẬC: SHOT TIÊU CHUẨN, KHUNG SẠCH, CHUỖI SHOT, SỐNG TRONG BỐI CẢNH, ĐỘ CHÍN · BỎ 0.5X" },
    { id: "bo-cuc-quay-2",   file: "dinh-dang/bocucquay.html",       group: "flow", parent: "dinh-dang-2", sub: true, n: "5.7c", title: "Bố cục khung hình sạch (cũ)",                 short: "Bố cục (cũ)",    stage: "dinhdang", icon: "5.7",  v2: true, q: "KỸ THUẬT HÌNH • 6 QUY TẮC KHUNG HÌNH SẠCH LÀ LỜI KHEN KHÔNG CẦN NÓI" },
    { id: "vo-boc-31",       file: "dinh-dang/vo-boc-31.html",       group: "flow", parent: "dinh-dang-2", sub: true, n: "5.8",  title: "31 vỏ bọc video tạo khách",                   short: "31 vỏ bọc",      stage: "dinhdang", icon: "5.8",  v2: true, q: "ĐA DẠNG HÓA • MƯỢN CHUYỆN ĐỜI THƯỜNG ĐỂ ĐƯA LÕI TAY NGHỀ VÀO VIDEO", adminOnly: true },
    { id: "megaprompt-2",    file: "dinh-dang/megaprompt2.0.html",   group: "flow", parent: "dinh-dang-2", sub: true, n: "5.9",  title: "Bộ câu lệnh AI (4 định dạng & lát cắt)",      short: "Câu lệnh AI",    stage: "dinhdang", icon: "5.9",  v2: true, q: "CÔNG CỤ AI • BỘ CÂU LỆNH VIẾT KỊCH BẢN 4 ĐỊNH DẠNG & BÀI TẬP LÁT CẮT THẬT" },
    { id: "aida",            file: "dinh-dang/aida.html",            group: "flow", parent: "dinh-dang-2", sub: true, n: "5.10", title: "Khuôn AIDA: gói sản phẩm, dịch vụ dưới 1 phút",short: "AIDA",           stage: "dinhdang", icon: "5.10", v2: true, q: "KHUÔN ĐÓNG GÓI • 4 NGĂN CẢNH · DÙNG LÀM GÌ, Ở ĐÂU, LÚC NÀO · DƯỚI 1 PHÚT" },
    { id: "storytelling-2",  file: "dinh-dang/storytelling2.0.html", group: "flow", parent: "dinh-dang-2", sub: true, n: "5.11", title: "Bài tập tổng hợp: cảnh trám & lát cắt",       short: "Bài tập tổng hợp",stage: "dinhdang", icon: "5.11", v2: true, q: "BÀI TẬP KIỂM TRA • MỘT VIDEO DÙNG ĐỦ CẢNH TRÁM + LỜI CÓ LÁT CẮT CHẠM TẦNG 3 (KHÔNG PHẢI ĐỊNH DẠNG)" },

    // III. THỰC THI & KÊNH THẬT (3 trang)
    { id: "thuc-hanh",   file: "07-thuc-hanh.html",   group: "flow", n: "06",  title: "Lộ trình 4 tuần & 4 kỹ năng", short: "Thực hành", stage: "thuchanh", icon: "06",  v2: true, q: "CHẶNG 06 • LỘ TRÌNH 4 TUẦN CHO NGƯỜI CHỈ CÓ 2–3 GIỜ BẤM MÁY MỖI TUẦN" },
    { id: "day-thoi-ai", file: "08-day-thoi-ai.html", group: "flow", n: "6.1", title: "Dạy và học thời AI",         short: "Thời AI",   stage: "thuchanh", icon: "6.1", v2: true, q: "THỜI AI • CAPCUT CẮT THÔ, MÁY DỰNG, NGƯỜI CHẤM · 4 PHA · 2 LÀN · VIDEO DẠY NÀO CÒN SỐNG" },
    { id: "ca-nghe",     file: "10-ca-nghe.html",     group: "flow", n: "6.2", title: "Ca nghề thật",                 short: "Ca nghề",   stage: "thuchanh", icon: "6.2", v2: true, q: "CA NGHỀ • 12 CA THEO NGHỀ: LĂN TĂN Ở ĐÂU, NÊN QUAY GÌ, CÂU MỞ NÓI ĐƯỢC NGAY" },

    // IV. BẢN CHUYÊN KHẢO TỔNG HỢP 2.0 & GỐC 1.0
    { id: "cu01", file: "cu01/index.html", group: "v1", n: "1.0", title: "Bản 1.0 · 7 kênh mẫu, logic tổng hợp, chuyên khảo cũ", short: "Bản 1.0", stage: "ink", icon: "1.0", q: "Bản lưu nguyên trạng trang kênh trước khi thêm tầng Gốc rễ và trang Dạy và học thời AI" }
  ]
};
