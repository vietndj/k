// Bộ dựng Editorial Master 3.1 — Danh mục D3 (S12..S15): Giải thích sâu, có Ví dụ thực tế, 0% khoảng trống chết

function build_S12(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S12", cat: "D3", slideName: "S12 · Tạp chí trái neo luận điểm - phải chia mục",
    crumb: "D3 › BỐ CỤC TẠP CHÍ (TRÁI NEO LUẬN ĐIỂM · PHẢI 3 MỤC)", ratioSpec: "580px NEO + 3 MỤC",
    heading: "Ba lý do khách hàng xem hết video dù người nói không hoạt ngôn"
  });
  const left = alFrame(body, { dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, strokeWeight: 2, radius: 22, p: 34, mainAlign: "SPACE_BETWEEN", w: 580, wMode: "FIXED", hMode: "FILL" });
  const lt = alFrame(left, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  alPill(lt, "LUẬN ĐIỂM TRUNG TÂM", "#FFFFFF", C.accent, C.accent);
  alText(lt, { text: "Sự rõ ràng và trung thực luôn thắng lối nói hoa mỹ.", font: F_DISP_BD, size: 40, color: C.ink, lh: 118, wMode: "FILL" });
  alText(lt, { text: "Người mua dịch vụ giá trị cao sợ nhất cảm giác bị giấu thông tin. Khi thấy người thợ bình tĩnh giải thích từng chi tiết thật, họ lập tức yên tâm.", font: F_SANS_RG, size: 21, color: C.ink, lh: 145, wMode: "FILL" });
  const lBox = alFrame(left, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.border, radius: 14, p: 18, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(lBox, { text: "CHUẨN MẬT ĐỘ CHỮ", font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
  alText(lBox, { text: "Nói chậm 120–130 từ/phút, chừa nhịp nghỉ 1 giây giữa các ý lớn.", font: F_SANS_BD, size: 19, color: C.ink, wMode: "FILL" });

  const right = alFrame(body, { dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "FILL" });
  for (const [k, t, d, ex] of [
    ["01", "Mở bài bằng đúng câu khách hỏi sáng nay", "Đi thẳng vào vướng mắc cụ thể giúp người có cùng nhu cầu nhận ra ngay.", "Ví dụ: “Tủ bếp gỗ công nghiệp sát bồn rửa dùng 3 năm có bị trương nở không?”"],
    ["02", "Đặt vật mẫu thật lên bàn thay vì nói suông", "Mắt người xem được nhìn cận cảnh thớ gỗ, đường keo trong lúc tai nghe phân tích.", "Ví dụ: Cầm 2 tấm ván lõi xanh và lõi thường đặt cạnh nhau dưới ống kính 2x."],
    ["03", "Nói rõ trường hợp nào KHÔNG nên làm", "Chủ động khuyên khách tiết kiệm ở hạng mục chưa cần thiết giúp uy tín tăng gấp đôi.", "Ví dụ: “Phòng ít nắng không cần dán phim cách nhiệt loại đắt nhất, chỉ cần rèm 2 lớp.”"]
  ]) {
    const c = alFrame(right, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, p: 22, gap: 20, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: k, font: F_HERO_NM, size: 42, color: C.accent, wMode: "HUG" });
    const st = alFrame(c, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
    alText(st, { text: t, font: F_SANS_BD, size: 24, color: C.ink, lh: 122, wMode: "FILL" });
    alText(st, { text: d, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    alText(st, { text: ex, font: F_SANS_BD, size: 18, color: C.accent, lh: 135, wMode: "FILL" });
  }
}

function build_S13(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S13", cat: "D3", slideName: "S13 · Lưới Bento bất đối xứng 4 ô",
    crumb: "D3 › LƯỚI BENTO BẤT ĐỐI XỨNG 4 Ô", ratioSpec: "1 Ô CHỦ ĐẠO + 3 Ô PHỤ",
    heading: "Bốn nguyên tắc giữ khung hình sạch sẽ ngay trong phòng làm việc nhỏ"
  });
  const mainCard = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 22, p: 36, mainAlign: "SPACE_BETWEEN", w: 650, wMode: "FIXED", hMode: "FILL" });
  const mt = alFrame(mainCard, { dir: "VERTICAL", gap: 14, wMode: "FILL", hMode: "HUG" });
  alPill(mt, "★ NGUYÊN TẮC SỐ 01 · QUAN TRỌNG NHẤT", "#27272A", "#FBBF24", "#F59E0B");
  alText(mt, { text: "Lùi ghế ngồi cách tường tối thiểu 1.2 mét", font: F_DISP_BD, size: 42, color: "#FFFFFF", lh: 116, wMode: "FILL" });
  alText(mt, { text: "Ngồi dính sát tường phẳng làm bóng đen đổ ngay sau vai và không gian bị bí bách. Chỉ cần kéo bàn nhích lên 1.2 mét là hậu cảnh tự động mờ dịu sang trọng.", font: F_SANS_RG, size: 21, color: "#D4D4D8", lh: 146, wMode: "FILL" });
  const mFoot = alFrame(mainCard, { dir: "VERTICAL", bg: "#232630", radius: 14, p: 20, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(mFoot, { text: "HIỆU QUẢ THỰC TẾ ĐO ĐƯỢC", font: F_MONO_MD, size: 16, color: "#FBBF24", wMode: "HUG" });
  alText(mFoot, { text: "Tạo lớp chiều sâu tự nhiên tương đương ống kính máy cơ mà chỉ dùng iPhone sẵn có.", font: F_SANS_RG, size: 19, color: "#FFFFFF", lh: 138, wMode: "FILL" });

  const rightCol = alFrame(body, { dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const topRow = alFrame(rightCol, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  for (const [b, t, d, tip] of [
    ["Ô 02 · MẶT BÀN LÀM VIỆC", "Chỉ để đúng 3 vật phẩm trên bàn", "Dọn sạch dây sạc, khăn giấy và chai nhựa ra khỏi rìa khung máy trước khi bấm quay.", "Chuẩn: Sổ tay + Ly gốm + Sản phẩm mẫu."],
    ["Ô 03 · VỆ SINH THẤU KÍNH", "Lau cụm camera sau bằng vải mềm", "Vết mồ hôi tay trên kính làm nguồn sáng cửa sổ bị tán xạ thành màn sương mờ đục.", "Thói quen: Lau 3 giây trước mỗi lần bấm máy."]
  ]) {
    const c = alFrame(topRow, { dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 26, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const ct = alFrame(c, { dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
    alText(ct, { text: b, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(ct, { text: t, font: F_SANS_BD, size: 26, color: C.ink, lh: 122, wMode: "FILL" });
    alText(ct, { text: d, font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
    const cf = alFrame(c, { bg: "#FFFFFF", stroke: C.border, radius: 12, px: 16, py: 12, wMode: "FILL", hMode: "HUG" });
    alText(cf, { text: tip, font: F_SANS_BD, size: 18, color: C.ink, wMode: "FILL" });
  }
  const botCard = alFrame(rightCol, { dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, strokeWeight: 2, radius: 20, p: 26, gap: 22, crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alPill(botCard, "Ô 04 · KHÓA SÁNG", "#16181C", "#FBBF24");
  const bt = alFrame(botCard, { dir: "VERTICAL", gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(bt, { text: "Nhấn giữ 2 giây vào gương mặt để hiện ô vàng AE/AF Lock", font: F_SANS_BD, size: 24, color: C.ink, wMode: "FILL" });
  alText(bt, { text: "Ngăn hiện tượng màn hình tự động tối sầm rồi sáng rực mỗi khi anh chị giơ sản phẩm màu trắng lên trước ngực.", font: F_SANS_RG, size: 19, color: C.ink, lh: 138, wMode: "FILL" });
}

function build_S14(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S14", cat: "D3", slideName: "S14 · Hai khối Nguyên nhân - Hệ quả nối cung",
    crumb: "D3 › PHÂN TÍCH CƠ CHẾ NGUYÊN NHÂN ⇒ HỆ QUẢ", ratioSpec: "CƠ CHẾ VẬT LÝ & GIẢI PHÁP",
    heading: "Vì sao đặt điện thoại thấp dưới cằm làm giảm độ tin cậy khi tư vấn?"
  });
  body.counterAxisAlignItems = "CENTER";
  const left = alFrame(body, { dir: "VERTICAL", bg: "#FAF6F5", stroke: C.badBd, strokeWeight: 2, radius: 22, p: 32, gap: 18, wMode: "FILL", hMode: "FILL" });
  const lt = alFrame(left, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
  alPill(lt, "× NGUYÊN NHÂN TỪ THÓI QUEN ĐẶT MÁY", "#FEE2E2", C.bad, C.badBd);
  alText(lt, { text: "Dựng điện thoại tựa vào cốc nước thấp trên mặt bàn", font: F_DISP_BD, size: 35, color: C.ink, lh: 120, wMode: "FILL" });
  alText(lt, { text: "Ống kính đặt thấp hất ngược từ dưới lên làm lộ mảng trần nhà lộn xộn và bóng đèn huỳnh quang chiếu chói mắt.", font: F_SANS_RG, size: 21, color: C.muted, lh: 144, wMode: "FILL" });
  const lCons = alFrame(left, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.badBd, radius: 14, p: 22, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(lCons, { text: "3 HỆ QUẢ XẤU TRÊN HÌNH & TIẾNG:", font: F_MONO_MD, size: 16, color: C.bad, wMode: "HUG" });
  alText(lCons, { text: "1. Cổ cúi gập làm chèn cột hơi, giọng nói bị bí.\n2. Gương mặt bị biến dạng to phần cằm, ánh nhìn thiếu tự nhiên.\n3. Đèn trần đánh thẳng vào ống kính gây lóa mờ.", font: F_SANS_RG, size: 20, color: C.ink, lh: 148, wMode: "FILL" });

  body.appendChild(figma.createNodeFromSvg(`<svg width="68" height="48" viewBox="0 0 68 48" fill="none"><path d="M6 24 H56 M40 8 L58 24 L40 40" stroke="#B45309" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`));

  const right = alFrame(body, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, strokeWeight: 2, radius: 22, p: 32, gap: 18, wMode: "FILL", hMode: "FILL" });
  const rt = alFrame(right, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
  alPill(rt, "✓ CÁCH CHỈNH & HỆ QUẢ TÍCH CỰC", "#D1FAE5", C.good, C.goodBd);
  alText(rt, { text: "Nâng cụm ống kính cao đúng ngang tầm mắt người ngồi", font: F_DISP_BD, size: 35, color: C.ink, lh: 120, wMode: "FILL" });
  alText(rt, { text: "Dùng chân máy bàn cao 35cm (hoặc kê lên chồng 4 cuốn sách dày) để tâm camera thẳng hàng với sống mũi.", font: F_SANS_RG, size: 21, color: C.ink, lh: 144, wMode: "FILL" });
  const rCons = alFrame(right, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.goodBd, radius: 14, p: 22, gap: 10, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(rCons, { text: "3 THAY ĐỔI TỨC THÌ NGAY LẦN BẤM ĐẦU:", font: F_MONO_MD, size: 16, color: C.good, wMode: "HUG" });
  alText(rCons, { text: "1. Lưng và cổ thẳng tự nhiên, giọng nói tròn vành vang khỏe.\n2. Ánh nhìn ngang bằng như hai người bạn ngồi đối diện bàn trà.\n3. Hậu cảnh thu gọn vào tầm kệ sách ngang vai sạch đẹp.", font: F_SANS_RG, size: 20, color: C.ink, lh: 148, wMode: "FILL" });

  const tk = alTakeawayStrip(root, "MẸO KIỂM TRA NHANH", "Ngồi thẳng lưng thoải mái: nếu mắt nhìn thẳng thấy ngay cụm camera sau mà không phải cúi đầu là đạt chuẩn.");
  root.insertChild(2, tk);
}

function build_S15(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S15", cat: "D3", slideName: "S15 · Bảng thông số & Cẩm nang bắt lỗi",
    crumb: "D3 › BẢNG THÔNG SỐ CHUẨN & BẮT LỖI ĐIỆN THOẠI", ratioSpec: "4 HẠNG MỤC CÀI ĐẶT",
    heading: "Bốn thông số điện thoại cài đặt một lần dùng ổn định cả năm",
    bodyDir: "VERTICAL", bodyGap: 12
  });
  const head = alFrame(body, { dir: "HORIZONTAL", bg: "#16181C", radius: 14, px: 24, py: 14, gap: 24, wMode: "FILL", hMode: "HUG" });
  const h1 = alFrame(head, { w: 360, wMode: "FIXED", hMode: "HUG" }); alText(h1, { text: "HẠNG MỤC TRONG CÀI ĐẶT", font: F_MONO_MD, size: 17, color: "#FBBF24", wMode: "FILL" });
  const h2 = alFrame(head, { w: 560, wMode: "FIXED", hMode: "HUG" }); alText(h2, { text: "LỖI THƯỜNG VẤP KHI ĐỂ MẶC ĐỊNH", font: F_MONO_MD, size: 17, color: "#FCA5A5", wMode: "FILL" });
  alText(head, { text: "MỨC CHUẨN KHUYẾN NGHỊ ÁP DỤNG", font: F_MONO_MD, size: 17, color: "#6EE7B7", wMode: "FILL" });

  const rows = [
    ["1. Độ phân giải & Tốc độ khung", "Để 60fps trong phòng làm việc làm thiếu sáng, da bị xám và hạt nhiễu", "Chọn 4K · 30fps (thu sáng gấp đôi, chuyển động tay tự nhiên, tệp nhẹ)"],
    ["2. Tiêu cự ống kính quay", "Bấm nhầm góc siêu rộng 0.5x khiến mép bàn cong vẹo, mặt bị kéo dài", "Dùng ống 1x cho cảnh nói chuyện · Dùng ống 2x cho cảnh cận sản phẩm"],
    ["3. Dải tương phản HDR", "Bật Video HDR làm da mặt bị lóa trắng bệch khi tải lên Facebook/TikTok", "Vào Cài đặt → Camera → Quay video → Tắt mục Video HDR"],
    ["4. Khoảng cách thu âm thoại", "Đặt máy xa 1.8m thu bằng mic máy khiến tiếng vang phòng lấn át lời nói", "Dùng mic cài áo cách cổ 15cm, hướng đầu lọc gió chếch nhẹ xuống ngực"]
  ];
  for (const [c1, c2, c3] of rows) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 14, px: 24, py: 18, gap: 24, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const b1 = alFrame(r, { w: 360, wMode: "FIXED", hMode: "HUG" }); alText(b1, { text: c1, font: F_SANS_BD, size: 22, color: C.ink, wMode: "FILL" });
    const b2 = alFrame(r, { w: 560, wMode: "FIXED", hMode: "HUG" }); alText(b2, { text: "× " + c2, font: F_SANS_RG, size: 20, color: C.bad, lh: 138, wMode: "FILL" });
    alText(r, { text: "✓ " + c3, font: F_SANS_BD, size: 20, color: C.good, lh: 138, wMode: "FILL" });
  }
}


// Phần 2 builders_d3_d4.js: Danh mục D4 (S16..S20) — So sánh & Đối chiếu đa chiều có đầy đủ ví dụ và chỉ báo

function build_S16(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S16", cat: "D4", slideName: "S16 · Đối chiếu 2 cột Sai x và Đúng v",
    crumb: "D4 › ĐỐI CHIẾU TRỰC DIỆN HAI CÁCH LÀM", ratioSpec: "SAI ×  VS  ĐÚNG ✓",
    heading: "So sánh thói quen học thuộc lòng từng chữ và nói theo 3 từ khóa"
  });
  const cols = [
    ["× THÓI QUEN CŨ · ĐỌC THUỘC LÒNG KỊCH BẢN", C.badBg, C.badBd, C.bad, [
      ["Ánh mắt đảo liên tục", "Mắt liếc sang tờ giấy hoặc ứng dụng chạy chữ khiến người xem cảm nhận rõ sự thiếu tự nhiên."],
      ["Dễ khựng lại giữa câu", "Chỉ cần quên đúng 1 liên từ là đứt mạch, phải bấm xóa quay lại 10–15 lần gây chán nản."],
      ["Giọng đều đều thiếu hồn", "Tập trung nhớ chữ làm mất đi ngữ điệu nhấn nhá thân tình vốn có khi trò chuyện thật."]
    ]],
    ["✓ CÁCH LÀM ĐÚNG · DÁN 3 TỪ KHÓA SÁT CAMERA", C.goodBg, C.goodBd, C.good, [
      ["Ánh nhìn thẳng và ấm", "Viết 3 gạch đầu dòng to bằng bút dạ dán sát dưới cụm ống kính, liếc nhẹ 0.5 giây là nắm trọn ý."],
      ["Nói trôi chảy 1–2 lần xong", "Dùng chính vốn từ mộc mạc hằng ngày anh chị vẫn giải thích cho khách ngồi đối diện tại bàn."],
      ["Giữ được nhịp thở tự nhiên", "Nói xong mỗi ý dừng nghỉ 1 nhịp ngắn — lên phần mềm cắt cực nhanh và nghe rất thuyết phục."]
    ]]
  ];
  for (const [head, bg, bd, col, pairs] of cols) {
    const c = alFrame(body, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: 2, radius: 22, p: 28, gap: 14, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    alText(c, { text: head, font: F_SANS_BD, size: 24, color: col, wMode: "FILL" });
    const stack = alFrame(c, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "FILL" });
    for (const [t, d] of pairs) {
      const row = alFrame(stack, { dir: "VERTICAL", bg: "#FFFFFF", stroke: bd, radius: 14, px: 22, py: 16, gap: 4, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
      alText(row, { text: t, font: F_SANS_BD, size: 22, color: C.ink, wMode: "FILL" });
      alText(row, { text: d, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    }
  }
}

function build_S17(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S17", cat: "D4", slideName: "S17 · Chuyển hóa Trước -> Cầu nối -> Sau",
    crumb: "D4 › CHUYỂN HÓA TRƯỚC ⇒ 1 THAO TÁC ⇒ SAU", ratioSpec: "CẦU NỐI CHUYỂN HÓA",
    heading: "Đổi đúng một thao tác mở bài giúp giữ chân người xem qua 3 giây đầu"
  });
  const b1 = alFrame(body, { dir: "VERTICAL", bg: C.surface, stroke: C.badBd, strokeWeight: 1.5, radius: 20, p: 28, gap: 16, wMode: "FILL", hMode: "FILL" });
  const b1Top = alFrame(b1, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
  alPill(b1Top, "TRƯỚC KHI SỬA · MỞ BÀI XÃ GIAO", "#FEE2E2", C.bad, C.badBd);
  alText(b1Top, { text: "“Xin chào mọi người lại quay lại kênh của mình, hôm nay trời đẹp mình chia sẻ về...”", font: F_DISP_IT, size: 30, color: C.ink, lh: 126, wMode: "FILL" });
  alText(b1Top, { text: "Mất 6 giây vàng đầu tiên chỉ để chào hỏi chung chung, người lạ chưa biết video giải quyết việc gì cho họ.", font: F_SANS_RG, size: 20, color: C.muted, lh: 142, wMode: "FILL" });
  const b1Foot = alFrame(b1, { dir: "VERTICAL", bg: C.badBg, stroke: C.badBd, radius: 14, p: 20, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(b1Foot, { text: "HỆ QUẢ ĐO TRÊN KÊNH CŨ", font: F_MONO_MD, size: 15, color: C.bad, wMode: "HUG" });
  alText(b1Foot, { text: "72% khán giả vuốt qua ngay trước giây thứ 04 dù phần nội dung phía sau rất tâm huyết.", font: F_SANS_BD, size: 19, color: C.bad, lh: 138, wMode: "FILL" });

  const mid = alFrame(body, { dir: "VERTICAL", bg: "#16181C", radius: 20, p: 24, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", w: 340, wMode: "FIXED", hMode: "FILL" });
  alPill(mid, "1 THAO TÁC ĐỔI", "#F59E0B", "#16181C");
  const mCenter = alFrame(mid, { dir: "VERTICAL", gap: 12, crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(mCenter, { text: "✂ Cắt bỏ 5 giây chào hỏi đầu clip", font: F_SANS_BD, size: 25, color: "#FBBF24", align: "CENTER", wMode: "FILL" });
  alText(mCenter, { text: "Đẩy thẳng câu hỏi cụ thể của khách hàng lên giây thứ 01 kết hợp hành động tay đang chỉ vào mẫu thật.", font: F_SANS_RG, size: 19, color: "#D4D4D8", lh: 140, align: "CENTER", wMode: "FILL" });
  alText(mid, { text: "Thời gian sửa: 10 giây", font: F_MONO_MD, size: 16, color: "#A1A1AA", wMode: "HUG" });

  const b2 = alFrame(body, { dir: "VERTICAL", bg: C.goodBg, stroke: C.goodBd, strokeWeight: 2, radius: 20, p: 28, gap: 16, wMode: "FILL", hMode: "FILL" });
  const b2Top = alFrame(b2, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
  alPill(b2Top, "SAU KHI SỬA · VÀO THẲNG TÌNH HUỐNG", "#D1FAE5", C.good, C.goodBd);
  alText(b2Top, { text: "“Vì sao phòng khách rộng 25m² lắp đèn chùm lớn vẫn bị tối sầm góc ghế sofa?”", font: F_DISP_BD, size: 31, color: C.ink, lh: 124, wMode: "FILL" });
  alText(b2Top, { text: "Gọi đúng diện tích và đúng nỗi bực mình của gia chủ đang sửa nhà, khiến người đúng nhu cầu dừng ngay ngón tay.", font: F_SANS_RG, size: 20, color: C.ink, lh: 142, wMode: "FILL" });
  const b2Foot = alFrame(b2, { dir: "VERTICAL", bg: "#FFFFFF", stroke: C.goodBd, radius: 14, p: 20, gap: 6, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
  alText(b2Foot, { text: "KẾT QUẢ ĐO SAU KHI ĐỔI", font: F_MONO_MD, size: 15, color: C.good, wMode: "HUG" });
  alText(b2Foot, { text: "Tỷ lệ giữ chân qua 3 giây đầu vọt lên 64% (+36%), kéo thời lượng xem hết bài tăng gấp đôi.", font: F_SANS_BD, size: 19, color: C.good, lh: 138, wMode: "FILL" });

  const tk = alTakeawayStrip(root, "QUY TẮC 3 GIÂY ĐẦU", "Quay xong cứ giữ thói quen chào nếu quen miệng, nhưng khi vào phần mềm dựng hãy kéo thanh cắt tới thẳng câu hỏi chính.");
  root.insertChild(2, tk);
}

function build_S18(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S18", cat: "D4", slideName: "S18 · Bảng đối chiếu đa tiêu chí ngang HAY",
    crumb: "D4 › BÀN CÂN HAI PHƯƠNG ÁN HỢP NGUỒN LỰC", ratioSpec: "3 TIÊU CHÍ × NÚT HAY",
    heading: "Chọn quay một máy liền mạch hay quay hai góc máy đan xen?",
    bodyDir: "VERTICAL", bodyGap: 14
  });
  const topHead = alFrame(body, { dir: "HORIZONTAL", bg: "#16181C", radius: 14, px: 24, py: 12, gap: 18, wMode: "FILL", hMode: "HUG" });
  const th0 = alFrame(topHead, { w: 260, wMode: "FIXED", hMode: "HUG" }); alText(th0, { text: "TIÊU CHÍ XÉT", font: F_MONO_MD, size: 16, color: "#A1A1AA", wMode: "FILL" });
  alText(topHead, { text: "PHƯƠNG ÁN A · QUAY 1 MÁY CỐ ĐỊNH TẠI BÀN", font: F_MONO_MD, size: 16, color: "#FBBF24", wMode: "FILL" });
  alText(topHead, { text: "PHƯƠNG ÁN B · QUAY 2 MÁY (1 TRUNG + 1 CẬN TAY)", font: F_MONO_MD, size: 16, color: "#6EE7B7", wMode: "FILL" });

  const rows = [
    ["1. Công chuẩn bị", "Cực gọn (5 phút): Chỉ dựng 1 chân máy ngang mắt, bấm nói liền một mạch.", "HAY", "Kỹ hơn (15 phút): Đặt máy chính lấy mặt + máy phụ ống 2x soi xuống mặt bàn."],
    ["2. Xử lý khi nói vấp", "Cắt nối trực tiếp trên 1 khung hình hoặc chèn ảnh chụp sản phẩm đè lên vết cắt.", "HAY", "Chuyển sang góc máy cận đôi tay đúng chỗ vấp giúp mạch hình mượt như truyền hình."],
    ["3. Khuyên dùng khi", "Trả lời nhanh bình luận khách hàng, chia sẻ quan điểm ngắn dưới 60 giây.", "HAY", "Bài hướng dẫn kỹ thuật dài 2–4 phút có bước đo đạc, pha chế, kiểm định mẫu."]
  ];
  for (const [crit, left, joiner, right] of rows) {
    const r = alFrame(body, { dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 18, px: 24, py: 18, gap: 18, crossAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    const c0 = alFrame(r, { w: 250, wMode: "FIXED", hMode: "HUG" }); alText(c0, { text: crit, font: F_SANS_BD, size: 22, color: C.accent, wMode: "FILL" });
    const c1 = alFrame(r, { bg: "#FFFFFF", stroke: C.border, radius: 12, p: 18, wMode: "FILL", hMode: "FILL", mainAlign: "CENTER" }); alText(c1, { text: left, font: F_SANS_RG, size: 20, color: C.ink, lh: 140, wMode: "FILL" });
    alPill(r, joiner, C.surfaceWarm, C.accent, C.accent);
    const c2 = alFrame(r, { bg: "#FFFFFF", stroke: C.border, radius: 12, p: 18, wMode: "FILL", hMode: "FILL", mainAlign: "CENTER" }); alText(c2, { text: right, font: F_SANS_RG, size: 20, color: C.ink, lh: 140, wMode: "FILL" });
  }
}

function build_S19(sl) {
  const { body } = createAutoSlideStage(sl, {
    code: "S19", cat: "D4", slideName: "S19 · Ma trận tư duy 2x2",
    crumb: "D4 › MA TRẬN CHỌN CHỦ ĐỀ 2×2", ratioSpec: "DỄ QUAY × SÁT NHU CẦU MUA",
    heading: "Ma trận phân loại chủ đề hàng tuần: Ưu tiên việc dễ làm mà ra khách thật",
    bodyDir: "VERTICAL", bodyGap: 18
  });
  const r1 = alFrame(body, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const r2 = alFrame(body, { dir: "HORIZONTAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const quads = [
    [r1, "★ GÓC I · ƯU TIÊN SỐ 1 (LÀM 2 BÀI / TUẦN)", "Dễ quay tại bàn  ×  Sát quyết định mua cao", "Giải đáp thắc mắc về giá, so sánh 2 dòng sản phẩm sẵn trên bàn, hướng dẫn tự kiểm tra chất lượng.", "Ví dụ: Phân biệt da thật & da công nghiệp trong 30 giây.", C.surfaceWarm, C.accent],
    [r1, "GÓC II · BÀI ĐINH ĐỊNH KỲ (2 BÀI / THÁNG)", "Tốn công ghi hình  ×  Độ thuyết phục rất lớn", "Theo chân trọn vẹn 1 ca làm việc từ lúc tiếp nhận đề bài khó đến khi bàn giao nghiệm thu thực tế.", "Ví dụ: Hành trình cải tạo căn bếp 12m² sau 5 ngày thi công.", C.goodBg, C.goodBd],
    [r2, "GÓC III · LÀM ẤM MỐI QUAN HỆ (1 BÀI / TUẦN)", "Quay nhẹ nhàng 5 phút  ×  Tạo thiện cảm gần gũi", "Góc hậu trường chuẩn bị đồ nghề đầu ngày, kỷ niệm nhỏ với khách quen hoặc quan điểm làm nghề.", "Ví dụ: Ba cuốn sổ ghi chép kích thước khách quen suốt 4 năm.", C.surface, C.border],
    [r2, "× GÓC IV · MẠNH DẠN CẮT BỎ", "Dàn dựng mất sức  ×  Không liên quan dịch vụ", "Tập kịch hài hước hoặc nói chuyện giật gân ngoài chuyên môn làm hao cạn năng lượng của chủ tiệm.", "Hệ quả: Hút sai tệp khán giả, bình luận ồn ào nhưng 0 đơn hàng.", C.badBg, C.badBd]
  ];
  for (const [parentRow, tag, title, desc, ex, bg, bd] of quads) {
    const q = alFrame(parentRow, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: 2, radius: 18, p: 24, mainAlign: "SPACE_BETWEEN", wMode: "FILL", hMode: "FILL" });
    const qt = alFrame(q, { dir: "VERTICAL", gap: 8, wMode: "FILL", hMode: "HUG" });
    alText(qt, { text: tag, font: F_MONO_MD, size: 16, color: C.accent, wMode: "HUG" });
    alText(qt, { text: title, font: F_SANS_BD, size: 25, color: C.ink, lh: 122, wMode: "FILL" });
    alText(qt, { text: desc, font: F_SANS_RG, size: 19, color: C.muted, lh: 138, wMode: "FILL" });
    const qf = alFrame(q, { bg: "#FFFFFF", stroke: bd, radius: 10, px: 14, py: 10, wMode: "FILL", hMode: "HUG" });
    alText(qf, { text: ex, font: F_SANS_BD, size: 18, color: C.ink, wMode: "FILL" });
  }
}

function build_S20(sl) {
  const { root, body } = createAutoSlideStage(sl, {
    code: "S20", cat: "D4", slideName: "S20 · Phổ thang độ lệch A <-> B",
    crumb: "D4 › THANG CÂN BẰNG HAI THÁI CỰC", ratioSpec: "XUỀ XOÀ  ↔  VỪA SỨC  ↔  CẦU TOÀN",
    heading: "Giữ điểm cân bằng vừa sức để duy trì kênh bền bỉ suốt nhiều năm"
  });
  const items = [
    ["THÁI CỰC A · QUÁ XUỀ XOÀ", "Thiếu tôn trọng mắt nhìn của khách", "Quay ngược sáng tối đen, âm thanh lẫn tiếng còi xe ồn ào, mặt bàn bừa bộn khiến dịch vụ chất lượng cao bị đánh giá thấp.", "Rủi ro: Khách nhìn hình đoán nhầm tay nghề cẩu thả.", C.badBg, C.badBd, false],
    ["★ ĐIỂM CÂN BẰNG · SẠCH SÁNG & ĐỀU ĐẶN", "Đủ chỉn chu mà vẫn nhẹ nhàng làm lâu dài", "Ánh sáng cửa sổ trong trẻo, mic thu rõ tiếng, khung máy tĩnh gọn gàng; mỗi tuần đều đặn 3 bài sát câu hỏi của khách.", "Kết quả: 150 bài/năm tạo kho uy tín tự động đón khách.", C.surfaceWarm, C.accent, true],
    ["THÁI CỰC B · QUÁ CẦU TOÀN", "Tự trói mình bằng tiêu chuẩn phim quảng cáo", "Bày 4 chân đèn nóng bức, chỉnh sửa từng chữ suốt 5 ngày mới dám đăng 1 clip nên luôn thấy việc quay bài là gánh nặng.", "Rủi ro: Bỏ cuộc hoàn toàn chỉ sau 3 tuần đầu tiên.", C.badBg, C.badBd, false]
  ];
  for (const [tag, title, desc, foot, bg, bd, win] of items) {
    const c = alFrame(body, { dir: "VERTICAL", bg, stroke: bd, strokeWeight: win ? 3 : 1.5, radius: 22, p: 28, gap: 16, wMode: "FILL", hMode: "FILL" });
    const ct = alFrame(c, { dir: "VERTICAL", gap: 12, wMode: "FILL", hMode: "HUG" });
    alPill(ct, tag, win ? C.accent : "#FFFFFF", win ? "#FFFFFF" : C.ink, bd);
    alText(ct, { text: title, font: F_DISP_BD, size: 30, color: C.ink, lh: 120, wMode: "FILL" });
    alDivider(ct);
    alText(ct, { text: desc, font: F_SANS_RG, size: 20, color: C.ink, lh: 145, wMode: "FILL" });
    const cf = alFrame(c, { dir: "VERTICAL", bg: "#FFFFFF", stroke: bd, radius: 14, p: 20, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(cf, { text: foot, font: F_SANS_BD, size: 19, color: win ? C.accent : C.bad, lh: 140, wMode: "FILL" });
  }
  const tk = alTakeawayStrip(root, "CHUẨN BỀN VỮNG", "Đạt điểm 8/10 về hình – tiếng nhưng duy trì đều 52 tuần luôn thắng điểm 10/10 mà chỉ đăng được 3 bài rồi ngưng.");
  root.insertChild(2, tk);
}
