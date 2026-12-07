// Động cơ Auto Layout 4 Tầng chuẩn Figma Slides API v3 (0% tọa độ cứng gây đè chữ)
const F_DISP_IT = { family: "FD Freight Display", style: "Medium Italic" };
const F_DISP_BD = { family: "FD Freight Display", style: "Bold" };
const F_SANS_RG = { family: "FD Aeonik", style: "Regular" };
const F_SANS_BD = { family: "FD Aeonik", style: "Bold" };
const F_MONO_MD = { family: "JetBrains Mono", style: "Medium" };
const F_HERO_NM = { family: "FD Monument Grotesk", style: "Bold" };

async function loadAllMediaFonts() {
  const list = [F_DISP_IT, F_DISP_BD, F_SANS_RG, F_SANS_BD, F_MONO_MD, F_HERO_NM];
  for (const f of list) {
    await figma.loadFontAsync(f);
  }
}

function solid(hex, opacity = 1) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return [{ type: "SOLID", color: { r, g, b }, opacity }];
}

const C = {
  bg: "#FFFFFF",
  surface: "#FBF8F1",
  surfaceWarm: "#FDF2D4",
  ink: "#16181C",
  muted: "#57534E",
  border: "#DFD7C5",
  accent: "#B45309",
  good: "#059669",
  goodBg: "#ECFDF5",
  goodBd: "#6EE7B7",
  bad: "#DC2626",
  badBg: "#FEF2F2",
  badBd: "#FCA5A5"
};

// Khởi tạo Frame Auto Layout chuẩn: appendChild trước -> gán layoutSizingHorizontal/Vertical sau
function alFrame(parent, opts = {}) {
  const f = figma.createFrame();
  f.name = opts.name || "AutoFrame";
  f.fills = opts.bg ? solid(opts.bg, opts.bgOpacity !== undefined ? opts.bgOpacity : 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight || 1.5;
  } else {
    f.strokes = [];
  }
  f.cornerRadius = opts.radius !== undefined ? opts.radius : 0;
  f.clipsContent = opts.clips !== undefined ? opts.clips : false;

  f.layoutMode = opts.dir || "VERTICAL";
  f.itemSpacing = opts.gap !== undefined ? opts.gap : 16;
  f.paddingTop = opts.pt !== undefined ? opts.pt : (opts.py !== undefined ? opts.py : (opts.p || 0));
  f.paddingBottom = opts.pb !== undefined ? opts.pb : (opts.py !== undefined ? opts.py : (opts.p || 0));
  f.paddingLeft = opts.pl !== undefined ? opts.pl : (opts.px !== undefined ? opts.px : (opts.p || 0));
  f.paddingRight = opts.pr !== undefined ? opts.pr : (opts.px !== undefined ? opts.px : (opts.p || 0));
  f.primaryAxisAlignItems = opts.mainAlign || "MIN";
  f.counterAxisAlignItems = opts.crossAlign || "MIN";

  if (opts.w || opts.h) {
    f.resize(opts.w || 100, opts.h || 100);
  }
  parent.appendChild(f);

  if (parent.layoutMode && parent.layoutMode !== "NONE") {
    f.layoutSizingHorizontal = opts.wMode || (opts.w ? "FIXED" : "FILL");
    f.layoutSizingVertical = opts.hMode || (opts.h ? "FIXED" : "HUG");
  } else {
    f.x = opts.x || 0;
    f.y = opts.y || 0;
  }
  return f;
}

// Khởi tạo Khối Chữ Co Giãn Tự Động (Khởi tạo sẵn width 600px trước khi bật HEIGHT để vĩnh viễn chống lỗi chữ dọc 0px!)
function alText(parent, opts = {}) {
  const t = figma.createText();
  t.name = opts.name || "Text";
  t.fontName = opts.font || F_SANS_RG;
  t.fontSize = opts.size || 23;
  t.fills = solid(opts.color || C.ink, opts.opacity !== undefined ? opts.opacity : 1);
  t.lineHeight = { unit: "PERCENT", value: opts.lh || 140 };
  if (opts.align) t.textAlignHorizontal = opts.align;
  t.resize(opts.initW || 600, 40);
  t.characters = String(opts.text || " ");
  parent.appendChild(t);

  if (opts.url && t.characters.trim().length > 0) {
    t.setRangeHyperlink(0, t.characters.length, { type: "URL", value: opts.url });
  }

  const wMode = opts.wMode || "FILL";
  if (parent.layoutMode && parent.layoutMode !== "NONE") {
    if (wMode === "HUG") {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
      t.layoutSizingHorizontal = "HUG";
      t.layoutSizingVertical = "HUG";
    } else {
      t.textAutoResize = "HEIGHT";
      t.layoutSizingHorizontal = "FILL";
      t.layoutSizingVertical = "HUG";
    }
  }
  return t;
}

