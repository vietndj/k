// Bộ dựng Auto Layout chuẩn cho Danh mục D5 (S21..S26) & Danh mục D6 (S27..S30)

function build_S21(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S21", cat: "D5", slideName: "S21 · Chuỗi ngang 4 bước làm việc nối tiếp", crumb: "D5 › QUY TRÌNH 4 BƯỚC NỐI TIẾP", heading: "Quy trình 25 phút hoàn thành một video chia sẻ ngay tại bàn làm việc", bodyGap: 16 });
  const steps = [
    ["BƯỚC 01 · 5 PHÚT", "Ghi 3 ý chính", "Chọn 1 câu hỏi thật của khách hôm qua, gạch 3 dòng ngắn lên giấy nhớ."],
    ["BƯỚC 02 · 3 PHÚT", "Đặt máy & Đón sáng", "Xoay ghế 45° cạnh cửa sổ, bật ống 1x, nhấn giữ khóa sáng trên mặt."],
    ["BƯỚC 03 · 7 PHÚT", "Bấm nói & Quay trám", "Nói trọn 7 câu tự nhiên rồi quay thêm 3 cảnh cận đôi tay thao tác."],
    ["BƯỚC 04 · 10 PHÚT", "Cắt khoảng lặng", "Đưa vào phần mềm cắt bỏ đoạn nghỉ thừa, gắn phụ đề sạch rồi xuất bài."]
  ];
  for (const [b, t, d] of steps) {
    const c = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 26, gap: 14, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const top = alFrame(c, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
    alPill(top, b, C.surfaceWarm, C.accent, C.accent);
    alText(top, { text: t, font: F_DISP_BD, size: 31, color: C.ink, lh: 120, wMode: "FILL" });
    alDivider(top);
    alText(top, { text: d, font: F_SANS_RG, size: 21, color: C.muted, lh: 145, wMode: "FILL" });
    alText(c, { text: "Chuyển tiếp →", font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
  }
}

function build_S22(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S22", cat: "D5", slideName: "S22 · Trục thời gian triển khai 4 tuần", crumb: "D5 › LỘ TRÌNH TRIỂN KHAI THEO TUẦN", heading: "Lộ trình 4 tuần rèn thói quen lên bài êm ái không gián đoạn việc tiệm", bodyDir: "VERTICAL", bodyGap: 16 });
  const weeks = [
    ["TUẦN 01", "Cố định góc quay chuẩn", "Tìm 1 vị trí sáng nhất tại tiệm, đánh dấu chân máy để lần sau đặt 30 giây là xong."],
    ["TUẦN 02", "Quay 3 bài cảnh làm nghề", "Chưa cần lộ mặt nhiều: quay cận tay làm việc kèm lời thuyết minh ngắn gọn."],
    ["TUẦN 03", "Giải đáp 3 vướng mắc thật", "Ngồi trước ống kính trả lời thẳng 3 câu khách hay phân vân về giá và độ bền."],
    ["TUẦN 04", "Đọc số liệu Lưu bài & Zalo", "Xem lại bài nào có lượt Lưu cao nhất để nhân rộng chủ đề đó trong tháng kế tiếp."]
  ];
  for (const [wk, title, desc] of weeks) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 16, px: 28, py: 20, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alPill(r, wk, "#16181C", "#FBBF24");
    const wBox = alFrame(r, { w: 420, wMode: "FIXED", hMode: "HUG" }); alText(wBox, { text: title, font: F_SANS_BD, size: 25, color: C.ink, wMode: "FILL" });
    alText(r, { text: desc, font: F_SANS_RG, size: 22, color: C.muted, wMode: "FILL" });
  }
}

function build_S23(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S23", cat: "D5", slideName: "S23 · Vòng lặp tuần hoàn 3 đỉnh khép kín", crumb: "D5 › VÒNG LẶP 3 NHỊP TỰ NUÔI NHAU", heading: "Vòng quay biến công việc hằng ngày thành nội dung không bao giờ cạn ý" });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 28, mainAlign: "CENTER", crossAlign: "CENTER", w: 620, wMode: "FIXED", hMode: "FILL" });
  const loopSvg = `<svg width="460" height="420" viewBox="0 0 460 420" fill="none"><circle cx="230" cy="215" r="145" stroke="#DFD7C5" stroke-width="4" stroke-dasharray="10 8"/><circle cx="230" cy="70" r="36" fill="#B45309"/><circle cx="360" cy="295" r="36" fill="#16181C"/><circle cx="100" cy="295" r="36" fill="#059669"/><path d="M268 82 Q355 140 364 252" stroke="#B45309" stroke-width="4" stroke-linecap="round"/><path d="M320 318 Q230 370 140 318" stroke="#16181C" stroke-width="4" stroke-linecap="round"/><path d="M96 252 Q105 140 192 82" stroke="#059669" stroke-width="4" stroke-linecap="round"/></svg>`;
  left.appendChild(figma.createNodeFromSvg(loopSvg));
  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [tag, t, d] of [["ĐỈNH 01 · LÀM NGHỀ THẬT", "Ghi lại ca làm việc trong ngày", "Mỗi khách hàng đến mang theo một bài toán thực tế khác nhau."], ["ĐỈNH 02 · CHIA SẺ RÕ CƠ CHẾ", "Đóng gói thành clip 45 giây", "Giải thích vì sao chọn cách xử lý đó để người xem hiểu bản chất."], ["ĐỈNH 03 · KHÁCH MỚI NHẮN HỎI", "Câu hỏi mới lại sinh ra bài tiếp theo", "Tin nhắn Zalo của khách mới chính là đề bài sát nhất cho tuần sau."]]) {
    const c = alFrame(right, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: tag, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(c, { text: t, font: F_SANS_BD, size: 25, color: C.ink, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 21, color: C.muted, wMode: "FILL" });
  }
}

function build_S24(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S24", cat: "D5", slideName: "S24 · Tháp 3 tầng tâm lý SAFE - REAL - RAW", crumb: "D5 › BÓC TÁCH 3 TẦNG TÂM LÝ KHÁCH HÀNG", heading: "Đi xuyên từ câu hỏi xã giao bề nổi xuống đúng nỗi lo thật của người mua", bodyDir: "VERTICAL", bodyGap: 16 });
  const layers = [
    ["TẦNG 1 · BỀ NỔI XÃ GIAO (SAFE)", "Lời khách nói ngoài miệng: “Để chị tham khảo thêm rồi báo lại em nhé.”", C.surface, C.border],
    ["TẦNG 2 · E NGẠI GIẤU KÍN (REAL)", "Điều khách thực sự lo: Sợ làm xong không hợp mặt hoặc phát sinh thêm chi phí phụ.", C.surfaceWarm, C.accent],
    ["TẦNG 3 · THÁO GỠ GỐC TRÊN VIDEO (RAW)", "Cho xem trước bảng giá trọn gói minh bạch và ca thực tế có tình trạng giống hệt họ.", "#ECFDF5", C.goodBd]
  ];
  for (const [lbl, txt, bg, bd] of layers) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg, stroke: bd, strokeWeight: 2, radius: 18, px: 32, py: 24, gap: 28, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const lBox = alFrame(r, { w: 460, wMode: "FIXED", hMode: "HUG" }); alText(lBox, { text: lbl, font: F_MONO_MD, size: 19, color: C.accent, wMode: "FILL" });
    alText(r, { text: txt, font: F_SANS_BD, size: 24, color: C.ink, lh: 140, wMode: "FILL" });
  }
}

function build_S25(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S25", cat: "D5", slideName: "S25 · Tháp lọc khán giả Xem thầm -> Nhắn mua", crumb: "D5 › BA NẤC CHUYỂN ĐỔI NGƯỜI XEM THẦM", heading: "Hành trình từ 100 người xem thầm lặng đến khách nhắn Zalo đặt lịch", bodyDir: "VERTICAL", bodyGap: 16 });
  body.counterAxisAlignItems = "CENTER";
  const tiers = [
    [1744, "90% · KHÁN GIẢ XEM THẦM (LURKER)", "Không bấm thích hay bình luận công khai, nhưng xem kỹ từng chi tiết tay nghề.", C.surface, C.border],
    [1360, "9% · BẤM LƯU BÀI & CHUYỂN TIẾP ZALO", "Copy đường link gửi riêng cho vợ/chồng hoặc đồng nghiệp để bàn bạc.", C.surfaceWarm, C.accent],
    [980, "1% · NHẮN TIN HỎI MUA TRỰC TIẾP", "Đã đủ tin tưởng qua 5–7 video, nhắn thẳng vào Zalo hỏi lịch trống.", "#16181C", "#16181C"]
  ];
  for (const [wPx, head, desc, bg, bd] of tiers) {
    const dark = bg === "#16181C";
    const t = alFrame(body, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: 2, radius: 18, px: 32, py: 18, gap: 6, mainAlign: "CENTER", crossAlign: "CENTER", w: wPx, wMode: "FIXED", hMode: "FILL" });
    alText(t, { text: head, font: F_SANS_BD, size: 24, color: dark ? "#FBBF24" : C.ink, align: "CENTER", wMode: "FILL" });
    alText(t, { text: desc, font: F_SANS_RG, size: 20, color: dark ? "#FFFFFF" : C.muted, align: "CENTER", wMode: "FILL" });
  }
}

