// Bộ dựng Editorial Master 3.1 — Danh mục D5 (S21..S26): Quy trình & Tầng tâm lý chặt chẽ, 0% khoảng trống rỗng

function build_S21(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S21", cat: "D5", slideName: "S21 · Chuỗi ngang 4 bước làm việc nối tiếp",
    crumb: "D5 › QUY TRÌNH 4 BƯỚC NỐI TIẾP", ratioSpec: "TỔNG 25 PHÚT / BÀI",
    heading: "Quy trình 25 phút hoàn thành một video chia sẻ ngay tại bàn làm việc",
    bodyGap: 18
  });
  const steps = [
    ["01", "5 PHÚT ĐẦU", "Ghi nhanh 3 từ khóa", "Mở sổ tư vấn chọn 1 câu khách vừa hỏi hôm qua, viết 3 gạch đầu dòng ngắn lên giấy nhớ.", "Đầu ra: Tờ giấy nhớ 3 ý dán sát cụm camera."],
    ["02", "3 PHÚT TIẾP", "Xoay ghế & Khóa sáng", "Ngồi lệch 45° cạnh cửa sổ, lau ống kính 1x, nhấn giữ gương mặt 2 giây bật khóa AE/AF.", "Đầu ra: Khung hình sáng dịu, không chớp nháy."],
    ["03", "7 PHÚT QUAY", "Nói 7 câu & Quay cận", "Bấm nói tự nhiên trọn 7 câu (khoảng 45s), sau đó chuyển ống 2x quay thêm 3 cảnh đôi tay.", "Đầu ra: 1 clip nói chính + 3 clip cận tay 5 giây."],
    ["04", "10 PHÚT DỰNG", "Cắt nghỉ & Đặt tiêu đề", "Đưa vào phần mềm cắt bỏ nhịp ngập ngừng đầu câu, lót 3 cảnh cận tay đè lên chỗ cắt.", "Đầu ra: Video MP4 1080p sạch gọn sẵn sàng đăng."]
  ];
  for (const [num, timeLbl, title, desc, outTxt] of steps) {
    const c = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, strokeWeight: 1.5, radius: 20, p: 24, gap: 16, wMode: "FILL", hMode: "FILL" });
    const top = alFrame(c, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
    const hRow = alFrame(top, { dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
    alText(hRow, { text: num, font: F_HERO_NM, size: 46, color: C.accent, lh: 95, wMode: "HUG" });
    alPill(hRow, timeLbl, C.surfaceWarm, C.accent, C.accent);
    alText(top, { text: title, font: F_DISP_BD, size: 29, color: C.ink, lh: 118, wMode: "FILL" });
    alDivider(top);
    alText(top, { text: desc, font: F_SANS_RG, size: 19.5, color: C.muted, lh: 145, wMode: "FILL" });
    const foot = alFrame(c, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 14, p: 18, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(foot, { text: "ĐẦU RA CẦM TAY", font: F_MONO_MD, size: 15, color: C.accent, wMode: "HUG" });
    alText(foot, { text: "✓ " + outTxt.replace("Đầu ra: ", ""), font: F_SANS_BD, size: 19, color: C.ink, lh: 138, wMode: "FILL" });
  }
  const tk = alTakeawayStrip(root, "MẸO TIẾT KIỆM SỨC", "Gom quay liền 3 bài trong 45 phút sáng thứ Ba khi đã bày sẵn góc bàn — cả tuần thảnh thơi có sẵn bài đăng.");
  root.insertChild(2, tk);
}

function build_S22(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S22", cat: "D5", slideName: "S22 · Trục thời gian triển khai 4 tuần",
    crumb: "D5 › LỘ TRÌNH TRIỂN KHAI THEO TUẦN", ratioSpec: "4 TUẦN RÈN THÓI QUEN",
    heading: "Kế hoạch 4 tuần đưa việc quay video vào nhịp vận hành nhẹ nhàng của tiệm",
    bodyDir: "VERTICAL", bodyGap: 14
  });
  const weeks = [
    ["TUẦN 01 · LÀM QUEN", "Cố định góc quay chuẩn tại tiệm", "Tìm 1 vị trí sáng nhất cạnh cửa sổ, đánh dấu vị trí đặt chân máy để mọi lần sau chỉ mất 30 giây.", "Chỉ tiêu: Quay thử 2 đoạn 30s gửi nhóm góp ý"],
    ["TUẦN 02 · RÕ TAY NGHỀ", "Đăng 3 bài cận cảnh thao tác tay", "Giảm áp lực lộ mặt: 80% thời lượng chiếu đôi tay kiểm tra vật liệu kèm giọng thuyết minh ấm.", "Chỉ tiêu: Đạt đủ 3 video đầu tiên trên kênh"],
    ["TUẦN 03 · RÕ TƯ DUY", "Giải đáp trực diện 3 thắc mắc thật", "Ngồi trước ống kính 1x trả lời thẳng 3 câu khách hay lăn tăn nhất về chi phí và độ bền.", "Chỉ tiêu: Có những lượt Lưu bài đầu tiên"],
    ["TUẦN 04 · ĐỌC SỐ LIỆU", "Nhân rộng nhóm chủ đề khách lưu nhiều", "Mở thống kê xem bài nào có tỷ lệ xem hết và chuyển tiếp Zalo cao nhất để làm sâu thêm phần 2.", "Chỉ tiêu: Ổn định lịch 3 bài/tuần không mệt"]
  ];
  for (const [wk, title, desc, target] of weeks) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, px: 26, py: 18, gap: 22, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alPill(r, wk, "#16181C", "#FBBF24");
    const mid = alFrame(r, { dir: "VERTICAL", gap: 4, wMode: "FILL", hMode: "HUG" });
    alText(mid, { text: title, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(mid, { text: desc, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    const tBox = alFrame(r, { bg: C.surfaceWarm, stroke: C.accent, radius: 12, px: 18, py: 12, w: 390, wMode: "FIXED", hMode: "HUG" });
    alText(tBox, { text: target, font: F_SANS_BD, size: 18, color: C.ink, lh: 132, wMode: "FILL" });
  }
}

function build_S23(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S23", cat: "D5", slideName: "S23 · Vòng lặp tuần hoàn 3 đỉnh khép kín",
    crumb: "D5 › VÒNG LẶP 3 NHỊP TỰ NUÔI NHAU", ratioSpec: "CHU TRÌNH KHÉP KÍN",
    heading: "Vòng quay biến công việc hằng ngày thành kho đề tài không bao giờ cạn"
  });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 28, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", w: 620, wMode: "FIXED", hMode: "FILL" });
  alPill(left, "SƠ ĐỒ TỰ VẬN HÀNH", C.surfaceWarm, C.accent, C.accent);
  const loopSvg = `<svg width="440" height="360" viewBox="0 0 440 360" fill="none"><circle cx="220" cy="188" r="126" stroke="#DFD7C5" stroke-width="4" stroke-dasharray="10 8"/><circle cx="220" cy="188" r="54" fill="#FDF2D4" stroke="#B45309" stroke-width="2.5"/><circle cx="220" cy="62" r="34" fill="#B45309"/><circle cx="332" cy="254" r="34" fill="#16181C"/><circle cx="108" cy="254" r="34" fill="#059669"/><path d="M258 72 Q332 122 338 214" stroke="#B45309" stroke-width="4" stroke-linecap="round"/><path d="M294 276 Q220 322 146 276" stroke="#16181C" stroke-width="4" stroke-linecap="round"/><path d="M102 214 Q108 122 182 72" stroke="#059669" stroke-width="4" stroke-linecap="round"/></svg>`;
  left.appendChild(figma.createNodeFromSvg(loopSvg));
  const lCap = alFrame(left, { bg: "#FFFFFF", stroke: C.border, radius: 12, px: 18, py: 12, wMode: "FILL", hMode: "HUG" });
  alText(lCap, { text: "Nâu (Đỉnh 1): Ca làm thật → Đen (Đỉnh 2): Video 45s → Xanh (Đỉnh 3): Câu hỏi khách mới.", font: F_SANS_BD, size: 18, color: C.ink, lh: 135, align: "CENTER", wMode: "FILL" });

  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [tag, t, d, ex] of [
    ["ĐỈNH 01 · TỪ BÀN LÀM VIỆC", "Ghi nhận tình huống thật trong ngày", "Mỗi vị khách bước vào tiệm đều mang theo một bài toán cụ thể về không gian, ngân sách.", "Thói quen: Ghi 1 dòng vào sổ ngay sau khi tư vấn xong."],
    ["ĐỈNH 02 · ĐÓNG GÓI RÕ CƠ CHẾ", "Quay giải thích ngắn gọn 45 giây", "Biến lời tư vấn 1-1 cho một người thành tài liệu hữu ích cho 1.000 người có cùng hoàn cảnh.", "Hiệu quả: Khách chưa gặp đã hiểu rõ cách làm của tiệm."],
    ["ĐỈNH 03 · KHÁCH MỚI ĐẶT CÂU HỎI", "Tin nhắn mới nuôi tiếp ý tưởng tuần sau", "Người xem gửi ảnh thực tế của họ vào Zalo hỏi thêm, tự động mở ra đề tài mới sát sườn.", "Kết quả: Không bao giờ phải ngồi vắt óc nghĩ kịch bản ảo."]
  ]) {
    const c = alFrame(right, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 22, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: tag, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(c, { text: t, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    alText(c, { text: "→ " + ex, font: F_SANS_BD, size: 18, color: C.accent, wMode: "FILL" });
  }
}

function build_S24(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S24", cat: "D5", slideName: "S24 · Tháp 3 tầng tâm lý SAFE - REAL - RAW",
    crumb: "D5 › BÓC TÁCH 3 TẦNG TÂM LÝ NGƯỜI MUA", ratioSpec: "SAFE  →  REAL  →  RAW",
    heading: "Đi xuyên từ lời hỏi xã giao bề nổi xuống đúng nỗi lo thật của người mua",
    bodyDir: "VERTICAL", bodyGap: 16
  });
  const layers = [
    ["TẦNG 1 · BỀ NỔI (SAFE)", "Câu nói lịch sự ngoài miệng", "“Bên mình gửi báo giá sơ bộ giúp chị, để chị về bàn thêm với anh nhà rồi nhắn lại nhé.”", "Nếu chỉ dừng ở đây: Gửi bảng giá khô khan xong 90% khách im lặng.", C.surface, C.border],
    ["TẦNG 2 · LÝ DO THẬT (REAL)", "Nỗi e ngại giấu kín bên trong", "Sợ làm xong thực tế không giống ảnh mẫu 3D, hoặc đang thi công dở bị phát sinh thêm chi phí.", "Người mua không nói thẳng vì ngại mất lòng hoặc sợ bị chèo kéo.", C.surfaceWarm, C.accent],
    ["TẦNG 3 · THÁO GỠ GỐC (RAW)", "Minh chứng quay thẳng lên video", "Quay cận cảnh hợp đồng cam kết 0% phát sinh và mở video nghiệm thu căn hộ thật sau 2 năm sử dụng.", "Chạm trúng tầng này: Khách tự động lưu bài và đặt lịch khảo sát.", C.goodBg, C.goodBd]
  ];
  for (const [tier, role, quote, action, bg, bd] of layers) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg, stroke: bd, strokeWeight: 2, radius: 18, p: 24, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const c1 = alFrame(r, { dir: "VERTICAL", gap: 6, w: 310, wMode: "FIXED", hMode: "HUG" });
    alPill(c1, tier, "#16181C", "#FBBF24");
    alText(c1, { text: role, font: F_SANS_BD, size: 21, color: C.ink, wMode: "FILL" });
    const c2 = alFrame(r, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(c2, { text: quote, font: F_DISP_BD, size: 25, color: C.ink, lh: 126, wMode: "FILL" });
    const c3 = alFrame(r, { bg: "#FFFFFF", stroke: bd, radius: 12, p: 16, w: 460, wMode: "FIXED", hMode: "HUG" });
    alText(c3, { text: action, font: F_SANS_RG, size: 18, color: C.ink, lh: 138, wMode: "FILL" });
  }
}

function build_S25(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S25", cat: "D5", slideName: "S25 · Tháp lọc khán giả Xem thầm -> Nhắn mua",
    crumb: "D5 › PHỄU HÀNH VI NGƯỜI XEM THẦM LẶNG", ratioSpec: "THÁP LỌC 90 – 9 – 1",
    heading: "Hành trình từ 100 người xem thầm lặng đến khách nhắn Zalo đặt lịch"
  });
  const leftPyramid = alFrame(body, { dir: "VERTICAL", gap: 16, crossAlign: "CENTER", mainAlign: "CENTER", w: 940, wMode: "FIXED", hMode: "FILL" });
  for (const [wPx, pct, lbl, sub, bg, bd, dark] of [
    [940, "90 NGƯỜI XEM THẦM (LURKER)", "Không bấm thích hay bình luận công khai", "Âm thầm quan sát thái độ và độ sạch sẽ của góc làm việc.", C.surface, C.border, false],
    [760, "09 NGƯỜI BẤM LƯU & GỬI ZALO", "Chuyển tiếp riêng vào nhóm chat gia đình", "Lưu lại bảng so sánh để đối chiếu khi bắt đầu làm việc.", C.surfaceWarm, C.accent, false],
    [580, "01 NGƯỜI NHẮN ĐẶT LỊCH NGAY", "Chủ động gọi thẳng vì đã tin trước đó", "Trao đổi rất nhanh gọn, tôn trọng mức giá niêm yết.", "#16181C", "#16181C", true]
  ]) {
    const t = alFrame(leftPyramid, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: 2, radius: 18, px: 28, py: 20, gap: 6, mainAlign: "CENTER", crossAlign: "CENTER", w: wPx, wMode: "FIXED", hMode: "FILL" });
    alText(t, { text: pct, font: F_SANS_BD, size: 24, color: dark ? "#FBBF24" : C.accent, align: "CENTER", wMode: "FILL" });
    alText(t, { text: lbl, font: F_DISP_BD, size: 25, color: dark ? "#FFFFFF" : C.ink, align: "CENTER", wMode: "FILL" });
    alText(t, { text: sub, font: F_SANS_RG, size: 19, color: dark ? "#D4D4D8" : C.muted, align: "CENTER", wMode: "FILL" });
  }

  const rightGuide = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 32, gap: 16, wMode: "FILL", hMode: "FILL" });
  const rt = alFrame(rightGuide, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  alPill(rt, "CÁCH ĐO ĐÚNG HIỆU QUẢ KÊNH", "#FFFFFF", C.accent, C.accent);
  alText(rt, { text: "Đừng buồn khi bài đăng ít bình luận xã giao", font: F_DISP_BD, size: 34, color: C.ink, lh: 120, wMode: "FILL" });
  alText(rt, { text: "Khách hàng trưởng thành có thu nhập tốt hiếm khi bình luận dạo trên mạng. Tín hiệu thật nhất chứng tỏ bài quay đúng hướng là:", font: F_SANS_RG, size: 20, color: C.muted, lh: 144, wMode: "FILL" });
  const mList = alFrame(rightGuide, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "FILL" });
  for (const [m, sub] of [
    ["1. Lượt Lưu bài (Bookmark) đạt 3%–8%", "Khách lưu lại các bài có bảng thông số hoặc 3 tiêu chí chọn mua."],
    ["2. Lượt Chia sẻ qua tin nhắn riêng tăng", "Video được gửi trực tiếp vào Zalo gia đình để bàn bạc trước khi đặt lịch."],
    ["3. Khách đến tiệm nhắc đúng chi tiết bài quay", "Câu quen thuộc: “Chị xem kênh em mấy tháng rồi nay mới qua làm.”"]
  ]) {
    const row = alFrame(mList, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 14, px: 20, py: 14, gap: 4, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(row, { text: m, font: F_SANS_BD, size: 20, color: C.ink, wMode: "FILL" });
    alText(row, { text: sub, font: F_SANS_RG, size: 18, color: C.muted, lh: 136, wMode: "FILL" });
  }
}

