// Bộ dựng 10 Slide Media & Auto Layout thực tế trên Figma Slides (Phần 1: Slide 1..5 — Bìa & Các cỡ Ảnh)

function buildSlide01_Cover(slideNode) {
  const { root } = createAutoSlideStage(slideNode, { slideName: "01 · Bìa Media & Auto Layout", noPadRight: true });
  root.layoutMode = "HORIZONTAL";
  root.itemSpacing = 0;

  // Cột trái: Số neo lớn
  const left = alFrame(root, { name: "Left Anchor Column", dir: "VERTICAL", bg: C.surface, mainAlign: "SPACE_BETWEEN", p: 64, w: 780, wMode: "FIXED", hMode: "FILL", clips: true });
  alPill(left, "FEDU SLIDE SYSTEM 3.0", C.surfaceWarm, C.accent, C.accent);
  alText(left, { name: "Hero Number", text: "12", font: F_HERO_NM, size: 340, color: C.accent, lh: 95, wMode: "HUG" });
  alText(left, { text: "12 Khuôn Media chuẩn tỷ lệ · 100% Auto Layout", font: F_MONO_MD, size: 19, color: C.muted, lh: 135, wMode: "FILL" });

  const vLine = figma.createRectangle();
  vLine.resize(2, 1080);
  vLine.fills = solid(C.border);
  root.appendChild(vLine);
  vLine.layoutSizingVertical = "FILL";

  // Cột phải: Stack Auto Layout tự co giãn
  const right = alFrame(root, { name: "Right Title AutoStack", dir: "VERTICAL", mainAlign: "CENTER", p: 84, gap: 26, wMode: "FILL", hMode: "FILL" });
  alText(right, { text: "Quy chuẩn Ảnh, Video & Minh họa", font: F_DISP_IT, size: 68, color: C.ink, lh: 112, wMode: "FILL" });
  alText(right, { text: "Tự động căn chỉnh bằng Auto Layout 4 tầng", font: F_SANS_BD, size: 54, color: C.ink, lh: 118, wMode: "FILL" });
  alDivider(right);
  alText(right, { text: "Thử nghiệm trực tiếp 10 bố cục thực tế: 1 ảnh tràn, 2 ảnh ngang 16:9, 2 ảnh dọc 4:5, 4 cỡ cảnh, 1–2 video, 3 video ngang Bento, 3 video dọc 9:16 và sơ đồ minh họa.", font: F_SANS_RG, size: 25, color: C.muted, lh: 148, wMode: "FILL" });
  const tip = alFrame(right, { name: "Tip Box", dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, radius: 16, px: 24, py: 18, gap: 6, wMode: "FILL", hMode: "HUG" });
  alText(tip, { text: "✓ Cách thử nhanh: Bấm đúp vào bất kỳ hộp chữ nào trên 10 trang này rồi gõ thêm 2–3 dòng, khung nền và các mục dưới sẽ tự động đẩy giãn mượt mà.", font: F_SANS_BD, size: 21, color: C.ink, lh: 142, wMode: "FILL" });
}

