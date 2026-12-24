/* =========================================================
   MANIFEST — menu https://kenh.fedu.vn, chia 5 khối (24/12/2026)
   Khách → Chuyện → Video → Kênh → Tập. Mỗi trang chỉ thuộc đúng một khối.
   Trang rút khỏi menu vẫn khai ở cuối (hiddenFromMenu) để địa chỉ cũ không gãy.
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
  sub: "Khách → Chuyện → Video → Kênh → Tập",
  groups: [
    { id: "home",   title: "Bắt đầu từ đây" },
    { id: "khach",  title: "1 · Khách: vì sao người ta xem rồi mới mua?" },
    { id: "chuyen", title: "2 · Chuyện: kể gì để người ta tin?" },
    { id: "video",  title: "3 · Video: kể bằng cách nào?" },
    { id: "kenh",   title: "4 · Kênh: đăng gì thì có khách?" },
    { id: "tap",    title: "5 · Tập: mỗi ngày làm gì?" },
    { id: "v1",     title: "Bản cũ" }
  ],
  pages: [
    // Trang chủ
    { id: "index", file: "index.html", group: "home", n: "00", title: "Năm câu hỏi để làm một kênh", short: "Tổng quan", stage: "ink", icon: "00", v2: true, q: "TỔNG QUAN • KHÁCH → CHUYỆN → VIDEO → KÊNH → TẬP" },

    // 1. KHÁCH: vì sao người ta xem rồi mới mua?
    { id: "tu-duy", file: "01-tu-duy.html", group: "khach", n: "1", title: "Khách xem bao lâu thì mua", short: "Khách", stage: "tuduy", icon: "1", v2: true, q: "KHỐI 1 · KHÁCH • VÌ SAO NGƯỜI TA XEM RỒI MỚI MUA?" },
    { id: "goc-re", file: "00-goc-re.html", group: "khach", parent: "tu-duy", sub: true, n: "1.1", title: "Vì sao phải là bạn lên hình", short: "Lên hình", stage: "tuduy", icon: "1.1", v2: true, q: "KHỐI 1 · KHÁCH • VÌ SAO KHÁCH CẦN THẤY ĐÚNG MẶT BẠN?" },

    // 2. CHUYỆN: kể gì để người ta tin?
    { id: "lat-cat-that", file: "dinh-dang/lat-cat-that.html", group: "chuyen", n: "2", title: "Lát cắt thật: nền của mọi video", short: "Chuyện", stage: "niemtin", icon: "2", v2: true, q: "KHỐI 2 · CHUYỆN • KỂ GÌ ĐỂ NGƯỜI LẠ TIN?" },
    { id: "niem-tin", file: "04-niem-tin.html", group: "chuyen", parent: "lat-cat-that", sub: true, n: "2.1", title: "Đào chuyện: từ lời xã giao tới nỗi sợ thật", short: "Đào chuyện", stage: "niemtin", icon: "2.1", v2: true, q: "KHỐI 2 · CHUYỆN • ĐÀO SÂU TỚI ĐÂU THÌ DỪNG?" },
    { id: "bat-dau", file: "02-bat-dau.html", group: "chuyen", parent: "lat-cat-that", sub: true, n: "2.2", title: "Chọn chuyện: chi tiết đắt giá và ba thứ khách sợ mất", short: "Chọn chuyện", stage: "niemtin", icon: "2.2", v2: true, q: "KHỐI 2 · CHUYỆN • CHUYỆN NÀO ĐÁNG KỂ TRƯỚC?" },
    { id: "ca-nghe", file: "10-ca-nghe.html", group: "chuyen", parent: "lat-cat-that", sub: true, n: "2.3", title: "Ca nghề thật: 12 nghề, 12 câu mở", short: "Ca nghề", stage: "niemtin", icon: "2.3", v2: true, q: "KHỐI 2 · CHUYỆN • NGHỀ CỦA BẠN THÌ KỂ CHUYỆN GÌ?" },

    // 3. VIDEO: kể thành một video bằng cách nào?
    { id: "dinh-dang-2", file: "05-dinh-dang-2.0.html", group: "video", n: "3", title: "Bốn cách nói và ba giây đầu", short: "Video", stage: "dinhdang", icon: "3", v2: true, q: "KHỐI 3 · VIDEO • KỂ CHUYỆN ĐÓ THÀNH VIDEO BẰNG CÁCH NÀO?" },
    { id: "voice-over-2", file: "dinh-dang/voiceover3.0.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.1", title: "Không lên mặt: quay đôi tay, thu giọng sau", short: "Không lên mặt", stage: "dinhdang", icon: "3.1", v2: true, q: "KHỐI 3 · CÁCH NÓI • CHƯA MUỐN LỘ MẶT THÌ LÀM THẾ NÀO?" },
    { id: "khong-kich-ban", file: "dinh-dang/khongkichban.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.2", title: "Nói tự do, không cầm kịch bản", short: "Nói tự do", stage: "dinhdang", icon: "3.2", v2: true, q: "KHỐI 3 · CÁCH NÓI • KHÔNG CẦM GIẤY THÌ NÓI GÌ TRƯỚC, GÌ SAU?" },
    { id: "walk-and-talk-2", file: "dinh-dang/walkntalk2.0.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.3", title: "Vừa đi vừa nói (Walk & Talk)", short: "Đi nói", stage: "dinhdang", icon: "3.3", v2: true, q: "KHỐI 3 · CÁCH NÓI • VỪA ĐI VỪA NÓI, ĐẶT MÁY Ở ĐÂU?" },
    { id: "talking-head-2", file: "dinh-dang/talkinghead2.0.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.4", title: "Ngồi nói kỹ (Talking Head)", short: "Ngồi nói", stage: "dinhdang", icon: "3.4", v2: true, q: "KHỐI 3 · CÁCH NÓI • CHUYỆN NÀO ĐÁNG NGỒI XUỐNG NÓI KỸ?" },
    { id: "logic-quay", file: "dinh-dang/logicquay.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.5", title: "Quay cảnh trám: 5 bậc", short: "Quay cảnh trám", stage: "dinhdang", icon: "3.5", v2: true, q: "KHỐI 3 · CÁCH QUAY • QUAY GÌ ĐỂ TẮT TIẾNG VẪN HIỂU?" },
    { id: "chuyen-canh-2", file: "dinh-dang/chuyencanh2.0.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.6", title: "Chuyển cảnh: từ cơ bản tới cấp 3", short: "Chuyển cảnh", stage: "dinhdang", icon: "3.6", v2: true, q: "KHỐI 3 · CÁCH QUAY • NỐI HAI CẢNH THẾ NÀO CHO MƯỢT?" },
    { id: "megaprompt-2", file: "dinh-dang/megaprompt2.0.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.7", title: "Bộ câu lệnh AI xếp ý thành kịch bản", short: "Câu lệnh AI", stage: "dinhdang", icon: "3.7", v2: true, q: "KHỐI 3 · CÔNG CỤ • CÓ CHUYỆN RỒI, NHỜ AI XẾP Ý RA SAO?" },

    // 4. KÊNH: đăng những video nào thì có khách?
    { id: "logic-kenh", file: "03-logic-kenh.html", group: "kenh", n: "4", title: "Ba định dạng: thu hút, tạo niềm tin, chốt lịch", short: "Kênh", stage: "logic", icon: "4", v2: true, q: "KHỐI 4 · KÊNH • ĐĂNG NHỮNG VIDEO NÀO THÌ CÓ KHÁCH?" },
    { id: "aida", file: "dinh-dang/aida.html", group: "kenh", parent: "logic-kenh", sub: true, n: "4.1", title: "Video ghim: nói rõ mình bán gì, dưới 1 phút (AIDA)", short: "Video ghim", stage: "logic", icon: "4.1", v2: true, q: "KHỐI 4 · KÊNH • KHÁCH VÀO TRANG THÌ THẤY GÌ ĐẦU TIÊN?" },

    // 5. TẬP: mỗi ngày làm gì?
    { id: "thuc-hanh", file: "07-thuc-hanh.html", group: "tap", n: "5", title: "Bốn tuần đầu: hình trước, nói sau", short: "Tập", stage: "thuchanh", icon: "5", v2: true, q: "KHỐI 5 · TẬP • MỖI NGÀY LÀM GÌ?" },
    { id: "dau-vao-ai", file: "dau-vao-ai.html", group: "tap", parent: "thuc-hanh", sub: true, n: "5.1", title: "Bài tập quay theo nghề, để máy dựng", short: "Bài tập", stage: "thuchanh", icon: "5.1", v2: true, q: "KHỐI 5 · TẬP • BÀI TẬP QUAY THEO NGHỀ" },

    // Rút khỏi menu, giữ địa chỉ để link cũ không gãy
    { id: "storytelling-2", file: "dinh-dang/storytelling2.0.html", group: "chuyen", parent: "lat-cat-that", sub: true, n: "2.4", title: "Bài tập ghép cảnh trám với lát cắt", short: "Bài tập ghép", stage: "niemtin", icon: "2.4", v2: true, q: "KHỐI 2 · CHUYỆN • BÀI TẬP GHÉP CẢNH TRÁM VỚI LÁT CẮT", hiddenFromMenu: true, activeMenuId: "lat-cat-that" },
    { id: "bo-cuc-quay-2", file: "dinh-dang/bocucquay.html", group: "video", parent: "dinh-dang-2", sub: true, n: "3.5c", title: "Khung hình sạch (bản cũ)", short: "Bản cũ", stage: "dinhdang", icon: "3.5c", v2: true, q: "BẢN CŨ • ĐÃ GỘP VÀO TRANG QUAY CẢNH TRÁM", hiddenFromMenu: true, activeMenuId: "logic-quay" },
    { id: "vo-boc-31", file: "dinh-dang/vo-boc-31.html", group: "chuyen", parent: "lat-cat-that", sub: true, n: "cũ", title: "31 tình huống mẫu (bản cũ)", short: "Bản cũ", stage: "niemtin", icon: "cũ", v2: true, q: "BẢN CŨ • ĐÃ THAY BẰNG LÁT CẮT THẬT", hiddenFromMenu: true, activeMenuId: "lat-cat-that" },
    { id: "day-thoi-ai", file: "08-day-thoi-ai.html", group: "tap", parent: "thuc-hanh", sub: true, n: "5.2", title: "Máy dựng, mình chọn", short: "Máy dựng", stage: "thuchanh", icon: "5.2", v2: true, q: "KHỐI 5 · TẬP • MÁY DỰNG RỒI THÌ MÌNH LÀM GÌ?", hiddenFromMenu: true, activeMenuId: "thuc-hanh" },

    // Bản 1.0
    { id: "cu01", file: "cu01/index.html", group: "v1", n: "1.0", title: "Bản 1.0 · 7 kênh mẫu, chuyên khảo cũ", short: "Bản 1.0", stage: "ink", icon: "1.0", q: "BẢN LƯU NGUYÊN TRẠNG TRANG KÊNH CŨ" }
  ]
};
