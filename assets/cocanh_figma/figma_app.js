(function () {
  const b64Cache = {};

  function showToast(msg, isWarn) {
    let el = document.getElementById("fg-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "fg-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = "fg-toast show" + (isWarn ? " warn" : "");
    clearTimeout(window.__fgToastTimer);
    window.__fgToastTimer = setTimeout(() => {
      el.className = "fg-toast";
    }, 2800);
  }

  async function writeTextSafe(str) {
    try {
      await navigator.clipboard.writeText(str);
      return true;
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = str;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    }
  }

  async function loadImgInfo(src) {
    if (b64Cache[src]) return b64Cache[src];
    const resp = await fetch(src);
    const blob = await resp.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
    const dims = await new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve({ w: im.naturalWidth || 1080, h: im.naturalHeight || 1080 });
      im.onerror = () => resolve({ w: 1080, h: 1080 });
      im.src = dataUrl;
    });
    b64Cache[src] = { blob, dataUrl, w: dims.w, h: dims.h };
    return b64Cache[src];
  }

  function escXml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrapLines(text, maxChars) {
    const words = String(text || "").trim().split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      if (!cur) {
        cur = w;
      } else if ((cur + " " + w).length <= maxChars) {
        cur += " " + w;
      } else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  window.copyPngToFigma = async function (src, btn, forceSvgWrap) {
    const oldTxt = btn ? btn.textContent : "";
    if (btn) btn.textContent = "⏳ Đang chép...";
    try {
      const info = await loadImgInfo(src);
      let copiedBinary = false;
      if (!forceSvgWrap && navigator.clipboard && window.ClipboardItem) {
        try {
          const pngBlob = info.blob.type === "image/png" ? info.blob : new Blob([info.blob], { type: "image/png" });
          await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
          copiedBinary = true;
        } catch (_) {
          copiedBinary = false;
        }
      }
      if (!copiedBinary) {
        const svg1to1 = `<svg width="${info.w}" height="${info.h}" viewBox="0 0 ${info.w} ${info.h}" fill="none" xmlns="http://www.w3.org/2000/svg"><image width="${info.w}" height="${info.h}" href="${info.dataUrl}"/></svg>`;
        await writeTextSafe(svg1to1);
      }
      if (btn) {
        btn.textContent = "✅ Đã copy! Qua Figma bấm Cmd+V";
        setTimeout(() => (btn.textContent = oldTxt), 2000);
      }
      showToast("✅ Đã chép ảnh sắc nét — sang Figma bấm Cmd + V để dán!");
    } catch (err) {
      if (btn) btn.textContent = oldTxt;
      showToast("Hãy chuột phải lên ảnh chọn Sao chép hình ảnh hoặc kéo thả sang Figma", true);
    }
  };

  window.captureVideoFrameToFigma = async function (vidId, posterSrc, btn) {
    const vid = document.getElementById(vidId);
    const oldTxt = btn ? btn.textContent : "";
    if (btn) btn.textContent = "⏳ Đang chụp khung...";
    try {
      if (vid && vid.videoWidth > 0 && vid.readyState >= 2) {
        vid.pause();
        const cv = document.createElement("canvas");
        cv.width = vid.videoWidth;
        cv.height = vid.videoHeight;
        cv.getContext("2d").drawImage(vid, 0, 0, cv.width, cv.height);
        const dataUrl = cv.toDataURL("image/png");
        let okBin = false;
        if (navigator.clipboard && window.ClipboardItem) {
          try {
            const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            okBin = true;
          } catch (_) {
            okBin = false;
          }
        }
        if (!okBin) {
          const svg = `<svg width="${cv.width}" height="${cv.height}" viewBox="0 0 ${cv.width} ${cv.height}" xmlns="http://www.w3.org/2000/svg"><image width="${cv.width}" height="${cv.height}" href="${dataUrl}"/></svg>`;
          await writeTextSafe(svg);
        }
        const sec = vid.currentTime.toFixed(1);
        if (btn) {
          btn.textContent = `✅ Đã chụp ở ${sec}s! Cmd+V vào Figma`;
          setTimeout(() => (btn.textContent = oldTxt), 2200);
        }
        showToast(`✅ Đã chụp khung hình giây ${sec}s (${cv.width}×${cv.height} PNG) — sang Figma bấm Cmd + V!`);
        return;
      }
      await window.copyPngToFigma(posterSrc, btn, false);
    } catch (_) {
      await window.copyPngToFigma(posterSrc, btn, true);
    }
  };

  window.__fgHelpers = { showToast, writeTextSafe, loadImgInfo, escXml, wrapLines };
})();