function build_S26(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S26", cat: "D5", slideName: "S26 · Công thức toán tử cộng nhân ra kết quả", crumb: "D5 › CÔNG THỨC ĐÓNG GÓI LUẬN ĐIỂM", heading: "Công thức tạo ra một bài chia sẻ chuyên môn vừa dễ làm vừa bền khách", bodyGap: 14 });
  body.counterAxisAlignItems = "CENTER";
  const eq = [
    ["YẾU TỐ 01", "Câu hỏi thật của khách", "Lấy từ sổ tư vấn hằng ngày", false],
    "+",
    ["YẾU TỐ 02", "Cảnh quay tay làm thật", "Ánh sáng sạch, khung tĩnh 5s", false],
    "×",
    ["NHỊP ĐỀU ĐẶN", "3 bài / tuần", "Duy trì nhẹ nhàng không đứt quãng", false],
    "=",
    ["KẾT QUẢ BỀN VỮNG", "Khách tự tìm đến hỏi lịch", "Tin tưởng tay nghề trước khi gặp", true]
  ];
  for (const item of eq) {
    if (typeof item === "string") {
      alPill(body, item, "#16181C", "#FBBF24");
    } else {
      const [tag, t, d, hi] = item;
      const c = alFrame(body, { dir: "VERTICAL", bg: hi ? C.surfaceWarm : C.surface, stroke: hi ? C.accent : C.border, strokeWeight: hi ? 2.5 : 1.5, radius: 20, p: 24, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
      alText(c, { text: tag, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
      alText(c, { text: t, font: F_SANS_BD, size: 25, color: C.ink, lh: 125, wMode: "FILL" });
      alText(c, { text: d, font: F_SANS_RG, size: 20, color: C.muted, lh: 140, wMode: "FILL" });
    }
  }
}

function build_S27(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S27", cat: "D6", slideName: "S27 · Lưới 100 chấm tỷ lệ 90-9-1", crumb: "D6 › BẰNG CHỨNG TỶ LỆ 100 CHẤM", heading: "Cơ cấu thật trong 100 người xem một bài chuyên môn trên mạng xã hội" });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 28, mainAlign: "CENTER", crossAlign: "CENTER", w: 600, wMode: "FIXED", hMode: "FILL" });
  let circles = "";
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), c = i % 10;
    const fill = i === 99 ? "#059669" : (i >= 90 ? "#B45309" : "#D6D3CD");
    circles += `<circle cx="${30 + c * 42}" cy="${30 + r * 42}" r="14" fill="${fill}"/>`;
  }
  left.appendChild(figma.createNodeFromSvg(`<svg width="438" height="438" viewBox="0 0 438 438" fill="none">${circles}</svg>`));
  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [num, head, desc, col] of [["90", "Người xem thầm lặng (Chấm xám)", "Họ xem hết video lúc tối muộn nhưng không bao giờ để lại bình luận công khai.", C.muted], ["09", "Người bấm Lưu & Gửi Zalo riêng (Chấm vàng)", "Âm thầm lưu làm cẩm nang hoặc gửi sang khung chat gia đình để hỏi ý kiến.", C.accent], ["01", "Người nhắn tin đặt lịch ngay (Chấm xanh)", "Đúng thời điểm phát sinh nhu cầu nên chủ động gọi thẳng không mặc cả.", C.good]]) {
    const c = alFrame(right, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 22, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: num, font: F_HERO_NM, size: 58, color: col, wMode: "HUG" });
    const st = alFrame(c, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(st, { text: head, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(st, { text: desc, font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
  }
}

function build_S28(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S28", cat: "D6", slideName: "S28 · Thanh tỷ trọng 20/80 và vòng tròn Donut", crumb: "D6 › TỶ TRỌNG THỜI LƯỢNG HÌNH ẢNH 20 / 80", heading: "Phân bổ thời lượng đỡ áp lực lên hình: 20% xuất hiện mặt – 80% cảnh làm việc" });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 32, mainAlign: "CENTER", crossAlign: "CENTER", gap: 16, w: 580, wMode: "FIXED", hMode: "FILL" });
  const donutSvg = `<svg width="320" height="320" viewBox="0 0 320 320" fill="none"><circle cx="160" cy="160" r="115" stroke="#B45309" stroke-width="38"/><circle cx="160" cy="160" r="115" stroke="#16181C" stroke-width="38" stroke-dasharray="145 725" transform="rotate(-90 160 160)"/></svg>`;
  left.appendChild(figma.createNodeFromSvg(donutSvg));
  alText(left, { text: "Đen 20% Lộ mặt · Vàng đồng 80% Tay nghề", font: F_MONO_MD, size: 17, color: C.ink, wMode: "HUG" });
  const right = alFrame(body, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  for (const [pct, title, desc, hi] of [["20% ĐẦU BÀI (5–7 GIÂY)", "Xuất hiện gương mặt chào ngắn & nêu câu hỏi", "Giúp người xem nhận ra chủ tiệm là người thật, tạo thiện cảm ban đầu mà không cần đứng nói dài.", false], ["80% THÂN BÀI (25–40 GIÂY)", "Lót cảnh đôi tay làm nghề, sổ sách, sản phẩm cận cảnh", "Giọng anh chị vẫn đọc đều bên dưới trong khi màn hình chiếu cận cảnh từng thao tác thực tế.", true]]) {
    const c = alFrame(right, { dir: "VERTICAL", bg: hi ? C.surfaceWarm : C.surface, stroke: hi ? C.accent : C.border, strokeWeight: 2, radius: 20, p: 32, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: pct, font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
    alText(c, { text: title, font: F_DISP_BD, size: 34, color: C.ink, lh: 120, wMode: "FILL" });
    alText(c, { text: desc, font: F_SANS_RG, size: 22, color: C.muted, lh: 145, wMode: "FILL" });
  }
}

function build_S29(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S29", cat: "D6", slideName: "S29 · Bảng 3 chỉ số KPI thực chứng so với nền cũ", crumb: "D6 › BA CHỈ SỐ ĐO LƯỜNG SỨC KHỎE BÀI ĐĂNG", heading: "Ba con số cần theo dõi sau khi chuyển sang cách quay tĩnh rõ nghề" });
  const kpis = [
    ["3.4×", "TỶ LỆ XEM HẾT BÀI", "+240% so với mặt bằng cũ", "Nhờ cắt bỏ câu chào rườm rà và đổi góc cảnh tĩnh mỗi 5 giây."],
    ["9.2%", "LƯỢT LƯU & CHIA SẺ ZALO", "Vượt mốc chuẩn 3% của ngành", "Bài có bảng so sánh rõ ràng nên khách lưu lại để đối chiếu khi cần mua."],
    ["18 tin", "TIN NHẮN HỎI LỊCH / TUẦN", "Đều đặn từ kênh tự nhiên", "Khách nhắn vào đã hiểu sẵn quy trình và mức giá, trao đổi rất gọn."]
  ];
  for (const [val, lbl, delta, reason] of kpis) {
    const c = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 22, p: 32, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const top = alFrame(c, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
    alText(top, { text: lbl, font: F_MONO_MD, size: 18, color: C.muted, wMode: "HUG" });
    alText(top, { text: val, font: F_HERO_NM, size: 92, color: C.accent, lh: 98, wMode: "HUG" });
    alPill(top, "▲ " + delta, C.goodBg, C.good, C.goodBd);
    alDivider(c);
    alText(c, { text: reason, font: F_SANS_RG, size: 21, color: C.ink, lh: 145, wMode: "FILL" });
  }
}

function build_S30(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S30", cat: "D6", slideName: "S30 · Hồ sơ học viên thực tế Trước và Sau", crumb: "D6 › HỒ SƠ THỰC TẾ NGƯỜI LÀM NGHỀ", heading: "Câu chuyện tiệm trà & gốm thủ công: Giữ nguyên nhịp tiệm, đổi cách đặt máy" });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, radius: 22, p: 34, mainAlign: "SPACE_BETWEEN", w: 620, wMode: "FIXED", hMode: "FILL" });
  const lt = alFrame(left, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  alPill(lt, "HỒ SƠ TÌNH HUỐNG THẬT", "#FFFFFF", C.accent, C.accent);
  alText(lt, { text: "Chủ tiệm ngại đứng nói dài trước ống kính", font: F_DISP_BD, size: 38, color: C.ink, lh: 120, wMode: "FILL" });
  alText(lt, { text: "Trước đây mỗi lần quay mất 2 tiếng vì cố học thuộc kịch bản dài, ánh đèn trần trắng xóa làm men gốm mất hết độ ấm.", font: F_SANS_RG, size: 22, color: C.muted, lh: 145, wMode: "FILL" });
  alText(left, { text: "Thời gian áp dụng: 3 tuần liên tục", font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
  const right = alFrame(body, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const cmp = alFrame(right, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const bOld = alFrame(cmp, { dir: "VERTICAL", bg: C.badBg, stroke: C.badBd, radius: 18, p: 26, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(bOld, { text: "× NỀN CŨ (10 BÀI ĐẦU)", font: F_MONO_MD, size: 17, color: C.bad, wMode: "HUG" });
  alText(bOld, { text: "Trung bình 280 lượt xem · 02 lượt lưu · Quay rất căng thẳng", font: F_SANS_BD, size: 25, color: C.ink, lh: 135, wMode: "FILL" });
  const bNew = alFrame(cmp, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, radius: 18, p: 26, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(bNew, { text: "✓ SAU KHI ĐỔI GÓC TĨNH 45°", font: F_MONO_MD, size: 17, color: C.good, wMode: "HUG" });
  alText(bNew, { text: "Trung bình 3.800 lượt xem · 94 lượt lưu · 15 phút quay xong 1 bài", font: F_SANS_BD, size: 25, color: C.ink, lh: 135, wMode: "FILL" });
  const keep = alFrame(right, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 8, wMode: "FILL", hMode: "HUG" });
  alText(keep, { text: "2 VIỆC DUY TRÌ TIẾP THEO: (1) Giữ cố định khung giờ nắng 9h sáng cạnh cửa sổ · (2) Cuối mỗi clip gắn 1 câu giải đáp cách bảo quản đồ gốm.", font: F_SANS_RG, size: 21, color: C.ink, lh: 142, wMode: "FILL" });
}
