// Bộ dựng Auto Layout cho 3 khung D7 còn lại (S32, S34, S45) & Danh mục D8 (S35, S36, S37)

function build_S32(sl, imgs) {
  const { body } = createAutoSlideStage(sl, { code: "S32", cat: "D7", slideName: "S32 · Lưới Storyboard 9 cảnh 3x3", crumb: "D7 › LƯỚI STORYBOARD 9 CẢNH THEO NHẠC", ratioSpec: "LƯỚI 3×3 + MẠCH 3 HỒI", heading: "Bố cục 9 cảnh ngắn 4 giây kể trọn một buổi đón khách tại tiệm" });
  const gridWrap = alFrame(body, { dir: "VERTICAL", gap: 12, w: 1080, wMode: "FIXED", hMode: "FILL" });
  const labels = ["01 · Cửa tiệm", "02 · Mở rèm nắng", "03 · Bày dụng cụ", "04 · Đón khách", "05 · Tư vấn sổ", "06 · Cận đôi tay", "07 · Chi tiết mẫu", "08 · Kiểm tra kỹ", "09 · Bàn giao"];
  for (let r = 0; r < 3; r++) {
    const row = alFrame(gridWrap, { dir: "HORIZONTAL", gap: 12, wMode: "FILL", hMode: "FILL" });
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      alPhotoFrame(row, { imgKey: "img" + ((idx % 8) + 1), ratioLabel: labels[idx], radius: 12, wMode: "FILL", hMode: "FILL" }, imgs);
    }
  }
  const side = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [act, desc] of [["HỒI 1 · CẢNH 01–03 (MỞ KHÔNG GIAN)", "Giới thiệu bối cảnh sạch sáng lúc đầu giờ sáng, chưa cần lời thoại."], ["HỒI 2 · CẢNH 04–07 (THAO TÁC CHÍNH)", "Đan xen góc trung thấy người và góc cận ống 2x thấy rõ tay nghề."], ["HỒI 3 · CẢNH 08–09 (ĐIỂM ĐẬU NIỀM TIN)", "Khép lại bằng thành phẩm hoàn thiện và nụ cười gật đầu nhẹ nhàng."]]) {
    const box = alFrame(side, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 8, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(box, { text: act, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(box, { text: desc, font: F_SANS_RG, size: 21, color: C.ink, lh: 142, wMode: "FILL" });
  }
}

function build_S34(sl, imgs) {
  const { body } = createAutoSlideStage(sl, { code: "S34", cat: "D7", slideName: "S34 · Màn hình thao tác thực tế kèm Callout 1-2-3", crumb: "D7 › HƯỚNG DẪN THAO TÁC MÀN HÌNH ① ② ③", ratioSpec: "MÀN HÌNH + 3 ĐIỂM BẤM", heading: "Ba vị trí bấm trên màn hình Camera điện thoại trước khi ghi hình" });
  const screenWrap = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 22, p: 20, gap: 12, w: 980, wMode: "FIXED", hMode: "FILL" });
  alPhotoFrame(screenWrap, { imgKey: "img4", ratioLabel: "GIAO DIỆN CAMERA · ĐIỂM ① LƯỚI 3×3 · ĐIỂM ② ỐNG 2X · ĐIỂM ③ KHÓA AE/AF", radius: 14, wMode: "FILL", hMode: "FILL" }, imgs);
  const steps = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [n, t, d] of [["① BẬT ĐƯỜNG LƯỚI (GRID)", "Canh thẳng mép tường", "Giúp đường chân trời và cạnh bàn không bị nghiêng lệch khi đặt máy."], ["② CHỌN TIÊU CỰ 1X HOẶC 2X", "Tránh góc 0.5x gây méo hình", "Bấm đúng nút 2x khi quay cận sản phẩm trên bàn để xóa phông nhẹ tự nhiên."], ["③ NHẤN GIỮ 2 GIÂY (AE/AF LOCK)", "Khóa cố định nét và độ sáng", "Hiện chữ Khóa AE/AF màu vàng trên đỉnh màn hình là bắt đầu nói yên tâm."]]) {
    const c = alFrame(steps, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: n, font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
    alText(c, { text: t, font: F_SANS_BD, size: 25, color: C.ink, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
  }
}

function build_S45(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S45", cat: "D7", slideName: "S45 · 3 Thẻ hình vẽ minh họa trực quan & giải nghĩa", crumb: "D7 › BA HÌNH MINH HỌA VECTOR + GIẢI NGHĨA AUTO LAYOUT", ratioSpec: "3 × MINH HỌA VECTOR", heading: "Ba lớp tạo chiều sâu thị giác cho bất kỳ góc quay nhỏ nào" });
  const cards = [
    ["LỚP 01 · TIỀN CẢNH MỜ NHẸ", "Đặt một nhành cây nhỏ hoặc tách trà ở rìa gần ống kính để tạo cảm giác nhìn qua không gian thật.", `<svg width="460" height="240" viewBox="0 0 460 240" fill="none"><rect width="460" height="240" rx="14" fill="#FFFFFF"/><circle cx="95" cy="175" r="52" fill="#FDE68A" stroke="#B45309" stroke-width="3"/><circle cx="250" cy="115" r="34" fill="#E5E0D5"/><rect x="330" y="55" width="90" height="130" rx="8" fill="#F4F2EC"/></svg>`],
    ["LỚP 02 · CHỦ THỂ RÕ NÉT", "Người nói ngồi tại đường chia 1/3 khung hình, đón nguồn sáng chính xiên 45 độ từ bên cạnh.", `<svg width="460" height="240" viewBox="0 0 460 240" fill="none"><rect width="460" height="240" rx="14" fill="#FFFFFF"/><line x1="153" y1="16" x2="153" y2="224" stroke="#DFD7C5" stroke-width="2" stroke-dasharray="6 6"/><line x1="306" y1="16" x2="306" y2="224" stroke="#DFD7C5" stroke-width="2" stroke-dasharray="6 6"/><circle cx="230" cy="96" r="38" fill="#16181C"/><path d="M168 205 Q230 145 292 205" fill="#16181C"/></svg>`],
    ["LỚP 03 · HẬU CẢNH CÓ KHOẢNG LÙI", "Giữ khoảng cách từ lưng đến kệ sách tối thiểu 1.2 mét kèm một ánh đèn vàng ấm dịu nhẹ.", `<svg width="460" height="240" viewBox="0 0 460 240" fill="none"><rect width="460" height="240" rx="14" fill="#FFFFFF"/><rect x="50" y="42" width="360" height="156" rx="12" fill="#FBF8F1" stroke="#DFD7C5" stroke-width="3"/><circle cx="350" cy="88" r="24" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/><path d="M90 160 H260" stroke="#B45309" stroke-width="4" stroke-linecap="round"/></svg>`]
  ];
  for (const [tag, desc, svg] of cards) {
    const c = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 24, gap: 16, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const imgBox = alFrame(c, { dir: "HORIZONTAL", mainAlign: "CENTER", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
    imgBox.appendChild(figma.createNodeFromSvg(svg));
    const txt = alFrame(c, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
    alText(txt, { text: tag, font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
    alText(txt, { text: desc, font: F_SANS_RG, size: 21, color: C.ink, lh: 145, wMode: "FILL" });
  }
}

function build_S35(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S35", cat: "D8", slideName: "S35 · Sổ biên lai kiểm tra trước khi quay", crumb: "D8 › SỔ BIÊN LAI RÀ SOÁT 4 BƯỚC", heading: "Phiếu kiểm tra 30 giây trước khi bấm nút quay chính thức", bodyDir: "VERTICAL", bodyGap: 14 });
  const checks = [
    ["01", "Lau sạch cụm ống kính bằng vạt áo mềm", "Đèn trần và cửa sổ không còn vệt lóa mờ"],
    ["02", "Bật chế độ Không làm phiền (Do Not Disturb)", "Tránh cuộc gọi đến làm đứt mạch đang nói"],
    ["03", "Nhấn giữ khóa nét & sáng AE/AF trên gương mặt", "Độ sáng đứng yên không chớp nháy"],
    ["04", "Thu thử 5 giây đầu rồi mở nghe lại bằng tai", "Đảm bảo mic cài áo đã nhận tín hiệu rõ chữ"]
  ];
  for (const [n, head, spec] of checks) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 16, px: 28, py: 20, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alPill(r, "✓ " + n, C.goodBg, C.good, C.goodBd);
    alText(r, { text: head, font: F_SANS_BD, size: 25, color: C.ink, wMode: "FILL" });
    alPill(r, spec, "#FFFFFF", C.muted, C.border);
  }
}

function build_S36(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S36", cat: "D8", slideName: "S36 · Khung kịch bản mẫu 7 câu áp dụng ngay", crumb: "D8 › KHUNG KỊCH BẢN MẪU 7 CÂU CÓ MỐC GIÂY", heading: "Mẫu kịch bản 45 giây giải đáp câu hỏi khách hàng ngay tại bàn", bodyDir: "VERTICAL", bodyGap: 8 });
  const lines = [
    ["CÂU 1 · 0–4s", "TRUNG 1X", "“Sáng nay có chị khách hỏi mình: Phòng nhỏ 15m² có nên lát gạch tối màu không?”"],
    ["CÂU 2 · 4–10s", "CẬN MẪU", "“Nhiều người thích màu xám đậm vì nhìn sang trọng giống quán cà phê.”"],
    ["CÂU 3 · 10–17s", "CẬN TAY", "“Nhưng khi đưa vào phòng thiếu cửa sổ, nền tối sẽ hút sáng làm phòng hẹp đi.”"],
    ["CÂU 4 · 17–25s", "ĐỐI CHIẾU", "“Anh chị nhìn thử hai viên mẫu đặt cạnh nhau dưới cùng một ánh đèn tự nhiên này.”"],
    ["CÂU 5 · 25–33s", "CHI TIẾT", "“Tông kem ấm vân mờ vừa giữ được độ sạch, vừa giúp phòng thoáng rộng hơn hẳn.”"],
    ["CÂU 6 · 33–40s", "TRUNG 1X", "“Chỉ nên dùng gạch đậm làm điểm nhấn nhỏ ở khu vực ban công có nắng trời.”"],
    ["CÂU 7 · 40–45s", "KẾT TĨNH", "“Anh chị đang phân vân màu gạch cho phòng nào cứ chụp ảnh góc phòng mình xem giúp nhé.”"]
  ];
  for (const [sec, shot, line] of lines) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 12, px: 20, py: 11, gap: 16, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const c1 = alFrame(r, { w: 185, wMode: "FIXED", hMode: "HUG" }); alText(c1, { text: sec, font: F_MONO_MD, size: 17, color: C.accent, wMode: "FILL" });
    alPill(r, shot, C.surfaceWarm, C.accent, C.accent);
    alText(r, { text: line, font: F_SANS_RG, size: 21, color: C.ink, wMode: "FILL" });
  }
}

function build_S37(sl) {
  const { body } = createAutoSlideStage(sl, { code: "S37", cat: "D8", slideName: "S37 · Bài tập thực hành & Tổng kết 3 việc làm ngay", crumb: "D8 › ĐÓNG GÓI HÀNH ĐỘNG CUỐI BUỔI", heading: "Ba việc làm ngay trong 24 giờ tới để có bài quay đầu tiên", bodyDir: "VERTICAL", bodyGap: 20 });
  const top3 = alFrame(body, { dir: "HORIZONTAL", gap: 20, wMode: "FILL", hMode: "FILL" });
  for (const [n, t, d] of [["VIỆC 01 · HÔM NAY", "Chọn 1 góc ngồi cố định", "Đặt ghế lệch 45 độ cạnh cửa sổ sáng nhất tại nơi làm việc."], ["VIỆC 02 · SÁNG MAI", "Ghi âm & Quay 1 bài 45 giây", "Áp dụng đúng khung 7 câu trả lời 1 thắc mắc khách vừa hỏi."], ["VIỆC 03 · TỐI MAI", "Gửi bài lên nhóm lớp K4", "Để nhận góp ý chi tiết về khung hình, ánh sáng và nhịp nói."]]) {
    const c = alFrame(top3, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 28, gap: 12, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alPill(c, n, C.surfaceWarm, C.accent, C.accent);
    alText(c, { text: t, font: F_DISP_BD, size: 32, color: C.ink, wMode: "FILL" });
    alText(c, { text: d, font: F_SANS_RG, size: 21, color: C.muted, lh: 145, wMode: "FILL" });
  }
  const hw = alFrame(body, { dir: "HORIZONTAL", bg: "#16181C", radius: 20, px: 34, py: 24, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(hw, { text: "★ ĐỀ BÀI NỘP TRƯỚC 21:00 THỨ NĂM: 01 clip tự nói 45s + 03 cảnh cận tay làm nghề (không chèn nhạc ồn).", font: F_SANS_BD, size: 23, color: "#FFFFFF", wMode: "FILL" });
  alPill(hw, "HOÀN THÀNH HỌC PHẦN ✓", "#F59E0B", "#16181C");
}