(function () {
  const { showToast, writeTextSafe, loadImgInfo, escXml, wrapLines } = window.__fgHelpers;

  async function buildSlideSvgBody(s, sIdx, ox) {
    const defs = [];
    const parts = [];
    const font = "Inter, 'Be Vietnam Pro', -apple-system, sans-serif";

    parts.push(`<g id="${escXml(s.id)}" transform="translate(${ox}, 0)">`);
    parts.push(`<rect x="0" y="0" width="1920" height="1080" rx="24" fill="#FAF8F4"/>`);
    parts.push(`<rect x="64" y="56" width="380" height="40" rx="20" fill="#EFEAE1"/>`);
    parts.push(`<text x="86" y="82" font-family="${font}" font-size="16" font-weight="700" fill="#7C5E3C">${escXml(s.badge)}</text>`);

    const titleLines = wrapLines(s.title, 38);
    let curY = 148;
    for (const tl of titleLines) {
      parts.push(`<text x="64" y="${curY}" font-family="${font}" font-size="42" font-weight="800" fill="#18181B">${escXml(tl)}</text>`);
      curY += 54;
    }
    parts.push(`<text x="64" y="${curY + 4}" font-family="${font}" font-size="20" font-weight="500" fill="#52525B">${escXml(s.subtitle)}</text>`);
    curY += 42;

    function drawBulletBox(boxTitle, bullets, accentBg, accentStroke, badgeColor) {
      const startY = curY;
      let innerY = startY + 44;
      const textEls = [];
      textEls.push(`<text x="92" y="${innerY}" font-family="${font}" font-size="21" font-weight="800" fill="${badgeColor}">${escXml(boxTitle)}</text>`);
      innerY += 36;
      for (const b of bullets) {
        const full = `${b.lead} ${b.body}`;
        const bLines = wrapLines(full, 54);
        textEls.push(`<circle cx="98" cy="${innerY - 7}" r="5" fill="${badgeColor}"/>`);
        for (let li = 0; li < bLines.length; li++) {
          const weight = li === 0 ? "600" : "400";
          textEls.push(`<text x="116" y="${innerY}" font-family="${font}" font-size="21" font-weight="${weight}" fill="#27272A">${escXml(bLines[li])}</text>`);
          innerY += 30;
        }
        innerY += 8;
      }
      const boxH = innerY - startY + 12;
      parts.push(`<rect x="64" y="${startY}" width="920" height="${boxH}" rx="18" fill="${accentBg}" stroke="${accentStroke}" stroke-width="1.5"/>`);
      parts.push(...textEls);
      curY = startY + boxH + 20;
    }

    drawBulletBox(s.gocTitle, s.gocBullets, "#FFFFFF", "#E4E0D8", "#1D4ED8");
    drawBulletBox(s.dlTitle, s.dlBullets, "#FFFBEB", "#FDE68A", "#B45309");

    const footLines = wrapLines(s.footerNote, 62);
    const footH = Math.max(60, footLines.length * 28 + 26);
    parts.push(`<rect x="64" y="${curY}" width="920" height="${footH}" rx="14" fill="#18181B"/>`);
    let fy = curY + 34;
    for (const fl of footLines) {
      parts.push(`<text x="90" y="${fy}" font-family="${font}" font-size="19" font-weight="600" fill="#FAFAFA">${escXml(fl)}</text>`);
      fy += 28;
    }

    const imgs = s.images || [];
    const rxStart = 1024;
    const totalW = 832;
    const slots = imgs.length === 3
      ? [
          { x: rxStart, y: 64, w: totalW, h: 300 },
          { x: rxStart, y: 384, w: totalW, h: 300 },
          { x: rxStart, y: 704, w: totalW, h: 312 }
        ]
      : [
          { x: rxStart, y: 64, w: 406, h: 466 },
          { x: rxStart + 426, y: 64, w: 406, h: 466 },
          { x: rxStart, y: 550, w: 406, h: 466 },
          { x: rxStart + 426, y: 550, w: 406, h: 466 }
        ];

    for (let i = 0; i < Math.min(imgs.length, slots.length); i++) {
      const im = imgs[i];
      const sl = slots[i];
      const info = await loadImgInfo(im.src);
      const cid = `cp_${sIdx}_${i}`;
      defs.push(`<clipPath id="${cid}"><rect x="${sl.x}" y="${sl.y}" width="${sl.w}" height="${sl.h}" rx="18"/></clipPath>`);
      const scale = Math.max(sl.w / info.w, sl.h / info.h);
      const dw = Math.round(info.w * scale);
      const dh = Math.round(info.h * scale);
      const dx = Math.round(sl.x + (sl.w - dw) / 2);
      const dy = Math.round(sl.y + (sl.h - dh) / 2);
      parts.push(`<g clip-path="url(#${cid})">`);
      parts.push(`<rect x="${sl.x}" y="${sl.y}" width="${sl.w}" height="${sl.h}" fill="#E4E4E7"/>`);
      parts.push(`<image x="${dx}" y="${dy}" width="${dw}" height="${dh}" href="${info.dataUrl}"/>`);
      parts.push(`<rect x="${sl.x}" y="${sl.y + sl.h - 74}" width="${sl.w}" height="74" fill="#09090B" fill-opacity="0.74"/>`);
      parts.push(`<text x="${sl.x + 18}" y="${sl.y + sl.h - 44}" font-family="${font}" font-size="14" font-weight="800" fill="#FCD34D">${escXml(im.tag)} · ${escXml(im.source)}</text>`);
      const capShort = im.caption.length > 56 ? im.caption.slice(0, 55) + "…" : im.caption;
      parts.push(`<text x="${sl.x + 18}" y="${sl.y + sl.h - 18}" font-family="${font}" font-size="15" font-weight="500" fill="#FFFFFF">${escXml(capShort)}</text>`);
      parts.push(`</g>`);
    }
    parts.push(`</g>`);
    return { defs: defs.join(""), body: parts.join("") };
  }

  window.copySlideVectorToFigma = async function (idx, btn) {
    const s = window.COCANH_SLIDES[idx];
    const old = btn ? btn.textContent : "";
    if (btn) btn.textContent = "⏳ Đang đóng gói Slide 1920×1080...";
    try {
      const res = await buildSlideSvgBody(s, idx, 0);
      const svg = `<svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none" xmlns="http://www.w3.org/2000/svg"><defs>${res.defs}</defs>${res.body}</svg>`;
      await writeTextSafe(svg);
      if (btn) {
        btn.textContent = "✅ Đã chép cả Slide! Sang Figma ấn Cmd+V";
        setTimeout(() => (btn.textContent = old), 2600);
      }
      showToast("✅ Đã chép Slide 1920×1080 (sửa được từng dòng chữ + sẵn ảnh PNG) — sang Figma bấm Cmd + V!");
    } catch (e) {
      if (btn) btn.textContent = old;
      showToast("Lỗi đóng gói Slide: " + e.message, true);
    }
  };

  window.copyAllSlidesToFigma = async function (btn) {
    const slides = window.COCANH_SLIDES;
    const old = btn ? btn.textContent : "";
    if (btn) btn.textContent = "⏳ Đang gom cả 5 Slide + 18 ảnh PNG...";
    try {
      const allDefs = [];
      const allBodies = [];
      const gap = 140;
      for (let i = 0; i < slides.length; i++) {
        const res = await buildSlideSvgBody(slides[i], i, i * (1920 + gap));
        allDefs.push(res.defs);
        allBodies.push(res.body);
      }
      const totalW = slides.length * 1920 + (slides.length - 1) * gap;
      const svg = `<svg width="${totalW}" height="1080" viewBox="0 0 ${totalW} 1080" fill="none" xmlns="http://www.w3.org/2000/svg"><defs>${allDefs.join("")}</defs>${allBodies.join("")}</svg>`;
      await writeTextSafe(svg);
      if (btn) {
        btn.textContent = "✅ Đã chép trọn bộ 5 Slide! Cmd+V vào Figma";
        setTimeout(() => (btn.textContent = old), 3000);
      }
      showToast("✅ Đã chép trọn bộ 5 Slide (1920×1080) — sang Figma bấm Cmd + V một lần ra đủ 5 Slide!");
    } catch (e) {
      if (btn) btn.textContent = old;
      showToast("Hãy copy từng Slide bên dưới", true);
    }
  };
})();