// Dải Đúc Kết Đáy Trang (Takeaway Strip · HUG) — Giữ tỷ lệ vàng cho các thẻ phía trên không bị kéo dài ngoằng rỗng ruột
function alTakeawayStrip(parent, label, text, dark = false) {
  const bar = alFrame(parent, {
    name: "#takeaway · Bottom Action Bar (HUG)",
    dir: "HORIZONTAL",
    bg: dark ? "#1E2129" : C.surfaceWarm,
    stroke: dark ? "#F59E0B" : C.accent,
    strokeWeight: 1.5,
    radius: 16,
    px: 26,
    py: 16,
    gap: 18,
    crossAlign: "CENTER",
    wMode: "FILL",
    hMode: "HUG"
  });
  alPill(bar, label, dark ? "#F59E0B" : "#16181C", dark ? "#13151A" : "#FBBF24");
  alText(bar, { text, font: F_SANS_BD, size: 21, color: dark ? "#FFFFFF" : C.ink, lh: 136, wMode: "FILL" });
  return bar;
}

function alDivider(parent, colorHex = C.border) {
  const line = figma.createRectangle();
  line.name = "Divider";
  line.resize(100, 1.5);
  line.fills = solid(colorHex);
  parent.appendChild(line);
  line.layoutSizingHorizontal = "FILL";
  line.layoutSizingVertical = "FIXED";
  return line;
}

function alPill(parent, text, bgHex, textHex, borderHex = null, url = null) {
  const pill = alFrame(parent, {
    name: "Pill · " + text.slice(0, 18),
    dir: "HORIZONTAL",
    bg: bgHex,
    stroke: borderHex,
    strokeWeight: 1.5,
    radius: 999,
    px: 16,
    py: 7,
    gap: 8,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    wMode: "HUG",
    hMode: "HUG"
  });
  alText(pill, { text, font: F_MONO_MD, size: 17, color: textHex, lh: 120, wMode: "HUG", url });
  return pill;
}

function resolveSyncImageFill(imgKey, imgSource) {
  if (!imgKey) return null;
  if (typeof imgHashMap !== "undefined" && imgHashMap.has(imgKey)) {
    const h = imgHashMap.get(imgKey);
    try { if (figma.getImageByHash(h)) return h; } catch (_) {}
  }
  const raw = imgSource ? (imgSource.imageBytes ? imgSource.imageBytes[imgKey] : imgSource[imgKey]) : null;
  if (!raw) return null;
  let img = null;
  if (raw instanceof Uint8Array || ArrayBuffer.isView(raw)) {
    img = figma.createImage(raw instanceof Uint8Array ? raw : new Uint8Array(raw.buffer));
  } else if (typeof raw === "string") {
    img = figma.createImage(figma.base64Decode(raw));
  }
  if (img && typeof imgHashMap !== "undefined") {
    imgHashMap.set(imgKey, img.hash);
  }
  return img ? img.hash : null;
}

