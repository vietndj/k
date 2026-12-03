// Bộ dựng Editorial Master 3.1 — Danh mục D1 (S01..S06): Đầy đặn nội dung thực tế, tỷ lệ vàng, 0% hộp rỗng

function build_S01(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S01", cat: "D1", slideName: "S01 · Bìa chính số neo tràn trái", noPadAll: true });
  root.layoutMode = "HORIZONTAL"; root.itemSpacing = 0;

  const left = alFrame(root, { name: "Left Anchor Wing", dir: "VERTICAL", bg: "#F4EFE4", mainAlign: "SPACE_BETWEEN", p: 64, w: 720, wMode: "FIXED", hMode: "FILL", clips: true });
  alPill(left, "CHƯƠNG TRÌNH THỰC HÀNH · S01", C.surfaceWarm, C.accent, C.accent);
  const numWrap = alFrame(left, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
  alText(numWrap, { name: "#hero_num", text: "08", font: F_HERO_NM, size: 300, color: C.accent, lh: 92, wMode: "HUG" });
  alText(numWrap, { text: "NGUYÊN TẮC CỐT LÕI TẠI BÀN LÀM VIỆC", font: F_MONO_MD, size: 19, color: C.ink, wMode: "FILL" });
  const metaFoot = alFrame(left, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 16, p: 22, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(metaFoot, { text: "ĐỐI TƯỢNG ÁP DỤNG", font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
  alText(metaFoot, { text: "Chủ tiệm, chuyên gia tư vấn & người làm nghề muốn khách tin tay nghề qua video thật.", font: F_SANS_RG, size: 19, color: C.muted, lh: 140, wMode: "FILL" });

  const right = alFrame(root, { name: "Right Cover Stack", dir: "VERTICAL", mainAlign: "SPACE_BETWEEN", p: 76, wMode: "FILL", hMode: "FILL" });
  const rTop = alFrame(right, { dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "HUG" });
  alText(rTop, { text: "HỌC PHẦN QUAY & DỰNG TỰ NHIÊN", font: F_MONO_MD, size: 18, color: C.muted, wMode: "HUG" });
  alPill(rTop, "THỜI LƯỢNG 120 PHÚT", C.surface, C.ink, C.border);

  const rMid = alFrame(right, { dir: "VERTICAL", gap: 22, wMode: "FILL", hMode: "HUG" });
  alText(rMid, { name: "#heading_1", text: "Quay dựng rõ nghề, giữ niềm tin thật", font: F_DISP_IT, size: 68, color: C.ink, lh: 112, wMode: "FILL" });
  alText(rMid, { name: "#heading_2", text: "Bằng những khung hình tĩnh biết thở", font: F_SANS_BD, size: 52, color: C.ink, lh: 116, wMode: "FILL" });
  alDivider(rMid);
  alText(rMid, { name: "#subtitle", text: "Hướng dẫn từng bước cách tận dụng ánh sáng cửa sổ, khóa yên chân máy 5 giây và nói trọn 7 câu tư vấn tự nhiên để người xem thầm chủ động nhắn lịch.", font: F_SANS_RG, size: 23, color: C.muted, lh: 148, wMode: "FILL" });
  const kpiRow = alFrame(rMid, { dir: "HORIZONTAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  for (const [n, l] of [["01 Điện thoại", "Không cần đèn phòng cồng kềnh"], ["15 Phút / Bài", "Quay ngay trong ca làm việc"], ["4 Cỡ cảnh", "Đủ mạch Toàn – Trung – Cận – Đặc tả"]]) {
    const k = alFrame(kpiRow, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 14, p: 18, gap: 4, wMode: "FILL", hMode: "HUG" });
    alText(k, { text: n, font: F_SANS_BD, size: 22, color: C.accent, wMode: "FILL" });
    alText(k, { text: l, font: F_SANS_RG, size: 18, color: C.muted, wMode: "FILL" });
  }

  const rFoot = alFrame(right, { dir: "HORIZONTAL", bg: "#16181C", radius: 16, px: 26, py: 18, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(rFoot, { text: "Diễn giả: Nguyễn Đức Việt · Bộ khung chuẩn Master 3.0", font: F_SANS_BD, size: 20, color: "#FFFFFF", wMode: "HUG" });
  alPill(rFoot, "BẮT ĐẦU HỌC PHẦN →", "#F59E0B", "#16181C");
}

function build_S02(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S02", cat: "D1", slideName: "S02 · Bìa chính mảng tương phản", noPadAll: true });
  root.layoutMode = "HORIZONTAL"; root.itemSpacing = 0;

  const darkCol = alFrame(root, { name: "Dark Contrast Wing", dir: "VERTICAL", bg: "#14161D", mainAlign: "SPACE_BETWEEN", p: 72, w: 880, wMode: "FIXED", hMode: "FILL" });
  alPill(darkCol, "BUỔI RÈN NGHỀ TẠI CHỖ · S02", "#27272A", "#FBBF24", "#F59E0B");
  const mid = alFrame(darkCol, { dir: "VERTICAL", gap: 22, wMode: "FILL", hMode: "HUG" });
  alText(mid, { name: "#heading", text: "Cầm máy lên và quay trọn 9 cảnh ngay tại bàn làm việc", font: F_DISP_BD, size: 62, color: "#FFFFFF", lh: 114, wMode: "FILL" });
  alText(mid, { text: "Thay vì ngồi ghi chép lý thuyết suông, mỗi học viên tự hoàn thiện ngay một video giới thiệu dịch vụ thực tế trong 90 phút.", font: F_SANS_RG, size: 23, color: "#D4D4D8", lh: 148, wMode: "FILL" });
  const dBox = alFrame(darkCol, { dir: "HORIZONTAL", bg: "#1E2129", stroke: "#323642", radius: 16, px: 24, py: 18, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "HUG" });
  alText(dBox, { text: "CHUẨN ĐẦU RA: 01 CLIP 45 GIÂY HOÀN CHỈNH", font: F_MONO_MD, size: 18, color: "#FBBF24", wMode: "HUG" });

  const lightCol = alFrame(root, { name: "Light Outcome Wing", dir: "VERTICAL", bg: C.surface, mainAlign: "SPACE_BETWEEN", p: 72, wMode: "FILL", hMode: "FILL" });
  alText(lightCol, { text: "BA CHẶNG THỰC HÀNH TRONG BUỔI HÔM NAY", font: F_MONO_MD, size: 19, color: C.accent, wMode: "HUG" });
  const stack = alFrame(lightCol, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "HUG" });
  for (const [n, t, d] of [
    ["CHẶNG 01 · 20 PHÚT", "Dọn khung hình & Khóa sáng cửa sổ 45°", "Cất gọn vật thừa trên bàn, chọn ống kính 1x/2x và khóa cố định điểm lấy nét AE/AF."],
    ["CHẶNG 02 · 35 PHÚT", "Quay đủ 4 cỡ cảnh Toàn – Trung – Cận – Đặc tả", "Giữ yên mỗi góc máy 5 giây để ghi lại thao tác đôi tay tự nhiên, không rung lắc."],
    ["CHẶNG 03 · 35 PHÚT", "Ráp 7 câu thoại & Xuất bản video đầu tiên", "Cắt gọn khoảng nghỉ thừa, đặt tiêu đề rõ ràng và kiểm tra trên màn hình điện thoại."]
  ]) {
    const c = alFrame(stack, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 18, p: 24, gap: 8, wMode: "FILL", hMode: "HUG" });
    alText(c, { text: n, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(c, { text: t, font: F_SANS_BD, size: 25, color: C.ink, lh: 125, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
  }
  alText(lightCol, { text: "Chuẩn bị sẵn: Điện thoại pin ≥ 50%, khăn mềm lau camera & 1 sản phẩm mẫu trên bàn.", font: F_SANS_BD, size: 19, color: C.ink, wMode: "FILL" });
}

function build_S03(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S03", cat: "D1", slideName: "S03 · Bản đồ lộ trình tổng 4 phần",
    crumb: "D1 › BẢN ĐỒ LỘ TRÌNH TOÀN KHÓA", ratioSpec: "4 PHẦN · 12 BÀI HỌC",
    heading: "Bản đồ 4 phần đi từ tư duy người xem đến bài quay hoàn chỉnh",
    subtitle: "Mỗi phần giải quyết trọn vẹn một khâu để anh chị không bị rối giữa thiết bị, kịch bản và cách dựng."
  });
  body.itemSpacing = 22;
  const parts = [
    ["I", "PHẦN 01 · ĐANG HỌC", "Tư duy khán giả xem thầm", ["Cơ cấu 90–9–1 người mua giá cao", "Vì sao rõ nghề thắng diễn xuất ồn ào", "3 tầng tâm lý trước khi khách nhắn tin"], "Đầu ra: Chọn đúng 10 chủ đề sát nghề", true],
    ["II", "PHẦN 02 · TIẾP THEO", "Ánh sáng & Bốn cỡ cảnh", ["Đặt ghế lệch 45° đón nắng cửa sổ", "Phân biệt ống kính 1x và 2x cận tay", "Quy tắc giữ khung tĩnh đủ 5 giây"], "Đầu ra: Thiết lập xong góc quay cố định", false],
    ["III", "PHẦN 03 · KỊCH BẢN", "Lời thoại 7 câu tự nhiên", ["Mở bài bằng câu hỏi thật của khách", "Dán 3 từ khóa nhắc ý cạnh camera", "Giữ nhịp nói điềm tĩnh như ngồi tư vấn"], "Đầu ra: Thu xong 3 bài nói không vấp", false],
    ["IV", "PHẦN 04 · ĐÓNG GÓI", "Hậu kỳ gọn & Đọc số liệu", ["Cắt khoảng nghỉ thừa trong 10 phút", "Rà soát 4 mục trên sổ biên lai xuất bài", "Theo dõi chỉ số Lưu bài & chuyển Zalo"], "Đầu ra: Lịch đăng nhẹ nhàng 3 bài/tuần", false]
  ];
  for (const [rom, badge, title, bullets, outTxt, active] of parts) {
    const col = alFrame(body, { name: badge, dir: "VERTICAL", bg: active ? C.surfaceWarm : C.surface, stroke: active ? C.accent : C.border, strokeWeight: active ? 2.5 : 1.5, radius: 20, p: 22, gap: 14, wMode: "FILL", hMode: "FILL" });
    const top = alFrame(col, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
    const bRow = alFrame(top, { dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
    alPill(bRow, badge, active ? C.accent : "#FFFFFF", active ? "#FFFFFF" : C.muted, C.border);
    alText(bRow, { text: rom, font: F_HERO_NM, size: 38, color: active ? C.accent : "#C7C0B3", lh: 100, wMode: "HUG" });
    alText(top, { text: title, font: F_DISP_BD, size: 29, color: C.ink, lh: 118, wMode: "FILL" });
    const bList = alFrame(col, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "FILL" });
    for (let bi = 0; bi < bullets.length; bi++) {
      const bCard = alFrame(bList, { dir: "HORIZONTAL", bg: "#FFFFFF", stroke: C.border, radius: 12, px: 14, py: 10, gap: 10, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
      alText(bCard, { text: "0" + (bi + 1), font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
      alText(bCard, { text: bullets[bi], font: F_SANS_RG, size: 18.5, color: C.ink, lh: 134, wMode: "FILL" });
    }
    const footBox = alFrame(col, { dir: "VERTICAL", bg: active ? "#16181C" : "#F4EFE4", radius: 12, px: 16, py: 12, wMode: "FILL", hMode: "HUG" });
    alText(footBox, { text: outTxt, font: F_SANS_BD, size: 18, color: active ? "#FBBF24" : C.ink, lh: 132, wMode: "FILL" });
  }
  const takeaway = alTakeawayStrip(root, "LƯU Ý LỘ TRÌNH", "Hoàn thành chắc chắn từng Phần theo thứ tự I → IV; không mua thêm thiết bị mới trước khi nắm vững Phần II.");
  root.insertChild(2, takeaway);
}


function build_S04(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S04", cat: "D1", dark: true, slideName: "S04 · Bìa Phần Cấp 1 nền tối điện ảnh", noPadAll: true });
  root.paddingLeft = 104; root.paddingRight = 104; root.paddingTop = 60; root.paddingBottom = 54; root.primaryAxisAlignItems = "SPACE_BETWEEN";
  const top = alFrame(root, { dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alPill(top, "DANH MỤC CẤP 1 · CHUYỂN PHẦN LỚN", "#27272A", "#FBBF24", "#F59E0B");
  alPill(top, "S04 · 3 CHƯƠNG CON", "#1E2129", "#F8FAFC", "#323642");

  const center = alFrame(root, { dir: "HORIZONTAL", crossAlign: "CENTER", gap: 60, wMode: "FILL", hMode: "HUG" });
  alText(center, { name: "#part_num", text: "II", font: F_HERO_NM, size: 270, color: "#F59E0B", lh: 90, wMode: "HUG" });
  const tStack = alFrame(center, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "HUG" });
  alText(tStack, { text: "PHẦN THỨ HAI · LÀM CHỦ HÌNH ẢNH", font: F_MONO_MD, size: 20, color: "#FBBF24", wMode: "HUG" });
  alText(tStack, { name: "#heading", text: "Ánh sáng cửa sổ 45 độ và bốn cỡ cảnh cơ bản", font: F_DISP_BD, size: 74, color: "#FFFFFF", lh: 112, wMode: "FILL" });
  alText(tStack, { text: "Thiết lập một góc quay sạch, ấm và có chiều sâu ngay tại nơi làm việc mà không cần sắm hệ thống đèn phức tạp.", font: F_SANS_RG, size: 24, color: "#A1A1AA", lh: 145, wMode: "FILL" });

  const tracker = alFrame(root, { name: "Part Tracker", dir: "HORIZONTAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  for (const [lbl, on] of [["PHẦN I · TƯ DUY ✓", false], ["PHẦN II · KHUNG HÌNH ★", true], ["PHẦN III · LỜI THOẠI", false], ["PHẦN IV · ĐÓNG GÓI", false]]) {
    const b = alFrame(tracker, { dir: "HORIZONTAL", bg: on ? "#F59E0B" : "#1E2129", stroke: on ? "#F59E0B" : "#323642", radius: 12, px: 20, py: 15, wMode: "FILL", hMode: "HUG", mainAlign: "CENTER" });
    alText(b, { text: lbl, font: F_MONO_MD, size: 17, color: on ? "#13151A" : "#A1A1AA", wMode: "HUG" });
  }
}

function build_S05(sl) {
  const { root } = createAutoSlideStage(sl, { code: "S05", cat: "D1", slideName: "S05 · Bìa Chương Cấp 2 khối màu 1/3", noPadAll: true });
  root.layoutMode = "HORIZONTAL"; root.itemSpacing = 0;

  const left = alFrame(root, { name: "Accent 1/3 Block", dir: "VERTICAL", bg: "#B45309", mainAlign: "SPACE_BETWEEN", p: 64, w: 620, wMode: "FIXED", hMode: "FILL" });
  alPill(left, "CẤP 2 · CHƯƠNG CON · S05", "#92400E", "#FFFFFF");
  const cMid = alFrame(left, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
  alText(cMid, { name: "#chap_num", text: "2.3", font: F_HERO_NM, size: 168, color: "#FFFFFF", lh: 94, wMode: "HUG" });
  alText(cMid, { text: "CHƯƠNG BA CỦA PHẦN II", font: F_MONO_MD, size: 18, color: "#FEF3C7", wMode: "FILL" });
  const prog = alFrame(left, { dir: "VERTICAL", bg: "#92400E", radius: 14, p: 20, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(prog, { text: "2.1 Chọn góc bàn ✓  ·  2.2 Ống kính 2x ✓", font: F_MONO_MD, size: 16, color: "#FDE68A", wMode: "FILL" });
  alText(prog, { text: "→ 2.3 Đón sáng cửa sổ 45 độ (Hiện tại)", font: F_SANS_BD, size: 19, color: "#FFFFFF", wMode: "FILL" });

  const right = alFrame(root, { dir: "VERTICAL", mainAlign: "SPACE_BETWEEN", p: 76, wMode: "FILL", hMode: "FILL" });
  alText(right, { text: "PHẦN II › CHƯƠNG 2.3 · ÁNH SÁNG TỰ NHIÊN", font: F_MONO_MD, size: 18, color: C.muted, wMode: "HUG" });
  const rMain = alFrame(right, { dir: "VERTICAL", gap: 20, wMode: "FILL", hMode: "HUG" });
  alText(rMain, { name: "#heading", text: "Cách đặt máy lệch 45 độ để gương mặt nổi khối tự nhiên", font: F_DISP_BD, size: 56, color: C.ink, lh: 114, wMode: "FILL" });
  alDivider(rMain);
  alText(rMain, { text: "Ánh sáng chiếu thẳng chính diện làm khuôn mặt phẳng lì; ngược lại, chỉ cần xoay ghế lệch 45 độ so với cửa sổ là tạo được vùng sáng – tối dịu mắt như phim tài liệu.", font: F_SANS_RG, size: 23, color: C.muted, lh: 148, wMode: "FILL" });
  const subItems = alFrame(rMain, { dir: "HORIZONTAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  for (const [k, v] of [["Mục 2.3.1", "Tắt đèn huỳnh quang trần nhà"], ["Mục 2.3.2", "Xoay mặt bàn 45° cạnh rèm"], ["Mục 2.3.3", "Nhấn giữ khóa sáng AE/AF"]]) {
    const sc = alFrame(subItems, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 14, p: 18, gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(sc, { text: k, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(sc, { text: v, font: F_SANS_BD, size: 20, color: C.ink, lh: 132, wMode: "FILL" });
  }
  alText(right, { text: "Thời lượng thực hành chương 2.3: 15 phút tại bàn.", font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
}

function build_S06(sl, imgs) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S06", cat: "D1", slideName: "S06 · Dải Mục Cấp 3 kèm Khẩu quyết Tracker",
    crumb: "D1 › MỤC QUY TẮC CẤP 3 (KHÔNG LẶP BÌA ĐEN)", ratioSpec: "TRACKER 6 KHẨU QUYẾT",
    heading: "Quy tắc số 02 (ĐỘNG): Khóa yên chân máy, để cử động tự diễn ra trong khung"
  });
  const bar = alFrame(root, { name: "Mnemonic Tracker Bar", dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, radius: 14, px: 18, py: 12, gap: 10, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "HUG" });
  root.insertChild(1, bar);
  for (const [code, on] of [["01 · ĐƯỜNG ✓", false], ["02 · ĐỘNG ★ (ĐANG HỌC)", true], ["03 · SÁNG", false], ["04 · GIỜ", false], ["05 · TĨNH", false], ["06 · VÀO", false]]) {
    alPill(bar, code, on ? "#16181C" : "#FFFFFF", on ? "#FBBF24" : C.muted, on ? "#16181C" : C.border);
  }

  const leftCol = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  const ruleCard = alFrame(leftCol, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 26, gap: 16, wMode: "FILL", hMode: "FILL" });
  const rTop = alFrame(ruleCard, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
  alPill(rTop, "NGUYÊN LÝ THỊ GIÁC CỐT LÕI", "#FFFFFF", C.accent, C.accent);
  alText(rTop, { text: "Máy đứng yên giúp mắt người xem có điểm tựa vững", font: F_DISP_BD, size: 34, color: C.ink, lh: 118, wMode: "FILL" });
  alText(rTop, { text: "Khi cả người cầm máy lẫn đôi tay nhân vật cùng lúc di chuyển, khung hình chao đảo làm người xem mỏi mắt. Hãy khóa cố định chân máy trước khi thao tác.", font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
  const miniSteps = alFrame(ruleCard, { dir: "HORIZONTAL", gap: 12, wMode: "FILL", hMode: "FILL" });
  for (const [sn, sd] of [["BƯỚC ①", "Dựng chân máy cao ngang ngực, cách bàn 60cm"], ["BƯỚC ②", "Bấm máy chờ khung tĩnh hẳn trong 2 giây đầu"], ["BƯỚC ③", "Đưa đôi tay vào vùng nét làm việc tự nhiên"]]) {
    const ms = alFrame(miniSteps, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 14, p: 16, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(ms, { text: sn, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(ms, { text: sd, font: F_SANS_BD, size: 18, color: C.ink, lh: 136, wMode: "FILL" });
  }

  const cmpRow = alFrame(leftCol, { dir: "HORIZONTAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  const badC = alFrame(cmpRow, { dir: "VERTICAL", bg: C.badBg, stroke: C.badBd, radius: 16, p: 22, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(badC, { text: "× Tránh làm (Dễ nhòe hình)", font: F_SANS_BD, size: 21, color: C.bad, wMode: "FILL" });
  alText(badC, { text: "Cầm tay lia máy đuổi theo bàn tay rót trà liên tục qua lại không có điểm dừng.", font: F_SANS_RG, size: 19, color: C.ink, lh: 138, wMode: "FILL" });
  const goodC = alFrame(cmpRow, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, radius: 16, p: 22, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(goodC, { text: "✓ Thao tác chuẩn (Sang & Sạch)", font: F_SANS_BD, size: 21, color: C.good, wMode: "FILL" });
  alText(goodC, { text: "Khóa máy tĩnh trước 2 giây → Đưa tay vào làm việc êm ái → Giữ thêm 2 giây cuối.", font: F_SANS_RG, size: 19, color: C.ink, lh: 138, wMode: "FILL" });

  alPhotoFrame(body, { imgKey: "img6", ratioLabel: "MINH HỌA QUY TẮC 02 · KHUNG TĨNH ỐNG 2X", radius: 20, w: 680, wMode: "FIXED", hMode: "FILL" }, imgs);
}


// Phần 2 builders_d1_d2.js: Danh mục D2 (S07..S11) — Thiết kế chuẩn Tạp chí sang trọng, 0% chữ lọt thỏm

function build_S07(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S07", cat: "D2", slideName: "S07 · Tuyên ngôn song tấu căn giữa",
    crumb: "D2 › NHỊP THỞ & TUYÊN NGÔN CỐT LÕI", ratioSpec: "SONG TẤU 2 VẾ",
    bodyDir: "VERTICAL", bodyGap: 24
  });
  const stageCard = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 24, px: 76, py: 44, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(stageCard, "✦ ĐIỂM NEO TƯ DUY LÀM NGHỀ", C.surfaceWarm, C.accent, C.accent);
  const quoteStack = alFrame(stageCard, { dir: "VERTICAL", gap: 18, crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(quoteStack, { name: "#duet_1", text: "“Khách hàng giá cao không chốt đơn vì lời quảng cáo khéo,", font: F_DISP_IT, size: 56, color: C.muted, lh: 118, align: "CENTER", wMode: "FILL" });
  alText(quoteStack, { name: "#duet_2", text: "Họ gửi niềm tin vì nhìn thấy sự cẩn trọng lúc anh chị làm nghề.”", font: F_SANS_BD, size: 50, color: C.ink, lh: 120, align: "CENTER", wMode: "FILL" });
  alDivider(stageCard);
  const ctxRow = alFrame(stageCard, { dir: "HORIZONTAL", gap: 20, wMode: "FILL", hMode: "HUG" });
  for (const [k, v] of [
    ["QUAN SÁT THỰC TẾ", "9/10 khách đặt lịch dịch vụ từ 5 triệu trở lên đều đã âm thầm xem trước ít nhất 5–7 video làm thật trên kênh."],
    ["ỨNG DỤNG NGAY", "Đừng cắt bỏ cảnh đo đạc tỉ mỉ hay lau dọn dụng cụ — chính những chi tiết đó chứng minh tay nghề rõ hơn mọi lời khen."]
  ]) {
    const c = alFrame(ctxRow, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 14, px: 22, py: 16, gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(c, { text: k, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(c, { text: v, font: F_SANS_RG, size: 19, color: C.ink, lh: 140, wMode: "FILL" });
  }
}

function build_S08(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S08", cat: "D2", slideName: "S08 · Lật bản chất Không phải A -> Mà là B",
    crumb: "D2 › LẬT NGỘ NHẬN HAI TẦNG (ĐỐI LẬP BẢN CHẤT)", ratioSpec: "KHÔNG PHẢI A ⇒ MÀ LÀ B",
    heading: "Hiểu đúng mục đích của một video chuyên môn trên mạng xã hội",
    bodyDir: "VERTICAL", bodyGap: 14
  });

  // Tầng 1: Ngộ nhận cũ (3 cột chặt chẽ: Vai trò & Hệ quả | Luận điểm 34pt + Cơ chế | Ví dụ câu nói sai)
  const rowA = alFrame(body, { name: "Misconception Tier", dir: "HORIZONTAL", bg: "#FAF6F5", stroke: C.badBd, strokeWeight: 1.5, radius: 20, p: 26, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  const aLeft = alFrame(rowA, { dir: "VERTICAL", gap: 10, w: 300, wMode: "FIXED", hMode: "HUG" });
  alPill(aLeft, "× KHÔNG PHẢI LÀ", "#FEE2E2", C.bad, C.badBd);
  alText(aLeft, { text: "70% lướt qua sau 3s", font: F_HERO_NM, size: 34, color: C.bad, lh: 110, wMode: "FILL" });
  alText(aLeft, { text: "Kênh nhiều lượt xem tò mò nhưng hộp thư Zalo vắng khách hỏi dịch vụ.", font: F_SANS_RG, size: 18, color: C.muted, lh: 138, wMode: "FILL" });

  const aMid = alFrame(rowA, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
  alText(aMid, { text: "Cố diễn hài hoặc bắt chước xu hướng ồn ào để gom lượt xem đại trà", font: F_DISP_BD, size: 33, color: C.ink, lh: 120, wMode: "FILL" });
  alText(aMid, { text: "Thuật toán kéo toàn tệp khán giả giải trí vào kênh, làm loãng tệp khách hàng thực sự có nhu cầu tại địa phương.", font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });

  const aEx = alFrame(rowA, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.badBd, radius: 14, p: 20, gap: 6, w: 410, wMode: "FIXED", hMode: "HUG" });
  alText(aEx, { text: "VÍ DỤ CÁCH LÀM CŨ DỄ MỆT", font: F_MONO_MD, size: 15, color: C.bad, wMode: "HUG" });
  alText(aEx, { text: "“Mất cả buổi chiều tập nhép nhạc biến hình nhưng khách xem xong không biết tiệm chuyên dịch vụ gì.”", font: F_DISP_IT, size: 21, color: C.ink, lh: 135, wMode: "FILL" });

  // Dải cầu nối chuyển hóa ở giữa
  const pivot = alFrame(body, { dir: "HORIZONTAL", mainAlign: "CENTER", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alPill(pivot, "↓  CHUYỂN TRỌNG TÂM TỪ GÂY CHÚ Ý SANG XÂY DỰNG NIỀM TIN  ↓", "#16181C", "#FBBF24");

  // Tầng 2: Bản chất đúng (Nền ấm nổi bật, viền đồng 2.5px, 3 cột giàu thông tin)
  const rowB = alFrame(body, { name: "Truth Tier", dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, strokeWeight: 2.5, radius: 20, p: 28, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  const bLeft = alFrame(rowB, { dir: "VERTICAL", gap: 10, w: 300, wMode: "FIXED", hMode: "HUG" });
  alPill(bLeft, "✓ MÀ THỰC CHẤT LÀ", C.accent, "#FFFFFF");
  alText(bLeft, { text: "9× tỷ lệ bấm Lưu bài", font: F_HERO_NM, size: 34, color: C.accent, lh: 110, wMode: "FILL" });
  alText(bLeft, { text: "Người xem thầm chủ động gửi link video vào Zalo gia đình để bàn mua.", font: F_SANS_RG, size: 18, color: C.ink, lh: 138, wMode: "FILL" });

  const bMid = alFrame(rowB, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
  alText(bMid, { text: "Giải thích thấu đáo đúng câu hỏi người mua đang phân vân trước khi đặt lịch", font: F_DISP_BD, size: 35, color: C.ink, lh: 118, wMode: "FILL" });
  alText(bMid, { text: "Chỉ cần 2.000 người đúng nhu cầu xem hết quy trình làm thật và bảng giá minh bạch là đủ kín lịch làm việc cả tuần.", font: F_SANS_RG, size: 20, color: C.ink, lh: 142, wMode: "FILL" });

  const bEx = alFrame(rowB, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.accent, radius: 14, p: 20, gap: 6, w: 410, wMode: "FIXED", hMode: "HUG" });
  alText(bEx, { text: "VÍ DỤ CÂU MỞ BÀI ĐÚNG CHẤT", font: F_MONO_MD, size: 15, color: C.accent, wMode: "HUG" });
  alText(bEx, { text: "“Phòng khách 20m² thiếu nắng trời nên chọn rèm vải màu gì để nhà vẫn sáng thoáng?”", font: F_DISP_BD, size: 21, color: C.ink, lh: 135, wMode: "FILL" });
}

function build_S09(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S09", cat: "D2", slideName: "S09 · Một con số neo khổng lồ",
    crumb: "D2 › CON SỐ NEO TRÍ NHỚ HỘI TRƯỜNG", ratioSpec: "1 CON SỐ + 3 MỐC ĐỐI CHỨNG",
    heading: "Thời lượng chuẩn cho mỗi cảnh quay tĩnh trước khi chuyển góc máy"
  });
  const left = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 24, p: 44, mainAlign: "SPACE_BETWEEN", w: 620, wMode: "FIXED", hMode: "FILL" });
  alPill(left, "NHỊP CẢNH CHUẨN", "#27272A", "#FBBF24", "#F59E0B");
  const numCenter = alFrame(left, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
  alText(numCenter, { name: "#big_stat", text: "05s", font: F_HERO_NM, size: 196, color: "#F59E0B", lh: 92, wMode: "HUG" });
  alText(numCenter, { text: "NĂM GIÂY GIỮ YÊN MỖI GÓC QUAY", font: F_MONO_MD, size: 19, color: "#FFFFFF", wMode: "FILL" });
  alText(left, { text: "Đếm nhẩm 1–2–3–4–5 trong đầu trước khi bấm dừng máy để luôn dư đầu – đuôi sạch sẽ lúc cắt dựng.", font: F_SANS_RG, size: 20, color: "#A1A1AA", lh: 142, wMode: "FILL" });

  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [badge, title, desc, bg, bd] of [
    ["× DƯỚI 2.5 GIÂY · QUÁ CHỚP NHOÁNG", "Mắt người xem chưa kịp nhận diện chi tiết sản phẩm", "Vừa mới nhìn thấy bề mặt vật liệu thì cảnh đã nhảy sang góc khác gây cảm giác vội vã, thiếu điềm tĩnh.", C.badBg, C.badBd],
    ["★ ĐÚNG 4 – 6 GIÂY · ĐIỂM VÀNG ÊM MẮT", "Đủ thời gian nhìn rõ thao tác tay mà nhịp bài vẫn gọn", "Khớp tự nhiên với độ dài của 1 câu lời thoại giải thích (khoảng 12–16 chữ tiếng Việt đọc tốc độ vừa phải).", C.surfaceWarm, C.accent],
    ["× TRÊN 9 GIÂY · NHỊP BÀI BỊ CHÙNG", "Một khung tĩnh đứng quá lâu không đổi góc dễ gây buồn ngủ", "Nếu lời giải thích dài 15 giây, hãy chia thành 3 cỡ cảnh nối tiếp (Trung 5s → Cận tay 5s → Đặc tả 5s).", C.surface, C.border]
  ]) {
    const c = alFrame(right, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: bg === C.surfaceWarm ? 2.5 : 1.5, radius: 18, p: 24, gap: 8, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: badge, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(c, { text: title, font: F_SANS_BD, size: 26, color: C.ink, lh: 122, wMode: "FILL" });
    alText(c, { text: desc, font: F_SANS_RG, size: 20, color: C.muted, lh: 140, wMode: "FILL" });
  }
}

function build_S10(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S10", cat: "D2", slideName: "S10 · Câu hỏi mở thảo luận hội trường",
    crumb: "D2 › CÂU HỎI MỞ KÍCH HOẠT TƯ DUY", ratioSpec: "⏱ 60 GIÂY THẢO LUẬN",
    bodyDir: "VERTICAL", bodyGap: 20
  });
  const qHero = alFrame(body, { dir: "VERTICAL", bg: "#14161D", radius: 24, px: 52, py: 40, gap: 18, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  const topRow = alFrame(qHero, { dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "HUG" });
  alPill(topRow, "? TẠM DỪNG 60 GIÂY CHIA SẺ TẠI BÀN", "#27272A", "#FBBF24", "#F59E0B");
  alText(topRow, { text: "Mời 2–3 anh chị chia sẻ nhanh trải nghiệm thật", font: F_MONO_MD, size: 17, color: "#A1A1AA", wMode: "HUG" });
  alText(qHero, { name: "#question", text: "“Video gần nhất anh chị bấm Lưu lại trên điện thoại có chi tiết nào khiến anh chị tin người làm ngay lập tức?”", font: F_DISP_IT, size: 48, color: "#FFFFFF", lh: 122, wMode: "FILL" });

  const hints = alFrame(body, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "HUG" });
  for (const [n, t, d] of [
    ["GỢI MỞ 01 · HÌNH ẢNH", "Nhờ thấy thao tác thật không cắt ghép?", "Ví dụ: Cảnh kiểm tra mối nối, thử độ thấm nước hoặc đo thông số trực tiếp trước ống kính."],
    ["GỢI MỞ 02 · LỜI NÓI", "Nhờ họ nói thẳng cả ưu điểm lẫn giới hạn?", "Ví dụ: Chỉ rõ loại vật liệu này bền nhưng không hợp nhà có trẻ nhỏ chạy nhảy."],
    ["GỢI MỞ 03 · THÁI ĐỘ", "Nhờ giọng điệu điềm tĩnh, không thúc ép?", "Ví dụ: Giải thích nhẹ nhàng như người quen có nghề chứ không hối thúc chốt đơn ảo."]
  ]) {
    const c = alFrame(hints, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 8, wMode: "FILL", hMode: "HUG" });
    alText(c, { text: n, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(c, { text: t, font: F_SANS_BD, size: 22, color: C.ink, lh: 128, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 19, color: C.muted, lh: 140, wMode: "FILL" });
  }
}

function build_S11(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S11", cat: "D2", slideName: "S11 · Khoảng lặng 4 câu thơ lục bát",
    crumb: "D2 › KHOẢNG LẶNG CHIÊM NGHIỆM CUỐI CHƯƠNG", ratioSpec: "THƠ LỤC BÁT & Ý NGHỀ",
    heading: "Giữ lượng thông tin vừa vặn để người xem thảnh thơi nhớ bài"
  });
  const leftCtx = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 22, p: 40, mainAlign: "SPACE_BETWEEN", w: 600, wMode: "FIXED", hMode: "FILL" });
  const lTop = alFrame(leftCtx, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  alPill(lTop, "✦ BỐI CẢNH ĐÚC KẾT", "#27272A", "#FBBF24", "#F59E0B");
  alText(lTop, { text: "Vì sao biết nhiều mà ôm hết vào 1 clip lại phản tác dụng?", font: F_DISP_BD, size: 36, color: "#FFFFFF", lh: 122, wMode: "FILL" });
  alText(lTop, { text: "Người làm nghề lâu năm thường muốn dặn khách đủ 10 điều trong 1 phút, khiến người mới nghe bị ngợp và bấm lướt qua.", font: F_SANS_RG, size: 21, color: "#D4D4D8", lh: 146, wMode: "FILL" });
  const lFoot = alFrame(leftCtx, { dir: "VERTICAL", bg: "#232630", radius: 14, p: 20, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(lFoot, { text: "QUY TẮC 1 VIDEO = 1 Ý TRỌNG TÂM", font: F_MONO_MD, size: 16, color: "#FBBF24", wMode: "HUG" });
  alText(lFoot, { text: "Còn 9 ý hay còn lại hãy tách thành 9 bài cho 3 tuần kế tiếp.", font: F_SANS_RG, size: 19, color: "#FFFFFF", wMode: "FILL" });

  const poemCard = alFrame(body, { dir: "VERTICAL", bg: "#FBF8F1", stroke: C.accent, strokeWeight: 2, radius: 22, px: 56, py: 44, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(poemCard, "LỤC BÁT LÀM NGHỀ", C.surfaceWarm, C.accent, C.accent);
  const pBox = alFrame(poemCard, { dir: "VERTICAL", gap: 16, crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  for (const ln of [
    "Món ngon ăn quá cũng đầy,",
    "Giảng dư khách rối xin thầy xem sau.",
    "Một khung giữ tĩnh năm câu,",
    "Rõ tay rõ việc nhớ lâu hơn lời."
  ]) {
    alText(pBox, { text: ln, font: F_DISP_IT, size: 44, color: C.ink, lh: 130, align: "CENTER", wMode: "FILL" });
  }
  alText(poemCard, { text: "— Sổ tay Thực hành Quay dựng & Xây kênh K4 —", font: F_MONO_MD, size: 17, color: C.muted, wMode: "HUG" });
}