(function () {
  const { showToast, writeTextSafe, escXml } = window.__fgHelpers;

  window.copySlideTextOnly = async function (idx, btn) {
    const s = window.COCANH_SLIDES[idx];
    const lines = [
      s.badge,
      s.title,
      s.subtitle,
      "",
      s.gocTitle + ":",
      ...s.gocBullets.map((b) => `• ${b.lead} ${b.body}`),
      "",
      s.dlTitle + ":",
      ...s.dlBullets.map((b) => `• ${b.lead} ${b.body}`),
      "",
      "Chốt: " + s.footerNote
    ];
    await writeTextSafe(lines.join("\n"));
    const old = btn.textContent;
    btn.textContent = "✅ Đã chép chữ!";
    setTimeout(() => (btn.textContent = old), 1800);
    showToast("✅ Đã chép chữ sạch — dán thẳng vào khung Text trong Figma!");
  };

  function renderSlides() {
    const root = document.getElementById("slides-root");
    const nav = document.getElementById("quick-nav");
    if (!root) return;
    const slides = window.COCANH_SLIDES || [];

    nav.innerHTML = slides
      .map((s, i) => `<a class="qnav-pill" href="#${s.id}">${i === 0 ? "Tổng" : i === 4 ? "Chốt phối hợp" : "Cỡ " + i}: ${escXml(s.title.split("—")[0].split("=")[0].trim())}</a>`)
      .join("");

    root.innerHTML = slides
      .map((s, idx) => {
        const gocHtml = s.gocBullets
          .map((b) => `<li><strong>${escXml(b.lead)}</strong> ${escXml(b.body)}</li>`)
          .join("");
        const dlHtml = s.dlBullets
          .map((b) => `<li><strong>${escXml(b.lead)}</strong> ${escXml(b.body)}</li>`)
          .join("");

        const imgsHtml = (s.images || [])
          .map(
            (im) => `
          <div class="img-card">
            <div class="img-meta-top">
              <span class="img-tag">${escXml(im.tag)}</span>
              <a class="idea-src-link" href="${escXml(im.reportUrl)}" target="_blank" rel="noopener">${escXml(im.source)} ↗</a>
            </div>
            <img class="pure-png-img" src="${escXml(im.src)}" alt="${escXml(im.caption)}" draggable="true">
            <p class="img-cap">${escXml(im.caption)}</p>
            <div class="img-actions">
              <button type="button" class="btn-copy-png" onclick="copyPngToFigma('${escXml(im.src)}', this, false)">📋 Copy PNG vào Figma</button>
              <a class="btn-dl-png" href="${escXml(im.src)}" download>⬇ PNG gốc</a>
            </div>
          </div>`
          )
          .join("");

        const vidsHtml = (s.videos || [])
          .map((v, vIdx) => {
            const vidDomId = `vid_${idx}_${vIdx}`;
            return `
          <div class="vid-card">
            <div class="vid-head">
              <span class="vid-badge">🎬 VIDEO MINH HỌA THỰC TẾ</span>
              <a class="idea-src-link" href="${escXml(v.ideaUrl)}" target="_blank" rel="noopener">${escXml(v.ideaLabel)}</a>
            </div>
            <video id="${vidDomId}" class="real-video" controls playsinline preload="metadata" crossorigin="anonymous" poster="${escXml(v.poster)}" src="${escXml(v.src)}"></video>
            <p class="vid-title">${escXml(v.title)}</p>
            <div class="img-actions">
              <button type="button" class="btn-capture-frame" onclick="captureVideoFrameToFigma('${vidDomId}', '${escXml(v.poster)}', this)">📸 Chụp khung đang xem → Copy vào Figma</button>
              <button type="button" class="btn-dl-png" onclick="copyPngToFigma('${escXml(v.poster)}', this, false)">📋 Copy ảnh bìa PNG</button>
            </div>
          </div>`;
          })
          .join("");

        return `
        <section class="slide-block" id="${escXml(s.id)}">
          <div class="slide-topbar">
            <span class="slide-badge">${escXml(s.badge)}</span>
            <div class="slide-top-actions">
              <button type="button" class="btn-figma-slide" onclick="copySlideVectorToFigma(${idx}, this)">✨ Copy nguyên Slide vào Figma (1920×1080)</button>
              <button type="button" class="btn-copy-txt" onclick="copySlideTextOnly(${idx}, this)">📝 Copy riêng chữ</button>
            </div>
          </div>
          <div class="slide-grid">
            <div class="col-text">
              <h2 class="slide-h2">${escXml(s.title)}</h2>
              <p class="slide-sub">${escXml(s.subtitle)}</p>
              <div class="tier-box tier-goc">
                <div class="tier-label">${escXml(s.gocTitle)}</div>
                <ul class="tier-list">${gocHtml}</ul>
              </div>
              <div class="tier-box tier-dl">
                <div class="tier-label">${escXml(s.dlTitle)}</div>
                <ul class="tier-list">${dlHtml}</ul>
              </div>
              <div class="footer-callout">${escXml(s.footerNote)}</div>
            </div>
            <div class="col-media">
              <div class="imgs-grid imgs-count-${(s.images || []).length}">${imgsHtml}</div>
              ${vidsHtml}
            </div>
          </div>
        </section>`;
      })
      .join("");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSlides);
  } else {
    renderSlides();
  }
})();