// Khung Ảnh thông minh: tự động FILL ảnh từ Cache/Uint8Array + nhãn góc Auto Layout bám biên khi co kéo
function alPhotoFrame(parent, opts, imgMap) {
  const box = alFrame(parent, {
    name: "Photo · " + (opts.ratioLabel || "Media"),
    dir: "VERTICAL",
    radius: opts.radius !== undefined ? opts.radius : 16,
    clips: true,
    p: 16,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "MIN",
    w: opts.w,
    h: opts.h,
    wMode: opts.wMode || (opts.w ? "FIXED" : "FILL"),
    hMode: opts.hMode || (opts.h ? "FIXED" : "FILL")
  });
  const hash = resolveSyncImageFill(opts.imgKey, imgMap);
  if (hash) {
    box.fills = [
      { type: "IMAGE", imageHash: hash, scaleMode: "FILL" },
      { type: "SOLID", color: { r: 0.06, g: 0.07, b: 0.09 }, opacity: 0.14 }
    ];
  } else {
    box.fills = solid("#E5E0D5");
  }
  if (opts.ratioLabel) {
    const tag = alFrame(box, { name: "Ratio Badge", dir: "HORIZONTAL", bg: "#16181C", bgOpacity: 0.78, radius: 8, px: 12, py: 5, wMode: "HUG", hMode: "HUG" });
    alText(tag, { text: opts.ratioLabel, font: F_MONO_MD, size: 16, color: "#FFFFFF", lh: 115, wMode: "HUG" });
  }
  return box;
}

