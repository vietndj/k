// Bộ dựng Auto Layout chuẩn cho Danh mục D1 (S01..S06) & Danh mục D2 (S07..S11)

function build_S01(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S01", cat: "D1", slideName: "S01 · Bìa chính số neo tràn trái", noPadAll: true });
  root.layoutMode = "HORIZONTAL"; root.itemSpacing = 0;
  const left = alFrame(root, { name: "Left Anchor", dir: "VERTICAL", bg: C.surface, mainAlign: "SPACE_BETWEEN", p: 64, w: 740, wMode: "FIXED", hMode: "FILL", clips: true });
  alPill(left, "D1 · S01 · BÌA SỐ NEO", C.surfaceWarm, C.accent, C.accent);
  alText(left, { name: "#hero_num", text: "08", font: F_HERO_NM, size: 330, color: C.accent, lh: 94, wMode: "HUG" });
  alText(left, { text: "8 Danh mục × 45 Khung chuẩn hóa Auto Layout", font: F_MONO_MD, size: 18, color: C.muted, wMode: "FILL" });
  const right = alFrame(root, { name: "Right Title Stack", dir: "VERTICAL", mainAlign: "CENTER", p: 84, gap: 24, wMode: "FILL", hMode: "FILL" });
  alText(right, { name: "#heading_1", text: "Quay dựng rõ nghề, giữ niềm tin thật", font: F_DISP_IT, size: 66, color: C.ink, lh: 112, wMode: "FILL" });
  alText(right, { name: "#heading_2", text: "Bằng những khung hình tĩnh biết thở", font: F_SANS_BD, size: 52, color: C.ink, lh: 118, wMode: "FILL" });
  alDivider(right);
  alText(right, { name: "#subtitle", text: "Tài liệu thực hành dành cho chủ tiệm và chuyên gia muốn tự ghi lại công việc hằng ngày một cách điềm tĩnh, gọn gàng mà khách xem hiểu ngay.", font: F_SANS_RG, size: 24, color: C.muted, lh: 148, wMode: "FILL" });
  const foot = alFrame(right, { name: "#takeaway", dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, radius: 14, px: 22, py: 16, wMode: "FILL", hMode: "HUG" });
  alText(foot, { text: "Nguyễn Đức Việt · Học phần Thực hành Quay & Dựng K4", font: F_SANS_BD, size: 20, color: C.ink, wMode: "FILL" });
}

function build_S02(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S02", cat: "D1", slideName: "S02 · Bìa chính mảng tương phản", noPadAll: true });
  root.layoutMode = "HORIZONTAL"; root.itemSpacing = 0;
  const darkCol = alFrame(root, { name: "Dark Contrast Wing", dir: "VERTICAL", bg: "#14161D", mainAlign: "SPACE_BETWEEN", p: 72, w: 860, wMode: "FIXED", hMode: "FILL" });
  alPill(darkCol, "BUỔI THỰC HÀNH TẠI LỚP · S02", "#27272A", "#FBBF24", "#F59E0B");
  const mid = alFrame(darkCol, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "HUG" });
  alText(mid, { name: "#heading", text: "Cầm máy lên và quay trọn 9 cảnh ngay tại bàn", font: F_DISP_BD, size: 62, color: "#FFFFFF", lh: 114, wMode: "FILL" });
  alText(mid, { text: "Không cần phòng thu cầu kỳ · Chỉ dùng ánh sáng cửa sổ tự nhiên", font: F_SANS_RG, size: 23, color: "#A1A1AA", lh: 145, wMode: "FILL" });
  alText(darkCol, { text: "THỜI LƯỢNG: 90 PHÚT RÈN TAY NGHỀ", font: F_MONO_MD, size: 18, color: "#FBBF24", wMode: "HUG" });
  const lightCol = alFrame(root, { name: "Light Outcome Wing", dir: "VERTICAL", bg: C.surface, mainAlign: "CENTER", p: 76, gap: 22, wMode: "FILL", hMode: "FILL" });
  alText(lightCol, { text: "3 ĐẦU RA CẦM VỀ NGAY CUỐI BUỔI", font: F_MONO_MD, size: 19, color: C.accent, wMode: "HUG" });
  for (const [n, d] of [["01", "Chọn đúng 1 góc ngồi đón sáng xiên 45 độ tại nơi làm việc."], ["02", "Quay đủ 4 cỡ cảnh Toàn – Trung – Cận – Đặc tả không rung lắc."], ["03", "Ráp thành đoạn clip 35 giây tự nhiên đăng ngay lên kênh cá nhân."]]) {
    const c = alFrame(lightCol, { dir: "HORIZONTAL", bg: "#FFFFFF", stroke: C.border, radius: 16, p: 22, gap: 16, wMode: "FILL", hMode: "HUG" });
    alText(c, { text: n, font: F_MONO_MD, size: 24, color: C.accent, wMode: "HUG" });
    alText(c, { text: d, font: F_SANS_RG, size: 22, color: C.ink, lh: 142, wMode: "FILL" });
  }
}

