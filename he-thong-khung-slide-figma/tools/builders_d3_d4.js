// Bộ dựng Auto Layout chuẩn cho Danh mục D3 (S12..S15) & Danh mục D4 (S16..S20)

function build_S12(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S12", cat: "D3", slideName: "S12 · Tạp chí trái neo luận điểm - phải chia mục", crumb: "D3 › GIẢI THÍCH BỐ CỤC TẠP CHÍ", heading: "Ba lý do khách hàng xem hết video dù người nói không hoạt ngôn" });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, radius: 22, p: 36, mainAlign: "SPACE_BETWEEN", w: 580, wMode: "FIXED", hMode: "FILL" });
  const lt = alFrame(left, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  alPill(lt, "LUẬN ĐIỂM NEO TRÁI", "#FFFFFF", C.accent, C.accent);
  alText(lt, { text: "Sự rõ ràng luôn thắng sự lưu loát bóng bẩy.", font: F_DISP_BD, size: 40, color: C.ink, lh: 120, wMode: "FILL" });
  alText(lt, { text: "Người mua dịch vụ cần biết quy trình thực tế diễn ra thế nào hơn là nghe những lời hứa hẹn chung chung.", font: F_SANS_RG, size: 22, color: C.muted, lh: 145, wMode: "FILL" });
  alText(left, { text: "40–140 từ · Thoáng mắt", font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [k, t, d] of [["01", "Mở bài bằng tình huống thật", "Nhắc đúng vướng mắc khách vừa hỏi sáng nay tại cửa hàng để người xem thấy bóng dáng mình."], ["02", "Đưa bằng chứng trên bàn làm việc", "Quay cận cảnh sổ ghi chép, mẫu vật liệu hoặc màn hình đo đạc thay vì chỉ ngồi nói suông."], ["03", "Nói rõ giới hạn của phương án", "Chỉ rõ trường hợp nào nên làm, trường hợp nào không nên làm giúp tăng độ tin cậy."]]) {
    const c = alFrame(right, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 20, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: k, font: F_MONO_MD, size: 26, color: C.accent, wMode: "HUG" });
    const st = alFrame(c, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(st, { text: t, font: F_SANS_BD, size: 25, color: C.ink, wMode: "FILL" });
    alText(st, { text: d, font: F_SANS_RG, size: 21, color: C.muted, lh: 142, wMode: "FILL" });
  }
}

function build_S13(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S13", cat: "D3", slideName: "S13 · Lưới Bento bất đối xứng 4 ô", crumb: "D3 › BENTO BẤT ĐỐI XỨNG 4 Ô", heading: "Bốn yếu tố giữ khung hình sạch sẽ ngay trong phòng làm việc nhỏ" });
  const mainCard = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 22, p: 36, mainAlign: "SPACE_BETWEEN", w: 660, wMode: "FIXED", hMode: "FILL" });
  const mt = alFrame(mainCard, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  alPill(mt, "Ô TRỌNG TÂM 01", "#27272A", "#FBBF24", "#F59E0B");
  alText(mt, { text: "Lùi ghế cách tường tối thiểu 1.2 mét", font: F_DISP_BD, size: 42, color: "#FFFFFF", lh: 118, wMode: "FILL" });
  alText(mt, { text: "Khoảng cách giữa lưng người ngồi và bức tường phía sau giúp hậu cảnh dịu nhẹ, không tạo bóng đen sát vai.", font: F_SANS_RG, size: 22, color: "#D4D4D8", lh: 148, wMode: "FILL" });
  alText(mainCard, { text: "★ Thay đổi 80% chất lượng hình", font: F_MONO_MD, size: 18, color: "#FBBF24", wMode: "HUG" });
  const rightCol = alFrame(body, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const topRow = alFrame(rightCol, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  for (const [b, t, d] of [["Ô 02 · MẶT BÀN", "Chỉ giữ tối đa 3 món đồ", "Cất hết dây sạc, giấy vụn và chai nhựa ra ngoài rìa khung máy."], ["Ô 03 · ỐNG KÍNH", "Lau sạch cụm camera sau", "Một vết vân tay mờ làm ánh đèn cửa sổ bị nhòe trắng cả màn hình."]]) {
    const c = alFrame(topRow, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 26, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: b, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(c, { text: t, font: F_SANS_BD, size: 26, color: C.ink, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 21, color: C.muted, lh: 142, wMode: "FILL" });
  }
  const botCard = alFrame(rightCol, { dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, radius: 20, p: 26, gap: 8, mainAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(botCard, { text: "Ô 04 · KHÓA NÉT & SÁNG (AE/AF LOCK)", font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
  alText(botCard, { text: "Nhấn giữ 2 giây vào vùng gương mặt trên màn hình để độ sáng không chớp nháy khi đưa tay lên giải thích.", font: F_SANS_BD, size: 22, color: C.ink, lh: 140, wMode: "FILL" });
}

function build_S14(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S14", cat: "D3", slideName: "S14 · Hai khối Nguyên nhân - Hệ quả nối cung", crumb: "D3 › CƠ CHẾ NGUYÊN NHÂN ⇒ HỆ QUẢ", heading: "Vì sao đặt máy thấp dưới cằm làm giảm cảm giác tin cậy khi tư vấn" });
  body.counterAxisAlignItems = "CENTER";
  const left = alFrame(body, { dir: "VERTICAL", bg: C.badBg, stroke: C.badBd, radius: 22, p: 36, gap: 16, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(left, "NGUYÊN NHÂN VẬT LÝ", "#FEE2E2", C.bad, C.badBd);
  alText(left, { text: "Dựng điện thoại tựa vào cốc nước thấp trên mặt bàn", font: F_DISP_BD, size: 36, color: C.ink, lh: 122, wMode: "FILL" });
  alText(left, { text: "Ống kính ngước từ dưới lên khiến phần trần nhà và đèn tuýp chiếm nửa trên màn hình, người nói phải cúi gập cổ nhìn xuống.", font: F_SANS_RG, size: 22, color: C.muted, lh: 145, wMode: "FILL" });
  const arr = figma.createNodeFromSvg(`<svg width="64" height="44" viewBox="0 0 64 44" fill="none"><path d="M6 22 H52 M38 8 L54 22 L38 36" stroke="#B45309" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  body.appendChild(arr);
  const right = alFrame(body, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, radius: 22, p: 36, gap: 16, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(right, "CÁCH CHỈNH & HỆ QUẢ ĐÚNG", "#D1FAE5", C.good, C.goodBd);
  alText(right, { text: "Nâng chân máy ngang tầm mắt · Giọng mở thoáng và ngang hàng", font: F_DISP_BD, size: 36, color: C.ink, lh: 122, wMode: "FILL" });
  alText(right, { text: "Cổ thẳng tự nhiên giúp hơi thở đầy đặn, ánh mắt nhìn ngang như đang ngồi đối diện trực tiếp với khách qua bàn trà.", font: F_SANS_RG, size: 22, color: C.muted, lh: 145, wMode: "FILL" });
}

function build_S15(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S15", cat: "D3", slideName: "S15 · Bảng thông số & Cẩm nang bắt lỗi", crumb: "D3 › BẢNG THÔNG SỐ & BẮT LỖI", heading: "Bốn thông số điện thoại cần kiểm tra một lần trước mọi buổi quay", bodyDir: "VERTICAL", bodyGap: 12 });
  const head = alFrame(body, { dir: "HORIZONTAL", bg: "#16181C", radius: 14, px: 24, py: 14, gap: 20, wMode: "FILL", hMode: "HUG" });
  for (const [lbl, w] of [["HẠNG MỤC CÀI ĐẶT", 380], ["LỖI HAY GẶP", 580], ["MỨC CHUẨN KHUYẾN NGHỊ", 0]]) {
    alText(head, { text: lbl, font: F_MONO_MD, size: 17, color: "#FBBF24", wMode: w ? "HUG" : "FILL" });
  }
  const rows = [
    ["Độ phân giải & Khung hình", "Để 60fps trong phòng thiếu sáng làm hình bị tối và hạt", "4K · 30fps (thu sáng tốt, tệp nhẹ dễ dựng)"],
    ["Tiêu cự ống kính chính", "Quay góc siêu rộng 0.5x làm méo gương mặt ở rìa", "Ống 1x cho cảnh trung · Ống 2x cho cảnh cận tay"],
    ["Chế độ màu HDR", "Bật HDR làm mặt bị cháy trắng khi đăng lên mạng", "Tắt Video HDR trong Cài đặt Camera để giữ màu da thật"],
    ["Âm thanh thu thoại", "Đặt điện thoại xa 2 mét thu toàn tiếng vang phòng", "Gắn mic cài áo cách cổ áo 15cm, mức âm -12dB đến -6dB"]
  ];
  for (const [c1, c2, c3] of rows) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 14, px: 24, py: 18, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const b1 = alFrame(r, { w: 360, wMode: "FIXED", hMode: "HUG" }); alText(b1, { text: c1, font: F_SANS_BD, size: 22, color: C.ink, wMode: "FILL" });
    const b2 = alFrame(r, { w: 560, wMode: "FIXED", hMode: "HUG" }); alText(b2, { text: "× " + c2, font: F_SANS_RG, size: 21, color: C.bad, wMode: "FILL" });
    alText(r, { text: "✓ " + c3, font: F_SANS_BD, size: 21, color: C.good, wMode: "FILL" });
  }
}

function build_S16(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S16", cat: "D4", slideName: "S16 · Đối chiếu 2 cột Sai x và Đúng v", crumb: "D4 › ĐỐI CHIẾU HAI CỘT TRỰC DIỆN", heading: "So sánh thói quen đọc kịch bản thuộc lòng và nói từ gạch đầu dòng" });
  const cols = [
    ["× THÓI QUEN CŨ · ĐỌC THUỘC LÒNG TỪNG CHỮ", C.badBg, C.badBd, C.bad, ["Mắt đảo liên tục lên màn hình nhắc chữ khiến ánh nhìn thiếu tự nhiên.", "Quên 1 từ ở giữa câu là khựng lại, phải bấm quay lại từ đầu rất mệt.", "Giọng đều đều như đọc văn bản hành chính, thiếu nhịp nhấn cảm xúc."]],
    ["✓ CÁCH LÀM ĐÚNG · DÁN 3 TỪ KHÓA CẠNH ỐNG KÍNH", C.goodBg, C.goodBd, C.good, ["Viết 3 gạch đầu dòng to bằng bút dạ lên tờ giấy nhớ dán sát cụm camera.", "Nói bằng đúng từ ngữ hằng ngày vẫn giải thích cho khách ngồi trước mặt.", "Giữ lại những nhịp nghỉ lấy hơi ngắn giúp lời nói chân thật, dễ nghe."]]
  ];
  for (const [head, bg, bd, col, items] of cols) {
    const c = alFrame(body, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: 2, radius: 22, p: 32, gap: 18, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: head, font: F_SANS_BD, size: 25, color: col, wMode: "FILL" });
    const stack = alFrame(c, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "FILL" });
    for (const it of items) {
      const row = alFrame(stack, { dir: "HORIZONTAL", bg: "#FFFFFF", radius: 14, p: 20, wMode: "FILL", hMode: "FILL", crossAlign: "CENTER" });
      alText(row, { text: it, font: F_SANS_RG, size: 22, color: C.ink, lh: 142, wMode: "FILL" });
    }
  }
}

function build_S17(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S17", cat: "D4", slideName: "S17 · Chuyển hóa Trước -> Cầu nối -> Sau", crumb: "D4 › CHUYỂN HÓA TRƯỚC ⇒ THAO TÁC ⇒ SAU", heading: "Đổi đúng một thao tác mở bài giúp giữ chân người xem qua 3 giây đầu" });
  body.counterAxisAlignItems = "CENTER";
  const b1 = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 30, gap: 14, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(b1, "TRƯỚC KHI SỬA", "#FEE2E2", C.bad, C.badBd);
  alText(b1, { text: "“Xin chào mọi người, hôm nay mình xin chia sẻ về...”", font: F_DISP_IT, size: 32, color: C.ink, lh: 128, wMode: "FILL" });
  alText(b1, { text: "Mất 6 giây đầu cho lời chào xã giao, 70% người lạ lướt qua vì chưa thấy liên quan tới họ.", font: F_SANS_RG, size: 21, color: C.muted, lh: 145, wMode: "FILL" });

  const mid = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 20, p: 26, gap: 12, mainAlign: "CENTER", crossAlign: "CENTER", w: 340, wMode: "FIXED", hMode: "FILL" });
  alPill(mid, "1 THAO TÁC ĐỔI", "#F59E0B", "#16181C");
  alText(mid, { text: "Cắt bỏ câu chào → Đặt câu hỏi của khách lên giây 01", font: F_SANS_BD, size: 24, color: "#FFFFFF", lh: 135, align: "CENTER", wMode: "FILL" });

  const b2 = alFrame(body, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, strokeWeight: 2, radius: 20, p: 30, gap: 14, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alPill(b2, "SAU KHI SỬA", "#D1FAE5", C.good, C.goodBd);
  alText(b2, { text: "“Vì sao phòng khách rộng 25m² lắp đèn chùm vẫn bị tối góc sofa?”", font: F_DISP_BD, size: 32, color: C.ink, lh: 125, wMode: "FILL" });
  alText(b2, { text: "Chạm trúng vướng mắc cụ thể ngay câu đầu tiên, người đang làm nhà lập tức dừng lại nghe tiếp.", font: F_SANS_RG, size: 21, color: C.ink, lh: 145, wMode: "FILL" });
}

function build_S18(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S18", cat: "D4", slideName: "S18 · Bảng đối chiếu đa tiêu chí ngang HAY", crumb: "D4 › ĐỐI CHIẾU ĐA TIÊU CHÍ NGANG", heading: "Chọn quay một máy liền mạch hay quay hai góc máy cắt đan xen?", bodyDir: "VERTICAL", bodyGap: 14 });
  const rows = [
    ["Thời gian chuẩn bị", "Quay 1 máy cố định: Mất 5 phút dựng chân máy, bấm nói luôn", "HAY", "Quay 2 máy (Chính + Cận): Mất 15 phút căn góc và đồng bộ tiếng"],
    ["Cảm giác người xem", "Gần gũi, tập trung trọn vẹn vào lập luận và biểu cảm gương mặt", "HAY", "Sinh động, che được nhịp cắt vấp cực mượt nhờ góc máy phụ"],
    ["Khi nào nên dùng?", "Bài chia sẻ góc nhìn ngắn dưới 60 giây hoặc trả lời bình luận", "HAY", "Bài hướng dẫn tay nghề dài 2–4 phút có thao tác trên vật mẫu"]
  ];
  for (const [crit, left, joiner, right] of rows) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, px: 24, py: 20, gap: 18, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const c0 = alFrame(r, { w: 260, wMode: "FIXED", hMode: "HUG" }); alText(c0, { text: crit, font: F_MONO_MD, size: 19, color: C.accent, wMode: "FILL" });
    const c1 = alFrame(r, { bg: "#FFFFFF", stroke: C.border, radius: 12, p: 18, wMode: "FILL", hMode: "FILL", mainAlign: "CENTER" }); alText(c1, { text: left, font: F_SANS_RG, size: 21, color: C.ink, lh: 138, wMode: "FILL" });
    alPill(r, joiner, C.surfaceWarm, C.accent, C.accent);
    const c2 = alFrame(r, { bg: "#FFFFFF", stroke: C.border, radius: 12, p: 18, wMode: "FILL", hMode: "FILL", mainAlign: "CENTER" }); alText(c2, { text: right, font: F_SANS_RG, size: 21, color: C.ink, lh: 138, wMode: "FILL" });
  }
}

function build_S19(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S19", cat: "D4", slideName: "S19 · Ma trận tư duy 2x2", crumb: "D4 › MA TRẬN PHÂN LOẠI 2×2", heading: "Ma trận chọn chủ đề quay mỗi tuần: Dễ quay × Sát nhu cầu mua thật", bodyDir: "VERTICAL", bodyGap: 18 });
  const r1 = alFrame(body, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const r2 = alFrame(body, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const quads = [
    [r1, "GÓC I · ƯU TIÊN SỐ 1 (LÀM NGAY)", "Dễ quay tại bàn + Khách đang cần hỏi mua", "Giải đáp báo giá, so sánh 2 loại vật liệu sẵn có, lưu ý trước khi đặt lịch.", C.surfaceWarm, C.accent],
    [r1, "GÓC II · ĐẦU TƯ ĐỊNH KỲ (1 BÀI/THÁNG)", "Tốn công ghi hình + Giá trị thuyết phục cao", "Hành trình hoàn thiện trọn gói 1 công trình từ lúc khảo sát đến bàn giao.", C.goodBg, C.goodBd],
    [r2, "GÓC III · LÀM ẤM KÊNH NHẸ NHÀNG", "Dễ quay nhanh + Gắn kết đời thường", "Hậu trường chuẩn bị dụng cụ buổi sáng, câu chuyện nhỏ với học viên.", C.surface, C.border],
    [r2, "GÓC IV · CẮT BỎ ĐỂ ĐỠ MỆT", "Dàn dựng phức tạp + Xa rời dịch vụ chính", "Tiểu phẩm hài theo trào lưu mạng tốn cả buổi tập diễn nhưng khách không nhớ nghề.", C.badBg, C.badBd]
  ];
  for (const [parentRow, tag, title, desc, bg, bd] of quads) {
    const q = alFrame(parentRow, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: 2, radius: 18, p: 24, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(q, { text: tag, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(q, { text: title, font: F_SANS_BD, size: 25, color: C.ink, wMode: "FILL" });
    alText(q, { text: desc, font: F_SANS_RG, size: 20, color: C.muted, lh: 140, wMode: "FILL" });
  }
}

function build_S20(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S20", cat: "D4", slideName: "S20 · Phổ thang độ lệch A <-> B", crumb: "D4 › PHỔ THANG CÂN BẰNG HAI THÁI CỰC", heading: "Điểm cân bằng bền vững giữa quay xuề xòa và cầu toàn quá mức" });
  const items = [
    ["THÁI CỰC A · QUÁ XUỀ XOÀ", "Quay tối mù, tiếng ồn ngoài đường át cả giọng nói khiến dịch vụ giá cao bị nhìn rẻ đi.", C.badBg, C.badBd, false],
    ["★ ĐIỂM VỪA SỨC · RÕ SÁNG & RÕ TIẾNG", "Ánh sáng cửa sổ sạch, âm thanh rõ chữ, lên bài đều đặn 3 clip mỗi tuần suốt cả năm không đuối sức.", C.surfaceWarm, C.accent, true],
    ["THÁI CỰC B · QUÁ CẦU TOÀN", "Mua 4 đèn lớn, chỉnh từng chữ suốt 5 ngày mới xong 1 clip nên chỉ làm được 2 tuần là bỏ cuộc.", C.badBg, C.badBd, false]
  ];
  for (const [tag, desc, bg, bd, win] of items) {
    const c = alFrame(body, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: win ? 3 : 1.5, radius: 22, p: 32, gap: 16, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alPill(c, tag, win ? C.accent : "#FFFFFF", win ? "#FFFFFF" : C.ink, bd);
    alText(c, { text: desc, font: win ? F_SANS_BD : F_SANS_RG, size: win ? 25 : 22, color: C.ink, lh: 145, wMode: "FILL" });
  }
}
