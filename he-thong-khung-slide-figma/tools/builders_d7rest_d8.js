// Bộ dựng Editorial Master 3.1 — D7 còn lại (S32, S34, S45) & Danh mục D8 (S35, S36, S37)

function build_S32(sl, imgs) {
  const { body } = createAutoSlideStage(sl, {
    code: "S32", cat: "D7", slideName: "S32 · Lưới Storyboard 9 cảnh 3x3",
    crumb: "D7 › LƯỚI STORYBOARD 9 CẢNH THEO NHẠC", ratioSpec: "LƯỚI 3×3 + MẠCH 3 HỒI",
    heading: "Bố cục 9 cảnh ngắn 4 giây kể trọn một buổi đón khách tại tiệm"
  });
  const gridWrap = alFrame(body, { dir: "VERTICAL", gap: 12, w: 1060, wMode: "FIXED", hMode: "FILL" });
  const labels = ["01 · Toàn cửa tiệm", "02 · Mở rèm nắng", "03 · Bày dụng cụ", "04 · Đón khách vào", "05 · Tư vấn sổ mẫu", "06 · Cận đôi tay", "07 · Đặc tả bề mặt", "08 · Kiểm tra kỹ", "09 · Bàn giao"];
  for (let r = 0; r < 3; r++) {
    const row = alFrame(gridWrap, { dir: "HORIZONTAL", gap: 12, wMode: "FILL", hMode: "FILL" });
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      alPhotoFrame(row, { imgKey: "img" + ((idx % 8) + 1), ratioLabel: labels[idx], radius: 12, wMode: "FILL", hMode: "FILL" }, imgs);
    }
  }
  const side = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [act, title, desc, sec] of [
    ["HỒI 1 · CẢNH 01–03", "Mở không gian sạch sáng", "Giới thiệu bối cảnh đầu giờ sáng yên bình, tạo thiện cảm về sự ngăn nắp.", "Thời lượng: Giây 00 – 12"],
    ["HỒI 2 · CẢNH 04–07", "Chứng minh tay nghề thật", "Đan xen góc trung 1x thấy sự tận tâm và góc cận 2x thấy rõ chất liệu.", "Thời lượng: Giây 12 – 28"],
    ["HỒI 3 · CẢNH 08–09", "Điểm đậu niềm tin cuối bài", "Khép lại bằng thành phẩm hoàn thiện chỉnh chu và nụ cười gật đầu nhẹ.", "Thời lượng: Giây 28 – 36"]
  ]) {
    const box = alFrame(side, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 22, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const bt = alFrame(box, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(bt, { text: act, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(bt, { text: title, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(bt, { text: desc, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    alPill(box, sec, "#FFFFFF", C.ink, C.border);
  }
}

function build_S34(sl, imgs) {
  const { body } = createAutoSlideStage(sl, {
    code: "S34", cat: "D7", slideName: "S34 · Màn hình thao tác thực tế kèm Callout 1-2-3",
    crumb: "D7 › HƯỚNG DẪN THAO TÁC MÀN HÌNH ① ② ③", ratioSpec: "MÀN HÌNH + 3 ĐIỂM BẤM",
    heading: "Ba vị trí bấm trên màn hình Camera điện thoại trước khi ghi hình"
  });
  const screenWrap = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 22, p: 18, gap: 12, w: 960, wMode: "FIXED", hMode: "FILL" });
  const pBox = alPhotoFrame(screenWrap, { imgKey: "img4", ratioLabel: "GIAO DIỆN CAMERA ĐIỆN THOẠI · CHUẨN QUAY 4K 30FPS", radius: 14, wMode: "FILL", hMode: "FILL" }, imgs);
  const calloutRow = alFrame(pBox, { dir: "HORIZONTAL", gap: 12, wMode: "FILL", hMode: "HUG" });
  for (const tag of ["① Bật Lưới 3×3", "② Chọn Ống 2x", "③ Nhấn giữ AE/AF Lock"]) {
    alPill(calloutRow, tag, "#F59E0B", "#16181C");
  }

  const steps = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [n, t, d, check] of [
    ["① BẬT ĐƯỜNG LƯỚI (GRID 3×3)", "Canh thẳng đứng mép tường & kệ sách", "Vào Cài đặt Camera → Bật Lưới để 2 vạch dọc giúp khung hình không bao giờ nghiêng lệch.", "Kiểm tra: Mép bàn song song cạnh dưới"],
    ["② BẤM NÚT TIÊU CỰ 1X HOẶC 2X", "Tuyệt đối tránh góc siêu rộng 0.5x", "Dùng 1x khi ngồi nói chuyện; bấm sang 2x và lùi máy 1.5m khi quay cận sản phẩm trên bàn.", "Kiểm tra: Gương mặt cân đối, nền gọn"],
    ["③ NHẤN GIỮ 2 GIÂY KHÓA AE/AF", "Cố định độ sáng và điểm lấy nét", "Chạm giữ ngón tay lên vùng gương mặt đến khi hiện nhãn vàng Khóa AE/AF trên đỉnh màn hình.", "Kiểm tra: Đưa tay qua lại không chớp sáng"]
  ]) {
    const c = alFrame(steps, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 22, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const ct = alFrame(c, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(ct, { text: n, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(ct, { text: t, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(ct, { text: d, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    alText(c, { text: "✓ " + check, font: F_SANS_BD, size: 18, color: C.good, wMode: "FILL" });
  }
}

function build_S45(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S45", cat: "D7", slideName: "S45 · 3 Thẻ hình vẽ minh họa trực quan & giải nghĩa",
    crumb: "D7 › BA HÌNH MINH HỌA KỸ THUẬT + GIẢI NGHĨA AUTO LAYOUT", ratioSpec: "3 × SƠ ĐỒ VECTOR ĐẬM NÉT",
    heading: "Ba lớp không gian tạo chiều sâu điện ảnh ngay trong phòng nhỏ"
  });
  const cards = [
    ["LỚP 01 · TIỀN CẢNH MỜ NHẸ", "Tạo cảm giác nhìn tự nhiên vào không gian", "Đặt một tách trà gốm hoặc tán lá nhỏ ở góc dưới gần ống kính để khung hình mềm mại, không bị phẳng.", "Khoảng cách: Cách ống kính 35–50cm", `<svg width="480" height="250" viewBox="0 0 480 250" fill="none"><rect width="480" height="250" rx="16" fill="#16181C"/><circle cx="105" cy="185" r="56" fill="#F59E0B" fill-opacity="0.9"/><circle cx="265" cy="118" r="34" fill="#52525B"/><rect x="345" y="56" width="92" height="136" rx="10" stroke="#71717A" stroke-width="3" stroke-dasharray="6 6"/></svg>`],
    ["LỚP 02 · CHỦ THỂ RÕ NÉT", "Đặt tại đường chia 1/3 đón sáng xiên 45°", "Người nói ngồi ngay giao điểm 1/3 khung hình, ánh sáng cửa sổ chiếu xiên tạo khối gương mặt tự nhiên.", "Khoảng cách: Cách ống kính 1.2–1.6m", `<svg width="480" height="250" viewBox="0 0 480 250" fill="none"><rect width="480" height="250" rx="16" fill="#16181C"/><line x1="160" y1="18" x2="160" y2="232" stroke="#52525B" stroke-width="2" stroke-dasharray="6 6"/><line x1="320" y1="18" x2="320" y2="232" stroke="#52525B" stroke-width="2" stroke-dasharray="6 6"/><circle cx="240" cy="96" r="40" fill="#FBBF24"/><path d="M172 214 Q240 150 308 214" fill="#F8FAFC"/></svg>`],
    ["LỚP 03 · HẬU CẢNH DỊU MẮT", "Lùi xa tường ≥ 1.2m kèm 1 điểm đèn ấm", "Khoảng lùi phía sau lưng giúp kệ sách mờ nhẹ, thêm một chiếc đèn bàn vàng ấm làm nổi bật tách biệt chủ thể.", "Khoảng cách: Sau lưng chủ thể 1.2–2.0m", `<svg width="480" height="250" viewBox="0 0 480 250" fill="none"><rect width="480" height="250" rx="16" fill="#16181C"/><rect x="48" y="42" width="384" height="166" rx="12" stroke="#52525B" stroke-width="3"/><circle cx="364" cy="92" r="28" fill="#FDE68A" stroke="#F59E0B" stroke-width="4"/><path d="M88 164 H268" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/><path d="M88 122 H210" stroke="#71717A" stroke-width="4" stroke-linecap="round"/></svg>`]
  ];
  for (const [tag, title, desc, spec, svg] of cards) {
    const c = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 22, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const imgBox = alFrame(c, { dir: "HORIZONTAL", mainAlign: "CENTER", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
    imgBox.appendChild(figma.createNodeFromSvg(svg));
    const txt = alFrame(c, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
    alText(txt, { text: tag, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(txt, { text: title, font: F_SANS_BD, size: 24, color: C.ink, lh: 122, wMode: "FILL" });
    alText(txt, { text: desc, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    const sf = alFrame(c, { bg: "#FFFFFF", stroke: C.border, radius: 10, px: 14, py: 10, wMode: "FILL", hMode: "HUG" });
    alText(sf, { text: spec, font: F_SANS_BD, size: 18, color: C.ink, wMode: "FILL" });
  }
}

function build_S35(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S35", cat: "D8", slideName: "S35 · Sổ biên lai kiểm tra trước khi quay",
    crumb: "D8 › SỔ BIÊN LAI RÀ SOÁT 30 GIÂY TRƯỚC KHI BẤM MÁY", ratioSpec: "4 MỤC KIỂM TRA BẮT BUỘC",
    heading: "Phiếu rà soát 30 giây giúp không bao giờ phải quay lại vì lỗi kỹ thuật",
    bodyDir: "VERTICAL", bodyGap: 14
  });
  const checks = [
    ["✓ 01", "Lau sạch cụm ống kính bằng khăn mềm", "Xoay nhẹ một chiều qua mặt kính camera sau trước mỗi ca quay.", "Tránh lỗi: Màn hình mờ đục, lóa vệt sáng đèn"],
    ["✓ 02", "Bật chế độ Không làm phiền (Do Not Disturb)", "Chặn thông báo tin nhắn và cuộc gọi bất ngờ chen ngang.", "Tránh lỗi: Đứt mạch cảm xúc đúng lúc đang nói hay"],
    ["✓ 03", "Nhấn giữ 2 giây bật khóa AE/AF trên gương mặt", "Đợi hiện dòng chữ vàng trên đỉnh màn hình rồi mới ngồi vào ghế.", "Tránh lỗi: Khung hình chớp sáng tối liên tục khi cử động"],
    ["✓ 04", "Quay nháp 5 giây đầu rồi mở nghe lại bằng tai", "Kiểm tra đèn xanh trên đầu thu mic cài áo và nghe thử âm lượng.", "Tránh lỗi: Quay xong cả bài 5 phút mới biết quên bật mic"]
  ];
  for (const [n, head, how, prevent] of checks) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 16, px: 26, py: 18, gap: 22, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alPill(r, n, C.goodBg, C.good, C.goodBd);
    const mid = alFrame(r, { dir: "VERTICAL", gap: 4, wMode: "FILL", hMode: "HUG" });
    alText(mid, { text: head, font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
    alText(mid, { text: how, font: F_SANS_RG, size: 19, color: C.muted, wMode: "FILL" });
    const pBox = alFrame(r, { bg: "#FFFFFF", stroke: C.border, radius: 12, px: 18, py: 12, w: 430, wMode: "FIXED", hMode: "HUG" });
    alText(pBox, { text: prevent, font: F_SANS_BD, size: 18, color: C.accent, wMode: "FILL" });
  }
}

function build_S36(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S36", cat: "D8", slideName: "S36 · Khung kịch bản mẫu 7 câu áp dụng ngay",
    crumb: "D8 › KHUNG KỊCH BẢN MẪU 7 CÂU CÓ MỐC GIÂY", ratioSpec: "7 CÂU  ·  45 GIÂY",
    heading: "Mẫu kịch bản 45 giây giải đáp câu hỏi khách hàng ngay tại bàn",
    bodyDir: "VERTICAL", bodyGap: 8
  });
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
  const { body } = createAutoSlideStage(sl, {
    code: "S37", cat: "D8", slideName: "S37 · Bài tập thực hành & Tổng kết 3 việc làm ngay",
    crumb: "D8 › ĐÓNG GÓI HÀNH ĐỘNG SAU BUỔI HỌC", ratioSpec: "3 VIỆC TRONG 24 GIỜ TỚI",
    heading: "Ba việc làm ngay trong 24 giờ tới để ra mắt bài quay đầu tiên",
    bodyDir: "VERTICAL", bodyGap: 18
  });
  const top3 = alFrame(body, { dir: "HORIZONTAL", gap: 20, wMode: "FILL", hMode: "FILL" });
  for (const [n, t, d, done] of [
    ["VIỆC 01 · CHIỀU HÔM NAY", "Chọn cố định 1 góc ngồi đón sáng 45°", "Dọn gọn mặt bàn cạnh cửa sổ, đặt thử điện thoại ngang tầm mắt và chụp 1 tấm ảnh tĩnh kiểm tra nền.", "Hoàn thành: Có 1 ảnh góc quay chuẩn gửi nhóm."],
    ["VIỆC 02 · SÁNG NGÀY MAI", "Quay trọn 1 bài 45s theo khung 7 câu", "Chọn đúng 1 câu khách vừa hỏi tuần này, dán 3 từ khóa dưới camera, nói 1 mạch rồi quay thêm 3 cảnh cận tay.", "Hoàn thành: Có 1 file nói chính + 3 file cận 5s."],
    ["VIỆC 03 · TRƯỚC 21:00 TỐI MAI", "Cắt khoảng lặng & Gửi bài nhận góp ý", "Ghép nhanh trong 10 phút không cần hiệu ứng rối mắt, gửi vào nhóm lớp để rà soát ánh sáng và nhịp nói.", "Hoàn thành: Sẵn sàng đăng bài chuẩn đầu tiên."]
  ]) {
    const c = alFrame(top3, { dir: "VERTICAL", bg: C.surface, stroke: C.border, strokeWeight: 1.5, radius: 20, p: 26, gap: 16, wMode: "FILL", hMode: "FILL" });
    const ct = alFrame(c, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
    alPill(ct, n, C.surfaceWarm, C.accent, C.accent);
    alText(ct, { text: t, font: F_DISP_BD, size: 30, color: C.ink, lh: 120, wMode: "FILL" });
    alDivider(ct);
    alText(ct, { text: d, font: F_SANS_RG, size: 20, color: C.muted, lh: 145, wMode: "FILL" });
    const cf = alFrame(c, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.goodBd, radius: 14, p: 18, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(cf, { text: "✓ " + done, font: F_SANS_BD, size: 19, color: C.good, lh: 138, wMode: "FILL" });
  }
  const hw = alFrame(body, { dir: "HORIZONTAL", bg: "#16181C", radius: 18, px: 32, py: 22, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(hw, { text: "★ ĐỀ BÀI TỐT NGHIỆP HỌC PHẦN: 01 clip giải đáp 45s + 03 cảnh cận tay làm nghề (âm thanh rõ, không chèn nhạc lấn tiếng).", font: F_SANS_BD, size: 21, color: "#FFFFFF", wMode: "FILL" });
  alPill(hw, "HOÀN THÀNH HỌC PHẦN ✓", "#F59E0B", "#16181C");
}