function build_S03(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S03", cat: "D1", slideName: "S03 · Bản đồ lộ trình tổng 4 phần", crumb: "D1 › LỘ TRÌNH TOÀN BUỔI HỌC", ratioSpec: "4 CHẶNG LỘ TRÌNH", heading: "Bản đồ 4 phần đi từ tư duy gốc đến bài quay hoàn chỉnh" });
  const parts = [
    ["PHẦN I", "Tư duy gốc", "Hiểu vì sao khách xem thầm 90% trước khi nhắn hỏi mua.", true],
    ["PHẦN II", "Ánh sáng & Góc máy", "Đặt máy lệch 45 độ, khóa nét và giữ khung tĩnh 5 giây.", false],
    ["PHẦN III", "Nhịp dựng & Lời thoại", "Viết 7 câu nói tự nhiên như đang tư vấn trực tiếp tại bàn.", false],
    ["PHẦN IV", "Rà soát & Đăng bài", "Kiểm tra 4 mục biên lai trước khi bấm xuất video.", false]
  ];
  for (const [code, title, desc, active] of parts) {
    const col = alFrame(body, { name: code, dir: "VERTICAL", bg: active ? C.surfaceWarm : C.surface, stroke: active ? C.accent : C.border, strokeWeight: active ? 2.5 : 1.5, radius: 20, p: 28, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const top = alFrame(col, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
    alPill(top, active ? (code + " · ĐANG HỌC") : code, active ? C.accent : "#FFFFFF", active ? "#FFFFFF" : C.muted, C.border);
    alText(top, { text: title, font: F_DISP_BD, size: 36, color: C.ink, lh: 120, wMode: "FILL" });
    alDivider(top);
    alText(top, { text: desc, font: F_SANS_RG, size: 22, color: C.ink, lh: 145, wMode: "FILL" });
    alText(col, { text: active ? "★ Trọng tâm mở đầu" : "Chặng tiếp theo →", font: F_MONO_MD, size: 17, color: active ? C.accent : C.muted, wMode: "HUG" });
  }
}

function build_S04(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S04", cat: "D1", dark: true, slideName: "S04 · Bìa Phần Cấp 1 nền tối điện ảnh", noPadAll: true });
  root.paddingLeft = 104; root.paddingRight = 104; root.paddingTop = 64; root.paddingBottom = 56; root.primaryAxisAlignItems = "SPACE_BETWEEN";
  const top = alFrame(root, { dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "HUG" });
  alPill(top, "DANH MỤC CẤP 1 · CHUYỂN PHẦN LỚN", "#27272A", "#FBBF24", "#F59E0B");
  alPill(top, "S04", "#1E2129", "#F8FAFC", "#323642");
  const center = alFrame(root, { dir: "HORIZONTAL", crossAlign: "CENTER", gap: 56, wMode: "FILL", hMode: "HUG" });
  alText(center, { name: "#part_num", text: "II", font: F_HERO_NM, size: 280, color: "#F59E0B", lh: 90, wMode: "HUG" });
  const tStack = alFrame(center, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  alText(tStack, { text: "PHẦN THỨ HAI", font: F_MONO_MD, size: 20, color: "#FBBF24", wMode: "HUG" });
  alText(tStack, { name: "#heading", text: "Làm chủ ánh sáng cửa sổ và bốn cỡ cảnh cơ bản", font: F_DISP_BD, size: 76, color: "#FFFFFF", lh: 112, wMode: "FILL" });
  const tracker = alFrame(root, { name: "Part Tracker", dir: "HORIZONTAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  for (const [lbl, on] of [["PHẦN I · TƯ DUY", false], ["PHẦN II · KHUNG HÌNH", true], ["PHẦN III · LỜI THOẠI", false], ["PHẦN IV · ĐÓNG GÓI", false]]) {
    const b = alFrame(tracker, { dir: "HORIZONTAL", bg: on ? "#F59E0B" : "#1E2129", radius: 12, px: 20, py: 14, wMode: "FILL", hMode: "HUG", mainAlign: "CENTER" });
    alText(b, { text: lbl, font: F_MONO_MD, size: 17, color: on ? "#13151A" : "#A1A1AA", wMode: "HUG" });
  }
}

function build_S05(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S05", cat: "D1", slideName: "S05 · Bìa Chương Cấp 2 khối màu 1/3", noPadAll: true });
  root.layoutMode = "HORIZONTAL"; root.itemSpacing = 0;
  const left = alFrame(root, { name: "Accent 1/3 Block", dir: "VERTICAL", bg: "#B45309", mainAlign: "SPACE_BETWEEN", p: 64, w: 620, wMode: "FIXED", hMode: "FILL" });
  alPill(left, "CẤP 2 · CHƯƠNG CON · S05", "#92400E", "#FFFFFF");
  alText(left, { name: "#chap_num", text: "2.3", font: F_HERO_NM, size: 172, color: "#FFFFFF", lh: 95, wMode: "HUG" });
  alText(left, { text: "Thuộc Phần II · Khung hình & Ánh sáng", font: F_MONO_MD, size: 18, color: "#FEF3C7", wMode: "FILL" });
  const right = alFrame(root, { dir: "VERTICAL", mainAlign: "CENTER", p: 84, gap: 22, wMode: "FILL", hMode: "FILL" });
  alText(right, { name: "#heading", text: "Cách đặt máy quay lệch 45 độ để khuôn mặt có chiều sâu tự nhiên", font: F_DISP_BD, size: 58, color: C.ink, lh: 115, wMode: "FILL" });
  alDivider(right);
  alText(right, { text: "Trong chương này anh chị thực hành 3 thao tác nhỏ: tìm hướng nắng cửa sổ, tắt đèn trần gây lóa và khóa sáng cố định trên màn hình điện thoại.", font: F_SANS_RG, size: 24, color: C.muted, lh: 148, wMode: "FILL" });
}

function build_S06(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S06", cat: "D1", slideName: "S06 · Dải Mục Cấp 3 kèm Khẩu quyết Tracker" });
  // Thêm dải Tracker Khẩu quyết ngay dưới Header
  const bar = alFrame(root, { name: "Mnemonic Tracker Bar", dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, radius: 14, px: 20, py: 12, gap: 12, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "HUG" });
  root.insertChild(1, bar);
  for (const w of ["01 · ĐƯỜNG", "02 · ĐỘNG ★", "03 · SÁNG", "04 · GIỜ", "05 · TĨNH", "06 · VÀO"]) {
    const on = w.includes("★");
    alPill(bar, w, on ? "#16181C" : "#FFFFFF", on ? "#FBBF24" : C.muted, C.border);
  }
  const header = root.children[0];
  header.findOne(n => n.name === "#heading").characters = "Quy tắc số 02 (ĐỘNG): Khóa yên chân máy, để cử động tự diễn ra trong khung";
  const body = root.findOne(n => n.name.startsWith("#body"));
  for (const [t, d] of [["Vì sao không lia máy theo tay?", "Khi máy đứng yên mà bàn tay rót trà chuyển động, mắt người xem có điểm tựa vững nên cảm thấy sang và thật."], ["Áp dụng ngay tại bàn làm việc", "Đặt điện thoại lên chân máy cao ngang ngực, bấm quay trước 2 giây rồi mới bắt đầu thao tác bình thường."]]) {
    const card = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 32, gap: 14, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(card, { text: t, font: F_SANS_BD, size: 30, color: C.ink, lh: 125, wMode: "FILL" });
    alDivider(card);
    alText(card, { text: d, font: F_SANS_RG, size: 24, color: C.muted, lh: 148, wMode: "FILL" });
  }
}

function build_S07(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S07", cat: "D2", slideName: "S07 · Tuyên ngôn song tấu căn giữa", crumb: "D2 › NHỊP THỞ & TUYÊN BỐ ÍT CHỮ", ratioSpec: "≤ 25 TỪ · 65% KHOẢNG THỞ", heading: "Điểm lắng giữa buổi giảng", bodyDir: "VERTICAL" });
  body.primaryAxisAlignItems = "CENTER"; body.counterAxisAlignItems = "CENTER";
  const box = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 24, px: 80, py: 72, gap: 22, mainAlign: "CENTER", crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(box, "NHẬN ĐỊNH CỐT LÕI", C.surfaceWarm, C.accent, C.accent);
  alText(box, { name: "#duet_1", text: "Khách hàng giá cao không mua vì lời quảng cáo hay,", font: F_DISP_IT, size: 58, color: C.muted, lh: 118, align: "CENTER", wMode: "FILL" });
  alText(box, { name: "#duet_2", text: "Họ chốt mua vì nhìn thấy sự cẩn trọng lúc anh chị làm nghề.", font: F_SANS_BD, size: 52, color: C.ink, lh: 120, align: "CENTER", wMode: "FILL" });
}

function build_S08(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S08", cat: "D2", slideName: "S08 · Lật bản chất Không phải A -> Mà là B", crumb: "D2 › LẬT NGỘ NHẬN HAI TẦNG", heading: "Hiểu đúng mục đích của một video chuyên môn trên mạng", bodyDir: "VERTICAL", bodyGap: 20 });
  const boxA = alFrame(body, { dir: "HORIZONTAL", bg: C.badBg, stroke: C.badBd, radius: 20, px: 36, py: 28, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(boxA, "× KHÔNG PHẢI LÀ", "#FEE2E2", C.bad, C.badBd);
  alText(boxA, { text: "Cố gắng diễn hài hoặc bắt chước xu hướng ồn ào để gom hàng trăm nghìn lượt xem tò mò nhưng không ai hỏi dịch vụ.", font: F_SANS_RG, size: 26, color: C.ink, lh: 142, wMode: "FILL" });
  const boxB = alFrame(body, { dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, strokeWeight: 2.5, radius: 20, px: 36, py: 32, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(boxB, "✓ MÀ THỰC CHẤT LÀ", C.accent, "#FFFFFF");
  alText(boxB, { text: "Giải thích rõ ràng đúng câu hỏi người mua đang phân vân để 9 người xem thầm bấm lưu bài và gửi riêng vào Zalo gia đình.", font: F_SANS_BD, size: 28, color: C.ink, lh: 140, wMode: "FILL" });
}

function build_S09(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S09", cat: "D2", slideName: "S09 · Một con số neo khổng lồ", crumb: "D2 › MỘT CON SỐ NEO DUY NHẤT", heading: "Thời lượng vàng cho mỗi cảnh quay tĩnh trước khi chuyển góc" });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, radius: 24, p: 44, mainAlign: "CENTER", crossAlign: "CENTER", w: 680, wMode: "FIXED", hMode: "FILL" });
  alText(left, { name: "#big_stat", text: "5s", font: F_HERO_NM, size: 230, color: C.accent, lh: 95, wMode: "HUG" });
  alText(left, { text: "NĂM GIÂY GIỮ YÊN KHUNG HÌNH", font: F_MONO_MD, size: 19, color: C.ink, wMode: "HUG" });
  const right = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 24, p: 48, gap: 20, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(right, { text: "Ngắn hơn 3 giây mắt chưa kịp nhìn rõ; dài quá 8 giây nhịp bài bị chùng.", font: F_DISP_BD, size: 40, color: C.ink, lh: 122, wMode: "FILL" });
  alDivider(right);
  alText(right, { text: "Khi bấm máy cảnh phụ họa, anh chị cứ đếm nhẩm từ 1 đến 5 trong đầu rồi mới dừng. Khi đưa vào phần mềm dựng sẽ có sẵn đoạn hình êm và sạch nhất.", font: F_SANS_RG, size: 24, color: C.muted, lh: 148, wMode: "FILL" });
}

function build_S10(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S10", cat: "D2", slideName: "S10 · Câu hỏi mở thảo luận hội trường", crumb: "D2 › TƯƠNG TÁC HỘI TRƯỜNG", heading: "Tạm dừng 60 giây để nhìn lại thói quen xem video của chính mình", bodyDir: "VERTICAL" });
  const mainQ = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 24, p: 48, gap: 18, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(mainQ, "? CÂU HỎI MỞ THẢO LUẬN", "#27272A", "#FBBF24", "#F59E0B");
  alText(mainQ, { name: "#question", text: "Video gần nhất anh chị bấm Lưu lại trên điện thoại có điểm gì khiến anh chị tin người nói ngay lập tức?", font: F_DISP_IT, size: 50, color: "#FFFFFF", lh: 122, wMode: "FILL" });
  const hints = alFrame(body, { dir: "HORIZONTAL", gap: 20, wMode: "FILL", hMode: "HUG" });
  for (const h of ["Gợi ý 1: Nhờ thấy tay nghề thật không cắt ghép phô trương?", "Gợi ý 2: Nhờ họ nói thẳng cả ưu điểm lẫn giới hạn của giải pháp?"]) {
    const c = alFrame(hints, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 14, px: 24, py: 18, wMode: "FILL", hMode: "HUG" });
    alText(c, { text: h, font: F_SANS_RG, size: 21, color: C.ink, wMode: "FILL" });
  }
}

function build_S11(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S11", cat: "D2", slideName: "S11 · Khoảng lặng 4 câu thơ lục bát", crumb: "D2 › KHOẢNG LẶNG ĐÚC KẾT LỤC BÁT", heading: "Nhịp nghỉ cuối chương — Giữ khung hình vừa đủ", bodyDir: "VERTICAL" });
  const card = alFrame(body, { dir: "VERTICAL", bg: "#FBF8F1", stroke: C.accent, radius: 24, p: 56, gap: 16, mainAlign: "CENTER", crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(card, "✦ ĐÚC KẾT NGHỀ", C.surfaceWarm, C.accent, C.accent);
  const lines = [
    "Món ngon ăn quá cũng đầy,",
    "Giảng dư khách rối xin thầy xem sau.",
    "Một khung giữ tĩnh năm câu,",
    "Rõ tay rõ việc nhớ lâu hơn lời."
  ];
  for (const ln of lines) {
    alText(card, { text: ln, font: F_DISP_IT, size: 42, color: C.ink, lh: 132, align: "CENTER", wMode: "FILL" });
  }
}