function buildSlide02_OnePhotoSplit(slideNode, imgMap) {
  const { root } = createAutoSlideStage(slideNode, { code: "S38", cat: "D7", slideName: "S38 · 1 Ảnh lớn Split 50-50", noPadRight: true });
  root.layoutMode = "HORIZONTAL";
  root.itemSpacing = 56;

  const left = alFrame(root, { name: "Left Analysis Stack", dir: "VERTICAL", mainAlign: "SPACE_BETWEEN", pt: 52, pb: 48, pl: 0, pr: 0, gap: 20, wMode: "FILL", hMode: "FILL" });
  const top = alFrame(left, { name: "Top Group", dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  const bRow = alFrame(top, { name: "Meta Row", dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(bRow, { text: "01 ẢNH CHỦ ĐẠO · S38", font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
  alPill(bRow, "900 × 1080 TRÀN MÉP", C.surfaceWarm, C.accent, C.accent);
  alText(top, { text: "Một nguồn sáng cửa sổ đủ tạo chiều sâu cho góc ngồi nói chuyện", font: F_DISP_BD, size: 48, color: C.ink, lh: 115, wMode: "FILL" });

  const points = [
    ["01", "Xoay mặt bàn lệch 45 độ so với cửa sổ để tạo vùng sáng – tối tự nhiên trên gương mặt."],
    ["02", "Tắt đèn huỳnh quang trên trần nhà nhằm tránh bóng đổ gắt dưới hốc mắt."],
    ["03", "Đặt máy ở ống kính 2x cách người 1.8m giúp tách gọn chủ thể khỏi hậu cảnh phía sau."]
  ];
  const listWrap = alFrame(left, { name: "Points AutoList", dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  for (const [num, txt] of points) {
    const item = alFrame(listWrap, { name: "Point " + num, dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 16, px: 22, py: 18, gap: 16, wMode: "FILL", hMode: "HUG" });
    alText(item, { text: num, font: F_MONO_MD, size: 22, color: C.accent, wMode: "HUG" });
    alText(item, { text: txt, font: F_SANS_RG, size: 22, color: C.ink, lh: 145, wMode: "FILL" });
  }

  const note = alFrame(left, { name: "Bottom Takeaway", dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, radius: 14, px: 22, py: 16, wMode: "FILL", hMode: "HUG" });
  alText(note, { text: "Kéo thả tấm ảnh bất kỳ vào khung bên phải: ảnh tự động căn giữa FILL không vỡ bố cục.", font: F_SANS_BD, size: 20, color: C.ink, lh: 138, wMode: "FILL" });

  alPhotoFrame(root, { imgKey: "img1", ratioLabel: "900 × 1080 · 1 ẢNH TRÀN MÉP", radius: 0, w: 900, wMode: "FIXED", hMode: "FILL" }, imgMap);
}

function buildSlide03_TwoHorizontalPhotos(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S39 · 2 Ảnh ngang 16-9",
    crumb: "D7 › NHÓM ẢNH · 2 ẢNH NGANG ĐỐI XỨNG",
    code: "S39",
    cat: "D7",
    ratioSpec: "2 × (840×460 · 16:9)",
    heading: "So sánh ống kính 1x đặt sát bàn và ống kính 2x lùi xa 1.8 mét"
  });

  const cols = [
    { key: "img2", ratio: "16:9 · ỐNG 1X ĐẶT GẦN", bg: C.surface, bd: C.badBd, tCol: C.bad, title: "× Góc rộng đặt gần làm loãng điểm nhìn", desc: "Đặt máy sát mặt bàn ở tiêu cự 1x khiến mép bàn cong nhẹ, toàn bộ đồ đạc phía sau lọt vào khung làm người xem phân tán." },
    { key: "img3", ratio: "16:9 · ỐNG 2X LÙI 1.8M", bg: C.goodBg, bd: C.goodBd, tCol: C.good, title: "✓ Tiêu cự 2x gom gọn vào đôi bàn tay", desc: "Bấm sang ống 2x và lùi chân máy ra 1.8 mét: đường mép tường thẳng tắp, nền thu hẹp gọn sạch, nổi rõ thao tác làm thật." }
  ];
  for (const c of cols) {
    const card = alFrame(body, { name: "Photo Column (FILL)", dir: "VERTICAL", bg: c.bg, stroke: c.bd, strokeWeight: 2, radius: 20, p: 20, gap: 18, wMode: "FILL", hMode: "FILL" });
    alPhotoFrame(card, { imgKey: c.key, ratioLabel: c.ratio, radius: 14, wMode: "FILL", hMode: "FILL" }, imgMap);
    const txtBox = alFrame(card, { name: "Text AutoStack (HUG)", dir: "VERTICAL", gap: 8, px: 6, pb: 4, wMode: "FILL", hMode: "HUG" });
    alText(txtBox, { name: "Card Title", text: c.title, font: F_SANS_BD, size: 27, color: c.tCol, lh: 125, wMode: "FILL" });
    alText(txtBox, { name: "Card Body", text: c.desc, font: F_SANS_RG, size: 22, color: C.ink, lh: 145, wMode: "FILL" });
  }
}

function buildSlide04_TwoVerticalPhotos(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S40 · 2 Ảnh dọc 4-5 + Chữ trái",
    crumb: "D7 › NHÓM ẢNH · CỘT CHỮ TRÁI + 2 ẢNH DỌC ĐIỆN THOẠI",
    code: "S40",
    cat: "D7",
    ratioSpec: "520px CHỮ + 2 × ẢNH DỌC 4:5",
    heading: "Hai ảnh quay dọc điện thoại đặt cạnh cột phân tích không bị méo hình"
  });

  // Cột trái: Chữ phân tích sâu
  const leftCol = alFrame(body, { name: "Left Prose Column", dir: "VERTICAL", mainAlign: "SPACE_BETWEEN", pr: 8, w: 520, wMode: "FIXED", hMode: "FILL" });
  const topTxt = alFrame(leftCol, { name: "Lead Stack", dir: "VERTICAL", gap: 16, wMode: "FILL", hMode: "HUG" });
  alPill(topTxt, "VÌ SAO DÙNG KHUNG NÀY?", C.surfaceWarm, C.accent, C.accent);
  alText(topTxt, { text: "Nếu lấy 2 ảnh dọc chia đôi cả chiều ngang 1920px, ảnh sẽ bị cắt cụt đầu và chân.", font: F_SANS_BD, size: 26, color: C.ink, lh: 138, wMode: "FILL" });
  alText(topTxt, { text: "Gom 2 khung ảnh dọc sang bên phải giúp giữ nguyên dáng đứng 4:5 hoặc 9:16 của điện thoại, đồng thời dành trọn cột trái để viết giải thích rõ ràng.", font: F_SANS_RG, size: 22, color: C.muted, lh: 148, wMode: "FILL" });

  const ruleBox = alFrame(leftCol, { name: "Rule Box", dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, radius: 16, p: 22, gap: 8, wMode: "FILL", hMode: "HUG" });
  alText(ruleBox, { text: "KHI SỬA TRÊN FIGMA", font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
  alText(ruleBox, { text: "Xóa bớt 1 ảnh hoặc nhân đôi thêm ảnh thứ 3 bằng Cmd+D: các khung ảnh tự chia lại chiều rộng ngay lập tức.", font: F_SANS_RG, size: 20, color: C.ink, lh: 142, wMode: "FILL" });

  // 2 Cột phải: 2 Khung ảnh dọc FILL × FILL
  const vItems = [
    { key: "img4", ratio: "4:5 DỌC · TRƯỚC", cap: "× Đứng sát tường phẳng, thiếu lớp chiều sâu", col: C.bad },
    { key: "img5", ratio: "4:5 DỌC · SAU", cap: "✓ Có tiền cảnh mặt bàn và ánh sáng xiên", col: C.good }
  ];
  for (const v of vItems) {
    const vCard = alFrame(body, { name: "Vertical Photo Card", dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 18, gap: 14, wMode: "FILL", hMode: "FILL" });
    alPhotoFrame(vCard, { imgKey: v.key, ratioLabel: v.ratio, radius: 14, wMode: "FILL", hMode: "FILL" }, imgMap);
    alText(vCard, { text: v.cap, font: F_SANS_BD, size: 22, color: v.col, lh: 132, wMode: "FILL" });
  }
}

function buildSlide05_FourVerticalGallery(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S31 · 4 Ảnh dọc cỡ cảnh",
    crumb: "D7 › NHÓM ẢNH · DẢI 4 CỠ CẢNH DỌC 9:16 / 4:5",
    code: "S31",
    cat: "D7",
    ratioSpec: "4 CỘT AUTO-FILL ĐỀU NHAU",
    heading: "Bốn cỡ cảnh nối tiếp nhau trong một đoạn video thực hành 20 giây"
  });
  body.itemSpacing = 24;
  const shots = [
    ["01 · TOÀN CẢNH", "img1", "Cho người xem biết đang ở không gian nào ngay 3 giây đầu."],
    ["02 · TRUNG CẢNH", "img6", "Thấy rõ dáng ngồi, cử chỉ đôi tay và sự tương tác tự nhiên."],
    ["03 · CẬN CẢNH", "img7", "Tập trung vào vật phẩm chính trên mặt bàn không vướng rác viền."],
    ["04 · ĐẶC TẢ", "img8", "Ghi lại chi tiết bề mặt, làn khói hoặc nét bút chứng minh tay nghề."]
  ];
  for (const [label, k, desc] of shots) {
    const c = alFrame(body, { name: label, dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 16, gap: 12, wMode: "FILL", hMode: "FILL" });
    alPhotoFrame(c, { imgKey: k, ratioLabel: label, radius: 12, wMode: "FILL", hMode: "FILL" }, imgMap);
    alText(c, { text: desc, font: F_SANS_RG, size: 20, color: C.ink, lh: 140, wMode: "FILL" });
  }
}

// Phần 2 figma_media_builders.js: Slide 6..10 (1 Video, 2 Video, 3 Video ngang Bento 1+2, 3 Video dọc 9:16, Minh họa Sơ đồ => Ảnh)

function buildSlide06_SingleHeroVideo(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S33 · 1 Video 16-9 + 3 Thẻ mổ xẻ",
    crumb: "D7 › NHÓM VIDEO · 1 VIDEO CHỦ ĐẠO 16:9 & MỔ XẺ KỸ THUẬT",
    code: "S33",
    cat: "D7",
    ratioSpec: "1024×576 VIDEO + CỘT MỔ XẺ",
    heading: "Phân tích video mẫu: Giữ khung tĩnh 5 giây và đổi góc lệch 30 độ"
  });

  const leftWrap = alFrame(body, { name: "Left Video Column", dir: "VERTICAL", gap: 16, w: 1024, wMode: "FIXED", hMode: "FILL" });
  alVideoFrame(leftWrap, {
    imgKey: "img2",
    spec: "16:9 · 0:54 · MẪU CHUẨN",
    title: "@bzhvng · Nhịp cắt 3 cỡ cảnh tĩnh",
    linkLabel: "▶ Mở YouTube ↗",
    url: "https://www.youtube.com/watch?v=oQGDp775XDw",
    wMode: "FILL",
    hMode: "FILL"
  }, imgMap);
  const vFoot = alFrame(leftWrap, { name: "Video Note", dir: "HORIZONTAL", bg: C.surfaceWarm, stroke: C.accent, radius: 14, px: 20, py: 16, wMode: "FILL", hMode: "HUG", crossAlign: "CENTER" });
  alText(vFoot, { text: "Bấm trực tiếp vào nút trắng trên góc phải dưới khung video để mở thẳng YouTube khi đang thuyết trình.", font: F_SANS_BD, size: 20, color: C.ink, lh: 138, wMode: "FILL" });

  const rightStack = alFrame(body, { name: "Right Breakdown Stack", dir: "VERTICAL", gap: 18, wMode: "FILL", hMode: "FILL" });
  const notes = [
    ["01 · NHỊP MỞ 3 GIÂY", "Vào thẳng cảnh tay mở cửa bước vào phòng, không mất thời gian đứng chào hỏi."],
    ["02 · GÓC LỆCH ≥ 30°", "Mỗi lần cắt sang cảnh tiếp theo, người quay đều dời chân sang ngang tạo cảm giác liền mạch."],
    ["03 · ÂM THANH THẬT", "Giữ tiếng bước chân và tiếng đặt tách trà nhẹ bên dưới lớp nhạc nền dịu."]
  ];
  for (const [k, d] of notes) {
    const card = alFrame(rightStack, { name: k, dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 24, gap: 8, mainAlign: "CENTER", wMode: "FILL", hMode: "FILL" });
    alText(card, { text: k, font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
    alText(card, { text: d, font: F_SANS_RG, size: 22, color: C.ink, lh: 145, wMode: "FILL" });
  }
}

function buildSlide07_TwoVideosCompare(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S41 · 2 Video 16-9 đối chiếu",
    crumb: "D7 › NHÓM VIDEO · 2 VIDEO NGANG ĐẶT CẠNH NHAU",
    code: "S41",
    cat: "D7",
    ratioSpec: "2 × (840×465 · 16:9)",
    heading: "Đối chiếu hai cách quay cùng một không gian: Lia máy và Khóa khung tĩnh"
  });

  const vids = [
    { key: "img3", spec: "16:9 · CLIP ĐỐI CHỨNG 01", title: "Cách cũ · Lia máy liên tục qua lại", url: "https://www.youtube.com/watch?v=TSuF_G8fIO8", col: C.bad, head: "× Lia máy nhanh làm nhòe chi tiết", desc: "Người xem không kịp nhìn rõ không gian phòng, mắt bị mỏi ngay sau 4 giây đầu tiên." },
    { key: "img6", spec: "16:9 · CLIP ĐỐI CHỨNG 02", title: "Cách chuẩn · Ghép 3 khung tĩnh 5 giây", url: "https://www.youtube.com/watch?v=LTSBG6ltFTA", col: C.good, head: "✓ Khóa chân máy giúp hình trong và sang", desc: "Đặt máy yên tại chỗ, để ánh nắng và cử động mở rèm tự diễn ra êm ái bên trong khung." }
  ];
  for (const v of vids) {
    const col = alFrame(body, { name: "Video Compare Col", dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 20, gap: 16, wMode: "FILL", hMode: "FILL" });
    alVideoFrame(col, { imgKey: v.key, spec: v.spec, title: v.title, url: v.url, wMode: "FILL", hMode: "FILL" }, imgMap);
    const tBox = alFrame(col, { name: "Video Caption AutoStack", dir: "VERTICAL", gap: 8, px: 6, pb: 4, wMode: "FILL", hMode: "HUG" });
    alText(tBox, { text: v.head, font: F_SANS_BD, size: 26, color: v.col, lh: 125, wMode: "FILL" });
    alText(tBox, { text: v.desc, font: F_SANS_RG, size: 22, color: C.ink, lh: 145, wMode: "FILL" });
  }
}

function buildSlide08_ThreeHorizontalVideosBento(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S43 · 3 Video ngang Bento (1 Chính + 2 Phụ)",
    crumb: "D7 › NHÓM VIDEO · 3 VIDEO NGANG 16:9 (GIẢI PHÁP BENTO 1 CHÍNH + 2 PHỤ)",
    code: "S43",
    cat: "D7",
    ratioSpec: "1036×582 CHÍNH + 2 × (644×310)",
    heading: "Ba video ngang trên một trang: Một clip chính lớn và hai clip bổ trợ xếp chồng"
  });

  // Trái: 1 Video chính lớn 16:9 (FILL chiều cao tự nhường chỗ khi thêm chữ dưới!)
  const leftHero = alFrame(body, { name: "Main Hero Video Card", dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, strokeWeight: 2, radius: 20, p: 20, gap: 16, w: 1036, wMode: "FIXED", hMode: "FILL" });
  alVideoFrame(leftHero, {
    imgKey: "img1",
    spec: "VIDEO 01 (CHÍNH) · 16:9 · 1:12",
    title: "@jeromememe · Trọn mạch 3 cỡ cảnh thực tế",
    url: "https://www.youtube.com/watch?v=NzTg7-1QFDQ",
    wMode: "FILL",
    hMode: "FILL"
  }, imgMap);
  const hTxt = alFrame(leftHero, { name: "Hero Summary", dir: "VERTICAL", gap: 6, px: 6, pb: 4, wMode: "FILL", hMode: "HUG" });
  alText(hTxt, { text: "★ Điểm trọng tâm ở Video 01: Tận dụng ánh sáng tự nhiên và nhịp cắt đúng lúc tay đang làm", font: F_SANS_BD, size: 23, color: C.ink, lh: 132, wMode: "FILL" });
  alText(hTxt, { text: "Đặt 1 video chính lớn giúp cả hội trường nhìn rõ chi tiết, tránh lỗi xếp 3 ô ngang bé tí làm trống mặt trang.", font: F_SANS_RG, size: 20, color: C.muted, lh: 140, wMode: "FILL" });

  // Phải: 2 Video phụ xếp chồng FILL × FILL
  const rightCol = alFrame(body, { name: "Secondary 2 Videos Stack", dir: "VERTICAL", gap: 22, wMode: "FILL", hMode: "FILL" });
  const subs = [
    ["img4", "VIDEO 02 · 0:35", "Mở đầu bằng câu hỏi", "https://www.youtube.com/watch?v=scx4FbGs3PU", "02 · Bắt đầu ngay bằng tình huống của khách"],
    ["img7", "VIDEO 03 · 0:41", "Cận cảnh món ăn nóng", "https://www.youtube.com/watch?v=Ke-guluL8lk", "03 · Đặt máy thấp ngang tầm mặt bàn"]
  ];
  for (const [k, sp, tt, u, cap] of subs) {
    const sCard = alFrame(rightCol, { name: sp, dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 18, p: 16, gap: 10, wMode: "FILL", hMode: "FILL" });
    alVideoFrame(sCard, { imgKey: k, spec: sp, title: tt, linkLabel: "▶ Mở clip ↗", url: u, wMode: "FILL", hMode: "FILL" }, imgMap);
    alText(sCard, { text: cap, font: F_SANS_BD, size: 21, color: C.ink, lh: 130, wMode: "FILL" });
  }
}