function build_S26(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S26", cat: "D5", slideName: "S26 · Công thức toán tử cộng nhân ra kết quả",
    crumb: "D5 › PHƯƠNG TRÌNH ĐÓNG GÓI LUẬN ĐIỂM", ratioSpec: "[A] + [B] × [C] = KẾT QUẢ",
    heading: "Phương trình tạo ra kênh chuyên môn vừa nhẹ sức vừa ra khách đều",
    bodyGap: 14
  });
  body.counterAxisAlignItems = "CENTER";
  const eq = [
    ["01 · ĐỀ TÀI", "Câu hỏi thật của khách", "Lấy trực tiếp từ sổ tư vấn và tin nhắn Zalo mỗi ngày.", "Ví dụ: Nên dùng sơn bóng hay sơn mịn?", false],
    "+",
    ["02 · HÌNH ẢNH", "Cảnh đôi tay làm thật", "Ánh sáng cửa sổ 45°, chân máy khóa tĩnh 5 giây.", "Ví dụ: Quét thử 2 vệt sơn lên tấm thạch cao.", false],
    "×",
    ["03 · NHỊP ĐỘ", "Đều đặn 3 bài / tuần", "Giữ quy trình 25 phút/bài để không gián đoạn việc chính.", "Tích lũy: 12 bài/tháng · 144 bài/năm.", false],
    "=",
    ["★ ĐẦU RA", "Khách tin trước khi gặp", "Người mua hiểu sẵn tay nghề và mức giá trước khi nhắn lịch.", "Tỷ lệ chốt hẹn cao gấp 3 lần khách vãng lai.", true]
  ];
  for (const item of eq) {
    if (typeof item === "string") {
      alPill(body, item, "#16181C", "#FBBF24");
    } else {
      const [tag, t, d, ex, hi] = item;
      const c = alFrame(body, { dir: "VERTICAL", bg: hi ? C.surfaceWarm : C.surface, stroke: hi ? C.accent : C.border, strokeWeight: hi ? 2.5 : 1.5, radius: 20, p: 22, gap: 14, wMode: "FILL", hMode: "FILL" });
      const ct = alFrame(c, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
      alPill(ct, tag, hi ? C.accent : "#FFFFFF", hi ? "#FFFFFF" : C.accent, C.border);
      alText(ct, { text: t, font: F_DISP_BD, size: 28, color: C.ink, lh: 120, wMode: "FILL" });
      alDivider(ct);
      alText(ct, { text: d, font: F_SANS_RG, size: 19.5, color: C.muted, lh: 142, wMode: "FILL" });
      const cf = alFrame(c, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 12, p: 16, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
      alText(cf, { text: ex, font: F_SANS_BD, size: 18, color: C.ink, lh: 138, wMode: "FILL" });
    }
  }
  const tk = alTakeawayStrip(root, "ĐIỂM MẤU CHỐT", "Trong phép nhân, nếu Nhịp độ (C) bằng 0 thì Đề tài hay và Hình ảnh đẹp cũng bằng 0 — sự đều đặn quan trọng nhất.");
  root.insertChild(2, tk);
}


// Phần 2 builders_d5_d6.js: Danh mục D6 (S27..S30) — Bằng chứng số liệu & Hồ sơ học viên có ảnh thật

function build_S27(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S27", cat: "D6", slideName: "S27 · Lưới 100 chấm tỷ lệ 90-9-1",
    crumb: "D6 › BẰNG CHỨNG TỶ LỆ 100 CHẤM TRỰC QUAN", ratioSpec: "MA TRẬN 10 × 10 = 100%",
    heading: "Cơ cấu thật trong 100 người xem một bài chuyên môn trên mạng xã hội"
  });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 28, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", w: 580, wMode: "FIXED", hMode: "FILL" });
  alPill(left, "BIỂU ĐỒ 100 KHÁN GIẢ THỰC TẾ", C.surfaceWarm, C.accent, C.accent);
  let circles = "";
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), c = i % 10;
    const fill = i === 99 ? "#059669" : (i >= 90 ? "#B45309" : "#D6D3CD");
    circles += `<circle cx="${26 + c * 40}" cy="${26 + r * 40}" r="13.5" fill="${fill}"/>`;
  }
  left.appendChild(figma.createNodeFromSvg(`<svg width="412" height="412" viewBox="0 0 412 412" fill="none">${circles}</svg>`));
  alText(left, { text: "Nguồn: Thống kê hành vi Dark Social trên nhóm ngành dịch vụ tư vấn.", font: F_SANS_RG, size: 17, color: C.muted, align: "CENTER", wMode: "FILL" });

  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [num, head, desc, action, col] of [
    ["90%", "Người xem thầm lặng (90 chấm xám)", "Xem kỹ vào buổi tối nhưng không bấm thích hay bình luận trên trang cá nhân.", "→ Cần hình ảnh rõ ràng & phụ đề sạch để xem không bật tiếng.", C.muted],
    ["09%", "Người bấm Lưu & Gửi Zalo (9 chấm vàng)", "Lưu video làm cẩm nang đối chiếu hoặc gửi riêng cho người thân bàn bạc.", "→ Cần có bảng so sánh hoặc 3 tiêu chí dễ chụp màn hình.", C.accent],
    ["01%", "Người nhắn tin đặt lịch ngay (1 chấm xanh)", "Đang có sẵn nhu cầu đúng tuần đó nên nhắn thẳng vào Zalo đặt lịch hẹn.", "→ Cần câu kết bài nhẹ nhàng mở đường cho khách gửi ảnh hỏi.", C.good]
  ]) {
    const c = alFrame(right, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 22, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: num, font: F_HERO_NM, size: 54, color: col, wMode: "HUG" });
    const st = alFrame(c, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(st, { text: head, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(st, { text: desc, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    alText(st, { text: action, font: F_SANS_BD, size: 18, color: C.ink, wMode: "FILL" });
  }
}

function build_S28(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S28", cat: "D6", slideName: "S28 · Thanh tỷ trọng 20/80 và vòng tròn Donut",
    crumb: "D6 › TỶ TRỌNG THỜI LƯỢNG HÌNH ẢNH 20 / 80", ratioSpec: "20% MẶT  ·  80% TAY NGHỀ",
    heading: "Phân bổ thời lượng đỡ áp lực lên hình: 20% xuất hiện mặt – 80% cảnh làm việc"
  });
  const left = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 22, p: 34, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", w: 580, wMode: "FIXED", hMode: "FILL" });
  alPill(left, "CƠ CẤU 1 VIDEO 45 GIÂY", "#27272A", "#FBBF24", "#F59E0B");
  const donutSvg = `<svg width="290" height="290" viewBox="0 0 290 290" fill="none"><circle cx="145" cy="145" r="105" stroke="#F59E0B" stroke-width="36"/><circle cx="145" cy="145" r="105" stroke="#52525B" stroke-width="36" stroke-dasharray="132 660" transform="rotate(-90 145 145)"/></svg>`;
  left.appendChild(figma.createNodeFromSvg(donutSvg));
  const statRow = alFrame(left, { dir: "HORIZONTAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  const s1 = alFrame(statRow, { dir: "VERTICAL", bg: "#232630", radius: 12, p: 14, wMode: "FILL", hMode: "HUG" });
  alText(s1, { text: "9 giây (20%)", font: F_HERO_NM, size: 28, color: "#D4D4D8", wMode: "FILL" });
  alText(s1, { text: "Góc mặt mở & kết", font: F_SANS_RG, size: 17, color: "#A1A1AA", wMode: "FILL" });
  const s2 = alFrame(statRow, { dir: "VERTICAL", bg: "#232630", stroke: "#F59E0B", radius: 12, p: 14, wMode: "FILL", hMode: "HUG" });
  alText(s2, { text: "36 giây (80%)", font: F_HERO_NM, size: 28, color: "#FBBF24", wMode: "FILL" });
  alText(s2, { text: "Cảnh tay làm thật", font: F_SANS_RG, size: 17, color: "#FFFFFF", wMode: "FILL" });

  const right = alFrame(body, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  for (const [pct, title, desc, ex, hi] of [
    ["20% THỜI LƯỢNG · LỘ MẶT NGẮN GỌN", "6 giây mở đầu nêu câu hỏi + 3 giây gật đầu kết bài", "Chỉ cần xuất hiện ở câu đầu tiên để khách quen gương mặt chủ tiệm, xóa hoàn toàn nỗi sợ phải ngồi nhìn ống kính nói dài 2 phút.", "Thực hành: Ngồi nói đúng 2 câu đầu rồi chuyển sang thu giọng đọc.", false],
    ["80% THỜI LƯỢNG · CẢNH TRÁM TAY NGHỀ (B-ROLL)", "Giọng vẫn đọc bên dưới, màn hình chiếu cận cảnh thao tác", "Đặt 6–7 đoạn clip 5 giây quay cận đôi tay kiểm tra mẫu, ghi sổ, đóng gói đè lên dòng âm thanh giúp người xem cuốn theo từng chi tiết.", "Ưu điểm: Đọc nhầm câu nào sửa lại âm thanh 5 giây là xong ngay.", true]
  ]) {
    const c = alFrame(right, { dir: "VERTICAL", bg: hi ? C.surfaceWarm : C.surface, stroke: hi ? C.accent : C.border, strokeWeight: 2, radius: 20, p: 28, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const ct = alFrame(c, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
    alText(ct, { text: pct, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(ct, { text: title, font: F_DISP_BD, size: 32, color: C.ink, lh: 120, wMode: "FILL" });
    alText(ct, { text: desc, font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
    const cf = alFrame(c, { bg: "#FFFFFF", stroke: C.border, radius: 12, px: 18, py: 12, wMode: "FILL", hMode: "HUG" });
    alText(cf, { text: "✓ " + ex, font: F_SANS_BD, size: 19, color: C.ink, wMode: "FILL" });
  }
}

function build_S29(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S29", cat: "D6", slideName: "S29 · Bảng 3 chỉ số KPI thực chứng so với nền cũ",
    crumb: "D6 › BA CHỈ SỐ ĐO LƯỜNG SỨC KHỎE BÀI ĐĂNG", ratioSpec: "SO VỚI NỀN CŨ CỦA KÊNH",
    heading: "Ba con số thực chứng sau 30 ngày áp dụng khung tĩnh và kịch bản 7 câu"
  });
  const kpis = [
    ["TỶ LỆ XEM HẾT TRỌN BÀI", "3.4×", "▲ Tăng từ 11% lên 38%", "Đo trong mục Thời gian xem trung bình trên từng video 45 giây.", "Nguyên nhân trực tiếp: Bỏ 5 giây chào hỏi rườm rà và đổi cỡ cảnh đều mỗi 5 giây."],
    ["TỶ LỆ BẤM LƯU BÀI (SAVE)", "9.2%", "▲ Cao gấp 3 lần chuẩn ngành", "Cứ 1.000 người xem có 92 người bấm Lưu vào bộ sưu tập cá nhân.", "Nguyên nhân trực tiếp: Mỗi bài đều chốt lại bằng bảng thông số rõ ràng dễ tra cứu."],
    ["TIN NHẮN HỎI LỊCH / TUẦN", "18 tin", "▲ Đều đặn không chạy quảng cáo", "Khách nhắn thẳng vào Zalo kèm ảnh chụp góc phòng nhờ tư vấn.", "Nguyên nhân trực tiếp: Khách đã xem 5–7 bài làm thật nên hiểu rõ quy trình."]
  ];
  for (const [lbl, val, delta, how, why] of kpis) {
    const c = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, strokeWeight: 1.5, radius: 22, p: 28, gap: 14, wMode: "FILL", hMode: "FILL" });
    const top = alFrame(c, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
    alText(top, { text: lbl, font: F_MONO_MD, size: 17, color: C.muted, wMode: "HUG" });
    alText(top, { text: val, font: F_HERO_NM, size: 88, color: C.accent, lh: 96, wMode: "HUG" });
    alPill(top, delta, C.goodBg, C.good, C.goodBd);
    alDivider(c);
    alText(c, { text: how, font: F_SANS_RG, size: 20, color: C.ink, lh: 142, wMode: "FILL" });
    const whyBox = alFrame(c, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 14, p: 20, gap: 8, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(whyBox, { text: "NGUYÊN NHÂN TẠO KẾT QUẢ", font: F_MONO_MD, size: 15, color: C.accent, wMode: "HUG" });
    alText(whyBox, { text: why, font: F_SANS_BD, size: 19, color: C.ink, lh: 140, wMode: "FILL" });
  }
  const tk = alTakeawayStrip(root, "NGUYÊN TẮC ĐỐI CHIẾU", "Luôn so sánh bài mới với mức trung bình 10 bài liền trước của chính kênh mình, không so lượt xem với kênh giải trí.");
  root.insertChild(2, tk);
}

function build_S30(sl, imgs) {
  const { body } = createAutoSlideStage(sl, {
    code: "S30", cat: "D6", slideName: "S30 · Hồ sơ học viên thực tế Trước và Sau",
    crumb: "D6 › HỒ SƠ THỰC TẾ NGƯỜI LÀM NGHỀ", ratioSpec: "CASE STUDY TRƯỚC / SAU",
    heading: "Câu chuyện xưởng mộc & trà thủ công: Giữ nhịp tiệm, đổi cách đặt máy"
  });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 22, gap: 14, w: 580, wMode: "FIXED", hMode: "FILL" });
  alPhotoFrame(left, { imgKey: "img1", ratioLabel: "GÓC QUAY CỐ ĐỊNH CẠNH CỬA SỔ TIỆM", radius: 14, wMode: "FILL", hMode: "FILL" }, imgs);
  const lInfo = alFrame(left, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(lInfo, { text: "Chủ tiệm vốn ít nói, ngại đứng diễn trước camera", font: F_SANS_BD, size: 23, color: C.ink, wMode: "FILL" });
  alText(lInfo, { text: "Trước đây mất 2 tiếng cho 1 clip vì cố học thuộc lòng kịch bản dưới ánh đèn tuýp trắng lóa.", font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });

  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  const cmp = alFrame(right, { dir: "HORIZONTAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  const bOld = alFrame(cmp, { dir: "VERTICAL", bg: C.badBg, stroke: C.badBd, strokeWeight: 1.5, radius: 18, p: 24, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
  const oTop = alFrame(bOld, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
  alPill(oTop, "× NỀN CŨ (10 BÀI ĐẦU)", "#FEE2E2", C.bad, C.badBd);
  alText(oTop, { text: "280 xem · 02 lượt lưu", font: F_DISP_BD, size: 32, color: C.ink, wMode: "FILL" });
  alText(oTop, { text: "• Quay cầm tay rung lắc, ngược sáng cửa chính.\n• Mở bài chào hỏi dài, nói chung chung không có vật mẫu.", font: F_SANS_RG, size: 19, color: C.ink, lh: 145, wMode: "FILL" });
  alText(bOld, { text: "Tâm lý: Căng thẳng, muốn bỏ kênh sau 2 tuần.", font: F_SANS_BD, size: 18, color: C.bad, wMode: "FILL" });

  const bNew = alFrame(cmp, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, strokeWeight: 2, radius: 18, p: 24, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
  const nTop = alFrame(bNew, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
  alPill(nTop, "✓ SAU 3 TUẦN ĐỔI GÓC TĨNH 45°", "#D1FAE5", C.good, C.goodBd);
  alText(nTop, { text: "3.800 xem · 94 lượt lưu", font: F_DISP_BD, size: 32, color: C.ink, wMode: "FILL" });
  alText(nTop, { text: "• Khóa máy ống 2x cận tay pha trà & soi vân gỗ.\n• Dán 3 từ khóa cạnh máy, quay 15 phút xong gọn 1 bài.", font: F_SANS_RG, size: 19, color: C.ink, lh: 145, wMode: "FILL" });
  alText(bNew, { text: "Kết quả: Có 6 khách đặt bộ bàn trà từ Zalo tự nhiên.", font: F_SANS_BD, size: 18, color: C.good, wMode: "FILL" });

  const keep = alFrame(right, { dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, radius: 16, px: 24, py: 18, gap: 16, crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alPill(keep, "2 VIỆC GIỮ TIẾP", "#16181C", "#FBBF24");
  alText(keep, { text: "(1) Giữ cố định khung nắng 9h sáng cạnh cửa sổ · (2) Cuối mỗi bài giải đáp 1 mẹo bảo quản mặt gỗ mùa nồm.", font: F_SANS_BD, size: 19, color: C.ink, lh: 136, wMode: "FILL" });
}