// Khung Video thông minh 3 tầng Auto Layout: Nhãn tỷ lệ đầu + Nút Play giữa + Nút Hyperlink YouTube dưới chân
function alVideoFrame(parent, opts, imgMap) {
  const box = alFrame(parent, {
    name: "Video · " + (opts.title || "Clip"),
    dir: "VERTICAL",
    radius: opts.radius !== undefined ? opts.radius : 16,
    clips: true,
    p: 18,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "MIN",
    w: opts.w,
    h: opts.h,
    wMode: opts.wMode || (opts.w ? "FIXED" : "FILL"),
    hMode: opts.hMode || (opts.h ? "FIXED" : "FILL")
  });
  const hash = resolveSyncImageFill(opts.imgKey, imgMap);
  if (hash) {
    box.fills = [
      { type: "IMAGE", imageHash: hash, scaleMode: "FILL" },
      { type: "SOLID", color: { r: 0.05, g: 0.06, b: 0.09 }, opacity: 0.36 }
    ];
  } else {
    box.fills = solid("#1E212B");
  }

  // Hàng 1: Tỷ lệ + Thời lượng
  const topRow = alFrame(box, { name: "Top Meta", dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  const rTag = alFrame(topRow, { name: "Spec", dir: "HORIZONTAL", bg: "#0F1117", bgOpacity: 0.82, radius: 8, px: 12, py: 5, wMode: "HUG", hMode: "HUG" });
  alText(rTag, { text: opts.spec || "16:9 · 0:42", font: F_MONO_MD, size: 16, color: "#FFFFFF", lh: 115, wMode: "HUG" });

  // Hàng 2: Nút Play chính tâm
  const midRow = alFrame(box, { name: "Play Center", dir: "HORIZONTAL", mainAlign: "CENTER", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  const playSvg = `<svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="34" cy="34" r="34" fill="#E11D48"/><polygon points="28,21 48,34 28,47" fill="#FFFFFF"/></svg>`;
  const playNode = figma.createNodeFromSvg(playSvg);
  playNode.name = "Play Icon";
  midRow.appendChild(playNode);

  // Hàng 3: Tiêu đề clip + Nút Pill gắn Hyperlink YouTube thật (Nút luôn giữ HUG không bị ép hẹp)
  const botRow = alFrame(box, { name: "Bottom Link Row", dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", gap: 14, wMode: "FILL", hMode: "HUG" });
  if (opts.title) {
    alText(botRow, { text: opts.title, font: F_SANS_BD, size: 19, color: "#FFFFFF", lh: 125, wMode: "FILL" });
  } else {
    const spacer = alFrame(botRow, { name: "Spacer", dir: "HORIZONTAL", wMode: "FILL", hMode: "HUG" });
    spacer.resize(10, 2);
  }
  alPill(botRow, opts.linkLabel || "▶ Mở YouTube ↗", "#FFFFFF", "#16181C", null, opts.url || "https://www.youtube.com/watch?v=oQGDp775XDw");
  return box;
}

// Khung Sân Khấu Gốc 1920×1080 — 100% Auto Layout Dọc (Header HUG -> Body FILL -> Footer HUG) + Dual Semantic Binding cho Web Exporter
function createAutoSlideStage(slideNode, meta) {
  for (const ch of [...slideNode.children]) {
    ch.remove();
  }
  const isDark = !!meta.dark;
  const bgHex = isDark ? "#13151A" : C.bg;
  const inkHex = isDark ? "#F8FAFC" : C.ink;
  const mutedHex = isDark ? "#A1A1AA" : C.muted;
  const borderHex = isDark ? "#323642" : C.border;
  const code = meta.code || "S01";
  const cat = meta.cat || "D1";

  slideNode.fills = solid(bgHex);
  try {
    slideNode.setPluginData("fedu_frame_id", code);
    slideNode.setPluginData("fedu_category", cat);
    slideNode.setPluginData("fedu_theme", isDark ? "dark" : "light");
  } catch (e) {}
  if (meta.slideName) {
    try { slideNode.name = meta.slideName; } catch (e) {}
  }

  const root = alFrame(slideNode, {
    name: "Stage · [" + code + "] · 1920×1080",
    dir: "VERTICAL",
    bg: bgHex,
    w: 1920,
    h: 1080,
    pt: meta.noPadRight ? 0 : 46,
    pb: meta.noPadRight ? 0 : 40,
    pl: meta.noPadAll ? 0 : 88,
    pr: (meta.noPadRight || meta.noPadAll) ? 0 : 88,
    gap: meta.noPadRight ? 0 : 22,
    clips: true
  });

  if (meta.noPadRight || meta.noPadAll) return { root, body: root };

  // Tầng 1: Header Stack (HUG cao — gõ tiêu đề thành 2 dòng sẽ tự đẩy Body xuống!)
  const header = alFrame(root, { name: "#header · Header Stack (HUG)", dir: "VERTICAL", gap: 10, wMode: "FILL", hMode: "HUG" });
  const topBar = alFrame(header, { name: "#topbar · Breadcrumb & Spec Bar", dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", wMode: "FILL", hMode: "HUG" });
  alText(topBar, { name: "#crumb", text: meta.crumb || (cat + " › HỆ KHUNG SLIDE 3.0"), font: F_MONO_MD, size: 18, color: mutedHex, lh: 120, wMode: "HUG" });
  const rightBadges = alFrame(topBar, { name: "Badges", dir: "HORIZONTAL", gap: 10, wMode: "HUG", hMode: "HUG" });
  if (meta.ratioSpec) alPill(rightBadges, meta.ratioSpec, isDark ? "#27272A" : C.surfaceWarm, isDark ? "#FBBF24" : C.accent, isDark ? "#F59E0B" : C.accent);
  alPill(rightBadges, code, isDark ? "#1E2129" : C.surface, inkHex, borderHex);

  if (meta.heading) {
    alText(header, { name: "#heading", text: meta.heading, font: F_DISP_BD, size: meta.headingSize || 46, color: inkHex, lh: 115, wMode: "FILL" });
  }
  if (meta.subtitle) {
    alText(header, { name: "#subtitle", text: meta.subtitle, font: F_SANS_RG, size: 22, color: mutedHex, lh: 138, wMode: "FILL" });
  }

  // Tầng 2: Body Area (FILL ngang × FILL cao — tự động co giãn chiếm trọn khoảng trống còn lại!)
  const body = alFrame(root, {
    name: "#body · Body Stage (FILL × FILL)",
    dir: meta.bodyDir || "HORIZONTAL",
    gap: meta.bodyGap !== undefined ? meta.bodyGap : 28,
    wMode: "FILL",
    hMode: "FILL"
  });

  // Tầng 3: Footer Bar (HUG cao)
  const footer = alFrame(root, { name: "#footer · Footer Bar (HUG)", dir: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", pt: 8, wMode: "FILL", hMode: "HUG" });
  alText(footer, { name: "#foot_left", text: meta.footLeft || ("Nguyễn Đức Việt · Bộ mẫu chuẩn [" + code + "] · Tự động co kéo Auto Layout"), font: F_SANS_RG, size: 18, color: mutedHex, lh: 120, wMode: "HUG" });
  alText(footer, { name: "#foot_right", text: meta.footRight || (cat + " · " + code + " · 1920 × 1080"), font: F_MONO_MD, size: 18, color: mutedHex, lh: 120, wMode: "HUG" });

  return { root, header, body, footer };
}