function buildSlide09_ThreeVerticalVideos916(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S42 · 3 Video dọc 9-16 (Reels / TikTok)",
    crumb: "D7 › NHÓM VIDEO · 3 VIDEO DỌC ĐIỆN THOẠI 9:16 KÈM GHI CHÚ CẠNH BÊN",
    code: "S42",
    cat: "D7",
    ratioSpec: "3 × THẺ NGANG (KHUNG 9:16 + CHỮ)",
    heading: "Ba video quay dọc điện thoại (9:16) giữ nguyên khung đứng kèm ghi chú"
  });
  body.itemSpacing = 24;
  const reels = [
    ["img5", "9:16 · 0:24", "CLIP 01 · XE ĐÓN", "Ghép 3 góc tĩnh", "Mở cửa xe → Bước lên → Đặt hành lý gọn gàng, mỗi cảnh giữ đúng 4 giây.", "https://www.youtube.com/watch?v=jSwmbzRnDZs"],
    ["img7", "9:16 · 0:28", "CLIP 02 · ẨM THỰC", "Đón sáng ngược nhẹ", "Quay ống 2x ngang miệng bát phở để thấy rõ làn khói bốc lên trên nền sẫm.", "https://www.youtube.com/watch?v=x707GNHazNY"],
    ["img8", "9:16 · 0:31", "CLIP 03 · KẾT BÀI", "Khoảng nghỉ 3 giây", "Nói xong câu cuối giữ ánh mắt điềm tĩnh thêm 3 giây trước khi chuyển cảnh.", "https://www.youtube.com/watch?v=yF-7NmYLAzo"]
  ];
  for (const [k, sp, badge, head, desc, u] of reels) {
    const card = alFrame(body, { name: badge, dir: "HORIZONTAL", bg: C.surface, stroke: C.border, radius: 20, p: 16, gap: 18, wMode: "FILL", hMode: "FILL" });
    alVideoFrame(card, { imgKey: k, spec: sp, title: "", linkLabel: "▶ Mở ↗", url: u, w: 270, wMode: "FIXED", hMode: "FILL" }, imgMap);
    const info = alFrame(card, { name: "Reel Notes AutoStack", dir: "VERTICAL", mainAlign: "SPACE_BETWEEN", py: 6, wMode: "FILL", hMode: "FILL" });
    const top = alFrame(info, { name: "Top", dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
    alText(top, { text: badge, font: F_MONO_MD, size: 17, color: C.accent, wMode: "HUG" });
    alText(top, { text: head, font: F_SANS_BD, size: 25, color: C.ink, lh: 125, wMode: "FILL" });
    alText(top, { text: desc, font: F_SANS_RG, size: 20, color: C.muted, lh: 145, wMode: "FILL" });
    alPill(info, "↗ Link clip mẫu", C.surfaceWarm, C.accent, C.accent, u);
  }
}

function buildSlide10_DiagramToPhoto(slideNode, imgMap) {
  const { body } = createAutoSlideStage(slideNode, {
    slideName: "S44 · Minh họa Sơ đồ góc máy => Ảnh kết quả",
    crumb: "D7 › NHÓM MINH HỌA · SƠ ĐỒ MẶT BẰNG ĐẶT MÁY ⇒ KHUNG HÌNH THU ĐƯỢC",
    code: "S44",
    cat: "D7",
    ratioSpec: "SƠ ĐỒ 740px ⇒ ẢNH KẾT QUẢ",
    heading: "Minh họa vị trí đặt máy đón sáng cửa sổ 45 độ và bức ảnh thực tế"
  });
  body.counterAxisAlignItems = "CENTER";

  const leftCard = alFrame(body, { name: "Diagram Setup Card", dir: "VERTICAL", bg: C.surface, stroke: C.border, radius: 20, p: 24, gap: 14, mainAlign: "SPACE_BETWEEN", w: 740, wMode: "FIXED", hMode: "FILL" });
  alText(leftCard, { text: "01 · SƠ ĐỒ MẶT BẰNG NHÌN TỪ TRÊN XUỐNG", font: F_MONO_MD, size: 18, color: C.accent, wMode: "HUG" });
  const svgDiagram = `<svg width="680" height="470" viewBox="0 0 680 470" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="16" width="648" height="438" rx="20" fill="#FFFFFF" stroke="#DFD7C5" stroke-width="3"/>
    <rect x="36" y="100" width="22" height="250" rx="8" fill="#0284C7"/>
    <path d="M68 145 L300 210 M68 225 L300 225 M68 305 L300 240" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 6"/>
    <rect x="270" y="170" width="190" height="110" rx="14" fill="#F4EFE4" stroke="#57534E" stroke-width="3"/>
    <circle cx="365" cy="122" r="28" fill="#16181C"/>
    <rect x="455" y="365" width="120" height="46" rx="10" fill="#B45309"/>
    <line x1="495" y1="365" x2="385" y2="152" stroke="#B45309" stroke-width="3.5" stroke-dasharray="7 5"/>
    <circle cx="385" cy="152" r="7" fill="#B45309"/>
  </svg>`;
  const diagNode = figma.createNodeFromSvg(svgDiagram);
  diagNode.name = "Top-Down Lighting Diagram";
  leftCard.appendChild(diagNode);
  const legendRow = alFrame(leftCard, { name: "Diagram Legend AutoRow", dir: "HORIZONTAL", gap: 10, wMode: "FILL", hMode: "HUG" });
  alPill(legendRow, "■ Xanh: Cửa sổ sáng", "#E0F2FE", "#0369A1", "#7DD3FC");
  alPill(legendRow, "● Đen: Người ngồi", "#F4F4F5", "#18181B", "#D4D4D8");
  alPill(legendRow, "■ Nâu: Máy 2x · 45°", C.surfaceWarm, C.accent, C.accent);

  const arrowSvg = `<svg width="64" height="44" viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 16 H46 M6 28 H46 M38 6 L56 22 L38 38" stroke="#B45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const arrNode = figma.createNodeFromSvg(arrowSvg);
  body.appendChild(arrNode);

  const rightCard = alFrame(body, { name: "Output Photo Card", dir: "VERTICAL", bg: C.surfaceWarm, stroke: C.accent, strokeWeight: 2, radius: 20, p: 22, gap: 14, wMode: "FILL", hMode: "FILL" });
  alPhotoFrame(rightCard, { imgKey: "img6", ratioLabel: "02 · HÌNH THU ĐƯỢC TRÊN MÁY (ỐNG 2X · 1.8M)", radius: 14, wMode: "FILL", hMode: "FILL" }, imgMap);
  alText(rightCard, { text: "✓ Gương mặt nổi khối sáng – tối tự nhiên, hậu cảnh phía sau dịu mắt không cần đèn phòng cầu kỳ.", font: F_SANS_BD, size: 22, color: C.ink, lh: 140, wMode: "FILL" });
}
