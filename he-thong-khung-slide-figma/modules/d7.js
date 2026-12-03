// Danh mục D7 (S31..S34): Hình ảnh Cỡ cảnh, Video Mẫu & Màn hình Thao tác
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function kit(id, cls) {
    return typeof window !== 'undefined' && typeof window.getKitSvg === 'function'
      ? window.getKitSvg(id, cls || 'd7-kit')
      : '';
  }

  function normOpts(opts) {
    var o = opts || {};
    var d = String(o.density || 'M').toUpperCase();
    if (d !== 'S' && d !== 'M' && d !== 'L') d = 'M';
    var ind = String(o.industry || 'quay_dung');
    if (ind !== 'quay_dung' && ind !== 'xay_kenh' && ind !== 'kinh_doanh' && ind !== 'ai') {
      ind = 'quay_dung';
    }
    return { density: d, industry: ind, items: o.items };
  }

  function ensureD7Styles() {
    if (typeof document === 'undefined' || document.getElementById('d7-frame-styles')) return;
    var st = document.createElement('style');
    st.id = 'd7-frame-styles';
    st.textContent = [
      '.s-canvas:has(> .d7-canvas){position:relative;}',
      '.s-canvas.d7-canvas{width:1920px;height:1080px;box-sizing:border-box;padding:52px 104px 48px;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;}',
      '.s-canvas > .s-canvas.d7-canvas{position:absolute;inset:0;width:100%;height:100%;}',
      '.d7-canvas *,.d7-canvas *::before,.d7-canvas *::after{box-sizing:border-box;}',
      '.d7-topbar{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:32px;margin-bottom:14px;}',
      '.d7-crumb{display:inline-flex;align-items:center;gap:10px;font-family:var(--f-mono);font-size:20px;font-weight:500;color:var(--c-muted);letter-spacing:0.02em;}',
      '.d7-crumb svg{width:42px;height:20px;color:var(--c-accent);flex-shrink:0;}',
      '.d7-pill-meta{display:inline-flex;align-items:center;gap:10px;padding:6px 16px;border-radius:999px;border:1.5px solid var(--c-border);background:var(--c-surface);font-family:var(--f-mono);font-size:20px;color:var(--c-muted);}',
      '.d7-head{margin-bottom:22px;}',
      '.d7-h1{margin:0;font-family:var(--f-disp);font-size:46px;line-height:1.15;color:var(--c-ink);letter-spacing:-0.015em;}',
      '.d7-sub{margin:8px 0 0;font-family:var(--f-body);font-size:23px;line-height:1.38;color:var(--c-muted);max-width:1460px;}',
      '.d7-body{flex:1;min-height:0;display:flex;flex-direction:column;}',
      '.d7-foot{margin-top:16px;padding-top:12px;border-top:1.5px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:20px;color:var(--c-muted);}',
      /* S31 Gallery 4 khung dọc */
      '.d7-s31-grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;}',
      '.d7-shot-card{display:flex;flex-direction:column;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:18px;min-height:0;}',
      '.d7-shot-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;font-family:var(--f-mono);font-size:20px;}',
      '.d7-shot-code{font-weight:700;color:var(--c-accent);}',
      '.d7-shot-spec{color:var(--c-muted);padding:2px 10px;border-radius:999px;background:var(--c-bg);border:1px solid var(--c-border);font-size:20px;}',
      '.d7-shot-frame{flex:1;min-height:0;border-radius:14px;border:2px solid var(--c-border);background:var(--c-bg);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:12px;}',
      '.d7-shot-frame svg{width:100%;height:100%;max-height:460px;color:var(--c-ink);}',
      '.d7-shot-caption{padding-top:14px;}',
      '.d7-shot-title{margin:0;font-size:26px;font-weight:700;line-height:1.25;color:var(--c-ink);}',
      '.d7-shot-desc{margin:6px 0 0;font-size:21px;line-height:1.36;color:var(--c-muted);}',
      '.d7-s31-single{flex:1;min-height:0;display:grid;grid-template-columns:1.85fr 1fr;gap:32px;}',
      /* S32 Storyboard 3x3 */
      '.d7-s32-wrap{flex:1;min-height:0;display:grid;grid-template-columns:2.05fr 1fr;gap:28px;}',
      '.d7-sb-grid{min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:14px;}',
      '.d7-sb-cell{background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;min-height:0;}',
      '.d7-sb-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font-family:var(--f-mono);font-size:20px;}',
      '.d7-sb-num{font-weight:700;color:var(--c-ink);}',
      '.d7-sb-tag{padding:2px 9px;border-radius:8px;background:var(--c-accent-soft);color:var(--c-accent);font-weight:600;font-size:20px;}',
      '.d7-sb-stage{flex:1;min-height:0;margin:8px 0;border-radius:10px;border:1.5px dashed var(--c-border);background:var(--c-bg);display:flex;align-items:center;justify-content:space-between;padding:8px 14px;gap:12px;}',
      '.d7-sb-stage svg{width:46px;height:46px;color:var(--c-accent);flex-shrink:0;}',
      '.d7-sb-act{font-size:21px;font-weight:600;line-height:1.26;color:var(--c-ink);flex:1;}',
      '.d7-sb-rail{background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:0;}',
      '.d7-rail-kicker{font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);letter-spacing:0.03em;}',
      '.d7-arc-list{display:flex;flex-direction:column;gap:12px;}',
      '.d7-arc-item{padding:13px 16px;border-radius:14px;background:var(--c-bg);border:1px solid var(--c-border);}',
      '.d7-arc-head{font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);margin-bottom:4px;}',
      '.d7-arc-txt{font-size:21px;line-height:1.34;color:var(--c-ink);margin:0;}',
      '.d7-beat-box{padding:14px 16px;border-radius:14px;background:var(--c-accent-soft);border:1.5px solid var(--c-accent);}',
      '.d7-beat-box svg{width:108px;height:38px;color:var(--c-accent);display:block;margin-bottom:6px;}',
      /* S33 Video Stage + YouTube Pill */
      '.d7-s33-wrap{flex:1;min-height:0;display:grid;grid-template-columns:1.36fr 1fr;gap:34px;align-items:stretch;}',
      '.d7-vid-col{display:flex;flex-direction:column;justify-content:space-between;gap:16px;min-height:0;}',
      '.d7-vid-screen{flex:1;min-height:0;border-radius:22px;border:2px solid var(--c-border);background:var(--c-surface);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;}',
      '.d7-vid-screen svg.d7-scene-svg{width:100%;height:100%;color:var(--c-ink);}',
      '.d7-play-btn{position:absolute;width:96px;height:96px;border-radius:50%;background:var(--c-accent);color:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px rgba(0,0,0,0.22);}',
      '.d7-vid-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}',
      '.d7-yt-pill{display:inline-flex;align-items:center;gap:12px;padding:13px 24px;border-radius:999px;background:var(--c-accent);color:#FFFFFF;text-decoration:none;font-family:var(--f-body);font-size:22px;font-weight:700;border:2px solid var(--c-accent);}',
      '.d7-vid-note{font-family:var(--f-mono);font-size:20px;color:var(--c-muted);}',
      '.d7-dissect-col{display:flex;flex-direction:column;justify-content:space-between;gap:16px;min-height:0;}',
      '.d7-pt-card{flex:1;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:18px;padding:20px 22px;display:flex;flex-direction:column;justify-content:center;gap:8px;}',
      '.d7-pt-stamp{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;padding:4px 12px;border-radius:999px;background:var(--c-accent-soft);color:var(--c-accent);font-family:var(--f-mono);font-size:20px;font-weight:700;}',
      '.d7-pt-title{margin:0;font-size:27px;font-weight:700;line-height:1.25;color:var(--c-ink);}',
      '.d7-pt-desc{margin:0;font-size:22px;line-height:1.36;color:var(--c-muted);}',
      /* S34 UI Screen + Callouts 1-2-3 */
      '.d7-s34-wrap{flex:1;min-height:0;display:grid;grid-template-columns:1.18fr 86px 1fr;align-items:stretch;}',
      '.d7-ui-box{border-radius:22px;border:2px solid var(--c-border);background:var(--c-surface);position:relative;overflow:hidden;display:flex;flex-direction:column;}',
      '.d7-ui-svg{width:100%;height:100%;display:block;color:var(--c-ink);}',
      '.d7-wires{width:86px;height:100%;display:block;color:#B45309;}',
      '.d7-call-col{display:grid;grid-template-rows:repeat(3,1fr);gap:18px;min-height:0;}',
      '.d7-call-card{background:var(--c-surface);border:1.5px solid var(--c-border);border-left:5px solid #B45309;border-radius:18px;padding:18px 22px;display:flex;align-items:center;gap:18px;min-height:0;}',
      '.d7-call-num{width:50px;height:50px;border-radius:50%;background:#B45309;color:#FFFFFF;font-family:var(--f-mono);font-size:24px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;}',
      '.d7-call-title{margin:0;font-size:26px;font-weight:700;line-height:1.24;color:var(--c-ink);}',
      '.d7-call-desc{margin:6px 0 0;font-size:21px;line-height:1.35;color:var(--c-muted);}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function shotSketchSvg(idx) {
    var grid = '<line x1="74" y1="12" x2="74" y2="328" stroke="currentColor" stroke-width="1.2" opacity="0.16"/>' +
      '<line x1="146" y1="12" x2="146" y2="328" stroke="currentColor" stroke-width="1.2" opacity="0.16"/>' +
      '<line x1="12" y1="117" x2="208" y2="117" stroke="currentColor" stroke-width="1.2" opacity="0.16"/>' +
      '<line x1="12" y1="223" x2="208" y2="223" stroke="currentColor" stroke-width="1.2" opacity="0.16"/>' +
      '<path d="M18 34 V18 H34 M186 18 H202 V34 M202 306 V322 H186 M34 322 H18 V306" fill="none" stroke="currentColor" stroke-width="2.4" opacity="0.45" stroke-linecap="round"/>';
    if (idx === 0) {
      return '<svg viewBox="0 0 220 340" fill="none" xmlns="http://www.w3.org/2000/svg">' + grid +
        '<rect x="28" y="48" width="54" height="96" rx="5" stroke="var(--c-accent)" stroke-width="2.6"/>' +
        '<line x1="55" y1="48" x2="55" y2="144" stroke="var(--c-accent)" stroke-width="2" opacity="0.65"/>' +
        '<line x1="28" y1="96" x2="82" y2="96" stroke="var(--c-accent)" stroke-width="2" opacity="0.65"/>' +
        '<rect x="132" y="60" width="58" height="84" rx="4" stroke="currentColor" stroke-width="2.2" opacity="0.45"/>' +
        '<line x1="140" y1="86" x2="182" y2="86" stroke="currentColor" stroke-width="2" opacity="0.45"/>' +
        '<line x1="140" y1="114" x2="176" y2="114" stroke="currentColor" stroke-width="2" opacity="0.45"/>' +
        '<circle cx="110" cy="176" r="16" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M84 228 C88 202 132 202 136 228" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="34" y="228" width="152" height="12" rx="4" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2.4"/>' +
        '<line x1="52" y1="240" x2="52" y2="296" stroke="currentColor" stroke-width="2.6"/>' +
        '<line x1="168" y1="240" x2="168" y2="296" stroke="currentColor" stroke-width="2.6"/>' +
        '<rect x="116" y="206" width="32" height="22" rx="3" stroke="var(--c-accent)" stroke-width="2.5"/>' +
        '</svg>';
    }
    if (idx === 1) {
      return '<svg viewBox="0 0 220 340" fill="none" xmlns="http://www.w3.org/2000/svg">' + grid +
        '<circle cx="110" cy="112" r="32" stroke="currentColor" stroke-width="3.2"/>' +
        '<path d="M98 108 H103 M117 108 H122 M103 123 Q110 128 117 123" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M54 252 C62 178 158 178 166 252" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M76 226 L98 258 M144 226 L124 258" stroke="var(--c-accent)" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="78" y="256" width="64" height="24" rx="5" stroke="var(--c-accent)" stroke-width="2.8"/>' +
        '<line x1="28" y1="284" x2="192" y2="284" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (idx === 2) {
      return '<svg viewBox="0 0 220 340" fill="none" xmlns="http://www.w3.org/2000/svg">' + grid +
        '<rect x="48" y="138" width="124" height="92" rx="10" stroke="currentColor" stroke-width="3"/>' +
        '<line x1="68" y1="166" x2="138" y2="166" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
        '<line x1="68" y1="188" x2="124" y2="188" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M36 276 C48 234 74 214 96 206" stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M184 276 C168 230 144 206 122 194" stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round"/>' +
        '<line x1="148" y1="146" x2="116" y2="198" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 220 340" fill="none" xmlns="http://www.w3.org/2000/svg">' + grid +
      '<rect x="54" y="96" width="112" height="148" rx="16" stroke="currentColor" stroke-width="3"/>' +
      '<circle cx="110" cy="170" r="36" stroke="var(--c-accent)" stroke-width="3"/>' +
      '<circle cx="110" cy="170" r="10" fill="var(--c-accent)"/>' +
      '<path d="M68 128 H84 V144 M152 128 H136 V144 M152 212 H136 V196 M68 212 H84 V196" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round"/>' +
      '<line x1="74" y1="264" x2="146" y2="264" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" opacity="0.55"/>' +
      '</svg>';
  }

  function videoStageSvg(badgeLeft, badgeRight, captionInside) {
    return '<svg class="d7-scene-svg" viewBox="0 0 920 518" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="306" y1="24" x2="306" y2="458" stroke="currentColor" stroke-width="1.4" opacity="0.14"/>' +
      '<line x1="614" y1="24" x2="614" y2="458" stroke="currentColor" stroke-width="1.4" opacity="0.14"/>' +
      '<line x1="28" y1="172" x2="892" y2="172" stroke="currentColor" stroke-width="1.4" opacity="0.14"/>' +
      '<line x1="28" y1="320" x2="892" y2="320" stroke="currentColor" stroke-width="1.4" opacity="0.14"/>' +
      '<path d="M36 68 V36 H68 M852 36 H884 V68 M884 414 V446 H852 M68 446 H36 V414" stroke="currentColor" stroke-width="3" opacity="0.5" stroke-linecap="round"/>' +
      '<circle cx="62" cy="60" r="8" fill="var(--c-bad)"/>' +
      '<text x="80" y="67" fill="currentColor" font-size="21" font-family="monospace" font-weight="700">' + esc(badgeLeft) + '</text>' +
      '<text x="844" y="67" text-anchor="end" fill="currentColor" opacity="0.72" font-size="20" font-family="monospace">' + esc(badgeRight) + '</text>' +
      '<rect x="92" y="108" width="150" height="196" rx="10" stroke="var(--c-accent)" stroke-width="3" opacity="0.8"/>' +
      '<line x1="167" y1="108" x2="167" y2="304" stroke="var(--c-accent)" stroke-width="2" opacity="0.5"/>' +
      '<line x1="92" y1="206" x2="242" y2="206" stroke="var(--c-accent)" stroke-width="2" opacity="0.5"/>' +
      '<circle cx="332" cy="196" r="38" stroke="currentColor" stroke-width="3.2"/>' +
      '<path d="M262 356 C274 274 390 274 402 356" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>' +
      '<rect x="568" y="256" width="168" height="98" rx="10" stroke="currentColor" stroke-width="3" opacity="0.75"/>' +
      '<line x1="164" y1="358" x2="776" y2="358" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>' +
      '<text x="460" y="424" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="22" font-weight="600">' + esc(captionInside) + '</text>' +
      '<rect x="48" y="472" width="824" height="8" rx="4" fill="currentColor" opacity="0.16"/>' +
      '<rect x="48" y="472" width="318" height="8" rx="4" fill="var(--c-accent)"/>' +
      '<circle cx="366" cy="476" r="9" fill="var(--c-accent)"/>' +
      '</svg>';
  }

  function uiScreenSvg(cfg) {
    return '<svg class="d7-ui-svg" viewBox="0 0 840 672" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="24" y="24" width="792" height="624" rx="20" stroke="currentColor" stroke-width="2.5" opacity="0.28"/>' +
      /* Lưới 3x3 chuẩn máy quay / khung kiểm tra */
      '<line x1="288" y1="24" x2="288" y2="648" stroke="currentColor" stroke-width="2" opacity="0.24"/>' +
      '<line x1="552" y1="24" x2="552" y2="648" stroke="currentColor" stroke-width="2" opacity="0.24"/>' +
      '<line x1="24" y1="232" x2="816" y2="232" stroke="currentColor" stroke-width="2" opacity="0.24"/>' +
      '<line x1="24" y1="440" x2="816" y2="440" stroke="currentColor" stroke-width="2" opacity="0.24"/>' +
      /* Thanh công cụ trên cùng (Y1 = 106) */
      '<rect x="52" y="72" width="540" height="68" rx="14" stroke="currentColor" stroke-width="2.4" opacity="0.55"/>' +
      '<circle cx="88" cy="106" r="8" fill="var(--c-good)"/>' +
      '<text x="112" y="114" fill="currentColor" font-size="22" font-family="monospace" font-weight="700">' + esc(cfg.topBar) + '</text>' +
      /* Khung khóa tâm ở giữa (Y2 = 336) */
      '<rect x="248" y="262" width="268" height="148" rx="14" stroke="#B45309" stroke-width="3" stroke-dasharray="10 7"/>' +
      '<text x="382" y="328" text-anchor="middle" fill="currentColor" font-size="23" font-family="monospace" font-weight="700">' + esc(cfg.midBox) + '</text>' +
      '<text x="382" y="364" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="20" font-family="monospace">' + esc(cfg.midSub) + '</text>' +
      /* Thanh điều khiển dưới (Y3 = 566) */
      '<rect x="52" y="528" width="540" height="76" rx="38" stroke="currentColor" stroke-width="2.4" opacity="0.55"/>' +
      '<circle cx="106" cy="566" r="22" fill="var(--c-bad)"/>' +
      '<text x="150" y="574" fill="currentColor" font-size="22" font-family="monospace" font-weight="700">' + esc(cfg.botBar) + '</text>' +
      /* 3 Điểm Callout vàng đồng ① ② ③ nối thẳng ra mép phải */
      '<line x1="654" y1="106" x2="840" y2="106" stroke="#B45309" stroke-width="3" stroke-dasharray="7 5"/>' +
      '<circle cx="628" cy="106" r="30" fill="#B45309" opacity="0.18"/><circle cx="628" cy="106" r="22" fill="#B45309"/>' +
      '<text x="628" y="114" text-anchor="middle" fill="#FFFFFF" font-size="22" font-family="monospace" font-weight="700">1</text>' +
      '<line x1="564" y1="336" x2="840" y2="336" stroke="#B45309" stroke-width="3" stroke-dasharray="7 5"/>' +
      '<circle cx="538" cy="336" r="30" fill="#B45309" opacity="0.18"/><circle cx="538" cy="336" r="22" fill="#B45309"/>' +
      '<text x="538" y="344" text-anchor="middle" fill="#FFFFFF" font-size="22" font-family="monospace" font-weight="700">2</text>' +
      '<line x1="654" y1="566" x2="840" y2="566" stroke="#B45309" stroke-width="3" stroke-dasharray="7 5"/>' +
      '<circle cx="628" cy="566" r="30" fill="#B45309" opacity="0.18"/><circle cx="628" cy="566" r="22" fill="#B45309"/>' +
      '<text x="628" y="574" text-anchor="middle" fill="#FFFFFF" font-size="22" font-family="monospace" font-weight="700">3</text>' +
      '</svg>';
  }

  function wiresBridgeSvg() {
    return '<svg class="d7-wires" viewBox="0 0 86 672" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="0" y1="106" x2="74" y2="106" stroke="#B45309" stroke-width="3"/><polyline points="62,96 76,106 62,116" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="0" y1="336" x2="74" y2="336" stroke="#B45309" stroke-width="3"/><polyline points="62,326 76,336 62,346" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="0" y1="566" x2="74" y2="566" stroke="#B45309" stroke-width="3"/><polyline points="62,556 76,566 62,576" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
  }

  var DATA_S31 = {
    quay_dung: {
      hS: 'Bốn cỡ cảnh xóa góc chết',
      hM: 'Ghép đủ 4 cỡ cảnh giữ mắt xem',
      hL: 'Ghép đủ 4 cỡ cảnh trong một bối cảnh giữ nhịp tự nhiên',
      subL: 'Dời chân lệch 30 độ và tiến gần sau mỗi câu bằng 1 điện thoại.',
      footL: 'Nhịp dựng: Toàn mở đầu (2s) → Trung nói chính → Cận & Chi tiết xen mỗi 3s.',
      shots: [
        { code: '01·TOÀN', spec: '1x·3m', tS: 'Toàn cảnh', tM: 'Toàn không gian', m: 'Thấy chỗ ngồi và hướng sáng.', l: 'Lấy trọn bàn làm việc và cửa sổ lệch 45 độ tạo tin cậy ngay giây đầu.' },
        { code: '02·TRUNG', spec: '1x·1.2m', tS: 'Trung cảnh', tM: 'Trung thao tác', m: 'Rõ nét mặt cùng hai bàn tay.', l: 'Lấy từ thắt lưng lên, mắt ngang máy và hai tay cử động tự nhiên trên bàn.' },
        { code: '03·CẬN', spec: '2x·0.5m', tS: 'Cận cảnh', tM: 'Cận bàn tay', m: 'Bắt sát tay cầm đồ ghi sổ.', l: 'Bật ống 2x chống méo hình, đè lên lời nói che sạch vết cắt câu.' },
        { code: '04·SÁT', spec: '2x·0.25m', tS: 'Chi tiết', tM: 'Đặc tả bề mặt', m: 'Soi rõ mũi khâu hoặc chữ nhỏ.', l: 'Khóa nét 2 giây vào điểm đắt giá để khách thấy độ kỹ người làm.' }
      ]
    },
    xay_kenh: {
      hS: 'Bốn khung dọc giữ người xem',
      hM: 'Bốn khung dọc giữ chân người xem mới',
      hL: 'Quay 4 khung dọc quanh việc hằng ngày để kênh đều bài đăng',
      subL: 'Người lướt điện thoại cần thấy chỗ làm thật trước khi nghe chia sẻ sâu.',
      footL: 'Tỷ lệ dễ làm: 20% mặt nói trực diện xen 80% tay làm và kết quả thật.',
      shots: [
        { code: '01·MỞ', spec: '9:16·3s', tS: 'Chỗ làm', tM: 'Nơi làm thật', m: 'Góc rộng thấy bàn làm việc quen.', l: 'Đặt máy nghiêng thấy bàn đang làm việc giữ người xem dừng lại 3 giây đầu.' },
        { code: '02·NÓI', spec: '9:16·20%', tS: 'Mặt nói', tM: 'Nói trực diện', m: 'Ngồi sáng, nói việc khách đang lo.', l: 'Chiếm 20% thời lượng để khách quen mặt và nghe rõ giọng thật chủ kênh.' },
        { code: '03·LÀM', spec: '9:16·60%', tS: 'Tay làm', tM: 'Cảnh thao tác', m: 'Quay sát ghi chép hoặc đóng gói.', l: 'Chèn đè lên giọng đọc giúp người mới không phải học thuộc văn dài.' },
        { code: '04·KẾT', spec: '9:16·20%', tS: 'Kết quả', tM: 'Bằng chứng thật', m: 'Cận thành phẩm hoặc tin phản hồi.', l: 'Đưa thành phẩm sát màn hình câu kết để người xem lưu bài nhắn hỏi.' }
      ]
    },
    kinh_doanh: {
      hS: 'Bốn góc quay rõ giá trị',
      hM: 'Bốn lớp chi tiết thay lời tự khen',
      hL: 'Dùng 4 cỡ cảnh chứng minh hàng làm kỹ để khách yên tâm mua',
      subL: 'Khách ở xa xem đủ 4 khung từ rộng vào sát như cầm hàng tận tay.',
      footL: 'Dùng tốt cho bài 4 ảnh 4:5 Facebook lẫn clip 9:16 gửi riêng Zalo.',
      shots: [
        { code: '01·QUẦY', spec: '4:5·Toàn', tS: 'Quầy kệ', tM: 'Quầy ngăn nắp', m: 'Thấy kệ hàng sáng sủa gọn gàng.', l: 'Xóa nỗi lo chỗ bán tạm bợ nhờ góc rộng rõ biển hiệu và kệ hàng.' },
        { code: '02·NGƯỜI', spec: '4:5·Trung', tS: 'Tư vấn', tM: 'Tư vấn thẳng', m: 'Cầm mẫu nói rõ hợp với ai.', l: 'Chỉ rõ loại nào hợp, loại nào chưa cần mua tạo thiện cảm thật thà.' },
        { code: '03·GÓI', spec: '4:5·Cận', tS: 'Đóng gói', tM: 'Kiểm bọc lót', m: 'Cận tay bọc xốp và dán tem.', l: 'Cho khách thấy đơn đi tỉnh được lót kỹ bốn góc trước khi gửi.' },
        { code: '04·NÉT', spec: '4:5·Sát', tS: 'Đường nét', tM: 'Soi chất liệu', m: 'Soi sát mối nối và tem mác.', l: 'Quay sát chỗ hàng thường hay làm ẩu để khách hiểu mức giá bán.' }
      ]
    },
    ai: {
      hS: 'Bốn tệp cảnh nạp cho AI',
      hM: 'Bốn cỡ cảnh chuẩn để AI tự ghép',
      hL: 'Phân sẵn 4 tệp cảnh đầu vào giúp AI cắt nhanh giữ chất thật',
      subL: 'Gom sẵn 4 tệp ngắn theo mã giúp công cụ ghép khớp lời thoại trong 5 phút.',
      footL: 'Đặt tên tệp: 01_W_MoDau · 02_M_TrucNoi · 03_C_TayLam · 04_D_KetQua.',
      shots: [
        { code: '01·W', spec: 'Wide·9:16', tS: 'Cảnh mở', tM: 'Mở không gian', m: 'Mã W tự gắn vào câu đầu.', l: 'Quay 5 giây tĩnh toàn bàn có máy tính làm nền giữ nhịp 3 giây đầu.' },
        { code: '02·M', spec: 'Med·9:16', tS: 'Trục nói', tM: 'Trục ngồi nói', m: 'Đoạn nói 7 câu đã lọc nghỉ.', l: 'Đọc từng câu rời, nghỉ 1 giây để máy cắt khoảng lặng không giật.' },
        { code: '03·C', spec: 'Close·9:16', tS: 'Tay gõ', tM: 'Thao tác tay', m: 'Cảnh gõ phím chèn vào ý giữa.', l: 'Máy đọc từ khóa hành động trong thoại để phủ cảnh tay làm đúng nhịp.' },
        { code: '04·D', spec: 'Detail·9:16', tS: 'Đầu ra', tM: 'Màn kết quả', m: 'Quay sát kết quả cuối đoạn clip.', l: 'Khóa nét con số trên màn hình thật, tránh dùng ảnh giả máy tự vẽ.' }
      ]
    }
  };

  function renderS31(opts) {
    ensureD7Styles();
    var o = normOpts(opts);
    var d = DATA_S31[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var sub = o.density === 'L' ? d.subL : '';
    var crumbTxt = o.density === 'S' ? 'D7›S31' : 'D7 › S31 · Cỡ cảnh';
    var metaTxt = o.density === 'S' ? '' : (o.density === 'M' ? '4×9:16 · items=1' : '9:16 / 4:5 · items=1: Ảnh tràn + chú thích');

    var bodyHtml = '';
    if (o.items === 1) {
      var s0 = d.shots[0];
      bodyHtml = '<div class="d7-s31-single">' +
        '<div class="d7-shot-frame">' + shotSketchSvg(0) + '</div>' +
        '<div class="d7-shot-card" style="justify-content:center;padding:32px;">' +
        '<div class="d7-shot-head"><span class="d7-shot-code">' + esc(s0.code) + '</span><span class="d7-shot-spec">items=1</span></div>' +
        '<h3 class="d7-shot-title" style="font-size:32px;">' + esc(s0.tM) + '</h3>' +
        '<p class="d7-shot-desc" style="font-size:23px;margin-top:14px;">' + esc(o.density === 'S' ? s0.m : s0.l) + '</p>' +
        '</div></div>';
    } else {
      bodyHtml = '<div class="d7-s31-grid">' + d.shots.map(function (sh, i) {
        var title = o.density === 'S' ? sh.tS : sh.tM;
        var desc = o.density === 'S' ? '' : (o.density === 'M' ? sh.m : sh.l);
        return '<div class="d7-shot-card">' +
          '<div class="d7-shot-head"><span class="d7-shot-code">' + esc(sh.code) + '</span>' +
          (o.density === 'S' ? '' : '<span class="d7-shot-spec">' + esc(sh.spec) + '</span>') + '</div>' +
          '<div class="d7-shot-frame">' + shotSketchSvg(i) + '</div>' +
          '<div class="d7-shot-caption"><h3 class="d7-shot-title">' + esc(title) + '</h3>' +
          (desc ? '<p class="d7-shot-desc">' + esc(desc) + '</p>' : '') +
          '</div></div>';
      }).join('') + '</div>';
    }

    return '<div class="s-canvas d7-canvas" data-frame="S31" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d7-topbar"><div class="d7-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (metaTxt ? '<div class="d7-pill-meta">' + esc(metaTxt) + '</div>' : '') + '</div>' +
      '<div class="d7-head"><h1 class="d7-h1">' + esc(h) + '</h1>' +
      (sub ? '<p class="d7-sub">' + esc(sub) + '</p>' : '') + '</div></div>' +
      '<div class="d7-body">' + bodyHtml + '</div>' +
      (o.density === 'L' ? '<div class="d7-foot"><span>' + esc(d.footL) + '</span><span>K_GALLERY</span></div>' : '') +
      '</div>';
  }

  var DATA_S32 = {
    quay_dung: {
      hS: 'Chín cảnh clip 30s',
      hM: 'Lưới 9 cảnh phối hợp Toàn – Trung – Cận',
      hL: 'Bản vẽ 9 cảnh bấm máy đúng thứ tự không thừa cảnh',
      cells: [
        ['TOÀN', '0–3s', 'ico_wide', 'Nắng chiếu bàn', 'Nắng xiên mặt bàn gỗ'],
        ['CẬN', '3–6s', 'ico_cam', 'Đặt máy', 'Gắn máy lên chân đỡ'],
        ['TRUNG', '6–10s', 'ico_med', 'Nói câu mở', 'Ngồi thẳng nói câu mở'],
        ['TOÀN', '10–14s', 'ico_wide', 'Lệch góc 35°', 'Dời chân lệch góc 35°'],
        ['CẬN', '14–18s', 'ico_close', 'Khóa nét vàng', 'Chạm giữ khóa AE/AF'],
        ['TRUNG', '18–22s', 'ico_sun', 'Hạ nhẹ sáng', 'Kéo sáng xuống -0.3'],
        ['CẬN', '22–25s', 'ico_mic', 'Gài mic áo', 'Kẹp mic cách miệng 15cm'],
        ['TOÀN', '25–28s', 'ico_eye', 'Xem khung mới', 'Đối chiếu khung sáng rõ'],
        ['TRUNG', '28–30s', 'ico_chat', 'Chốt lời hẹn', 'Mỉm cười nhắc làm thử']
      ],
      arcsM: ['01–03: Mở bối cảnh thật.', '04–06: Đổi góc mỗi 4s.', '07–09: Xem kết quả rõ.'],
      arcsL: [
        'Hàng 1: Xác lập bàn làm việc thật, vào thẳng việc.',
        'Hàng 2: Ba thao tác tay khóa góc, nét và sáng.',
        'Hàng 3: Kiểm âm sạch, xem khung mới và khép bài.'
      ],
      beatM: 'Guitar 84 BPM · Nền -22dB.',
      beatL: 'Phách nhạc: Guitar mộc 84 BPM · Ngắt nhẹ giây 03 · Nền -22dB.'
    },
    xay_kenh: {
      hS: 'Chín cảnh giữ người xem',
      hM: 'Mạch 9 cảnh giữ chân tới tin nhắn hỏi',
      hL: 'Chín nhịp hình ảnh giữ người xem thầm theo dõi trọn 30s',
      cells: [
        ['CẬN', '0–3s', 'ico_close', 'Khoanh sổ lỗi', 'Khoanh đỏ chỗ hay vướng'],
        ['TOÀN', '3–6s', 'ico_wide', 'Toàn bàn làm', 'Lùi rộng thấy người thật'],
        ['TRUNG', '6–10s', 'ico_med', 'Gọi chỗ khó', 'Nói lý do ngại lên hình'],
        ['CẬN', '10–14s', 'ico_script', 'Mở nháp 3 ý', 'Đặt giấy ghi 3 dòng to'],
        ['TRUNG', '14–18s', 'ico_mic', 'Đọc câu một', 'Nhìn giấy rồi ngẩng nói'],
        ['CẬN', '18–22s', 'ico_cam', 'Quay từng câu', 'Tách lẻ mỗi câu 5 giây'],
        ['TOÀN', '22–25s', 'ico_wide', 'Đè cảnh tay', 'Phủ cảnh tay lên chỗ nghỉ'],
        ['CẬN', '25–28s', 'ico_save', 'Bản tóm tắt', 'Cận bảng dễ chụp lưu'],
        ['TRUNG', '28–30s', 'ico_send', 'Mời nhắn Zalo', 'Nhắc gửi clip để góp ý']
      ],
      arcsM: ['01–03: Giữ mắt bằng việc thật.', '04–06: Tách câu dễ làm.', '07–09: Lưu bài và nhắn hỏi.'],
      arcsL: [
        'Hàng 1: Giữ mắt bằng động tác tay, bỏ câu chào.',
        'Hàng 2: Gỡ lo quên chữ bằng tờ nháp 3 dòng.',
        'Hàng 3: Đóng gói bản dễ lưu, mời gửi qua Zalo.'
      ],
      beatM: 'Piano 78 BPM · Nhấn giây 10.',
      beatL: 'Phách nhạc: Piano trầm 78 BPM · Tiếng giấy giây 01 · Nhấn giây 10.'
    },
    kinh_doanh: {
      hS: 'Chín cảnh đơn hàng thật',
      hM: 'Lưới 9 cảnh quay đơn hàng đi tỉnh',
      hL: 'Chín cảnh đóng gói đơn thật giúp khách xa yên tâm đặt',
      cells: [
        ['CẬN', '0–3s', 'ico_close', 'Phiếu viết tay', 'Đặt phiếu ghi yêu cầu'],
        ['TOÀN', '3–6s', 'ico_wide', 'Quầy sáng gọn', 'Góc rộng kệ ngay ngắn'],
        ['TRUNG', '6–10s', 'ico_med', 'Lấy đúng mã', 'Lấy sản phẩm từ kệ'],
        ['CẬN', '10–14s', 'ico_eye', 'Soi mối ghép', 'Soi bề mặt dưới nắng'],
        ['CẬN', '14–18s', 'ico_shield', 'Dán tem ngày', 'Dán tem kiểm chữ ký'],
        ['TRUNG', '18–22s', 'ico_med', 'Bọc hai lớp', 'Quấn xốp bốn góc hộp'],
        ['CẬN', '22–25s', 'ico_script', 'Tờ hướng dẫn', 'Đặt giấy dặn cách dùng'],
        ['TOÀN', '25–28s', 'ico_send', 'Bàn giao xe', 'Xếp kiện lên bàn giao'],
        ['TRUNG', '28–30s', 'ico_chat', 'Dặn kiểm hàng', 'Nhắc mở kiểm trước nhận']
      ],
      arcsM: ['01–03: Đơn thật tại quầy.', '04–06: Kiểm kỹ và bọc lót.', '07–09: Hướng dẫn và cam kết.'],
      arcsL: [
        'Hàng 1: Chứng minh đơn thật và quầy hàng ngăn nắp.',
        'Hàng 2: Soi chất liệu, dán tem ngày và bọc xốp dày.',
        'Hàng 3: Kèm tờ hướng dẫn, nhắc quyền kiểm hàng.'
      ],
      beatM: 'Âm thật · Nhạc mộc -24dB.',
      beatL: 'Phách âm: Giữ tiếng băng keo giây 18 · Nhạc ấm -24dB dưới giọng.'
    },
    ai: {
      hS: 'Chín cảnh người và AI',
      hM: 'Lưới 9 cảnh từ ghi âm ra clip',
      hL: 'Chín nhịp kết hợp giọng thật và AI xuất clip trong 15 phút',
      cells: [
        ['TRUNG', '0–3s', 'ico_mic', 'Thu âm mộc', 'Ghi âm 2 phút chuyện nghề'],
        ['CẬN', '3–6s', 'ico_ai', 'Tách văn bản', 'Chuyển giọng sang chữ'],
        ['CẬN', '6–10s', 'ico_script', 'Gọt 7 câu', 'Giữ ý thật, bỏ từ thừa'],
        ['TOÀN', '10–14s', 'ico_wide', 'Ngồi bàn sáng', 'Đặt máy chéo cửa sổ'],
        ['TRUNG', '14–18s', 'ico_cam', 'Đọc 7 câu', 'Đọc thong thả từng câu'],
        ['CẬN', '18–22s', 'ico_close', 'Quay cảnh tay', 'Quay 4 cảnh gõ phím'],
        ['CẬN', '22–25s', 'ico_clock', 'Lọc nhịp nghỉ', 'Tự cắt khoảng lấy hơi'],
        ['CẬN', '25–28s', 'ico_eye', 'Rà phụ đề', 'Kiểm tên riêng cỡ 22pt'],
        ['TRUNG', '28–30s', 'ico_send', 'Xuất 1080p', 'Lưu tệp nét sẵn đăng']
      ],
      arcsM: ['01–03: Lấy ý từ giọng mộc.', '04–06: Quay nhanh 7 câu.', '07–09: Máy cắt, người duyệt.'],
      arcsL: [
        'Hàng 1: Gỡ khâu nghĩ chữ bằng cách nói miệng trước.',
        'Hàng 2: Người thật lên hình và quay cảnh đôi tay làm thật.',
        'Hàng 3: Máy lọc khoảng trống, người kiểm lần cuối.'
      ],
      beatM: 'Nhịp 90 BPM · Khớp đầu câu.',
      beatL: 'Phách dựng: Cắt sớm 0.2s đầu câu · Nhạc 90 BPM mức -22dB.'
    }
  };

  function renderS32(opts) {
    ensureD7Styles();
    var o = normOpts(opts);
    var d = DATA_S32[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var crumbTxt = o.density === 'S' ? 'D7›S32' : 'D7 › S32 · Storyboard';

    var gridHtml = d.cells.map(function (c, i) {
      var num = (i < 9 ? '0' : '') + (i + 1);
      var numLabel = o.density === 'S' ? ('C' + num) : ('Cảnh ' + num);
      var actTxt = o.density === 'S' ? '' : (o.density === 'M' ? c[3] : c[4]);
      var tagTxt = c[0] + '·' + c[1];
      return '<div class="d7-sb-cell">' +
        '<div class="d7-sb-top"><span class="d7-sb-num">' + esc(numLabel) + '</span>' +
        '<span class="d7-sb-tag">' + esc(tagTxt) + '</span></div>' +
        '<div class="d7-sb-stage">' + kit(c[2]) +
        (actTxt ? '<div class="d7-sb-act">' + esc(actTxt) + '</div>' : '') + '</div></div>';
    }).join('');

    var arcs = o.density === 'S'
      ? ['Mở cảnh', 'Làm thật', 'Mở lời']
      : (o.density === 'M' ? d.arcsM : d.arcsL);
    var beatTxt = o.density === 'S' ? '84BPM' : (o.density === 'M' ? d.beatM : d.beatL);

    var railHtml = '<div class="d7-sb-rail">' +
      '<div><div class="d7-rail-kicker" style="margin-bottom:12px;">' + (o.density === 'S' ? '3 NHỊP' : 'MẠCH TRUYỆN 3 HÀNG') + '</div>' +
      '<div class="d7-arc-list">' + arcs.map(function (txt, idx) {
        return '<div class="d7-arc-item">' +
          (o.density === 'L' ? '<div class="d7-arc-head">CHẶNG 0' + (idx + 1) + '</div>' : '') +
          '<p class="d7-arc-txt">' + esc(txt) + '</p></div>';
      }).join('') + '</div></div>' +
      '<div class="d7-beat-box">' + kit('frm_timeline') +
      '<p class="d7-arc-txt" style="font-weight:600;">' + esc(beatTxt) + '</p></div></div>';

    return '<div class="s-canvas d7-canvas" data-frame="S32" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d7-topbar"><div class="d7-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (o.density === 'L' ? '<div class="d7-pill-meta">9 ô 16:9 · 30s</div>' : '') + '</div>' +
      '<div class="d7-head" style="margin-bottom:16px;"><h1 class="d7-h1" style="font-size:42px;">' + esc(h) + '</h1></div></div>' +
      '<div class="d7-body"><div class="d7-s32-wrap"><div class="d7-sb-grid">' + gridHtml + '</div>' + railHtml + '</div></div>' +
      '</div>';
  }

  var DATA_S33 = {
    quay_dung: {
      hS: 'Mổ xẻ clip quay một mình tại bàn',
      hM: 'Mổ xẻ 3 kỹ thuật giữ mắt trong clip tự quay 42 giây',
      hL: 'Xem clip mẫu 42 giây và bóc tách 3 thao tác làm hình sạch ngay tại bàn',
      rec: 'REC · 00:14 / 00:42',
      spec: '1080p · 30fps · Sáng cửa sổ 45°',
      cap: 'Bối cảnh thật: 1 điện thoại · 1 cửa sổ bên trái · 1 mic cài áo',
      ytS: 'Mở YouTube ↗',
      ytM: 'Mở thẳng video mẫu trên YouTube ↗',
      url: 'https://www.youtube.com/results?search_query=huong+dan+quay+video+tai+ban+anh+sang+cua+so',
      noteL: 'Bấm nút cam để mở thẳng trình duyệt hội trường, không lo lỗi khung nhúng Figma.',
      pts: [
        { t: '01 · 00:00–00:04', s: 'Vào cảnh đang làm', m: 'Mở bằng cảnh tay đặt ly nước, không đứng nghiêm chào hỏi.', l: 'Bấm máy trước 2 giây khi tay đang đặt ly cà phê xuống bàn để câu đầu vào tự nhiên như đang trò chuyện.' },
        { t: '02 · 00:05–00:24', s: 'Đổi góc lệch 35°', m: 'Ghép xen cảnh cận bàn tay giúp che sạch vết cắt câu.', l: 'Giữa câu 2 và câu 3 chèn 3 giây cận tay mở sổ ghi chép, người xem nghe liền mạch mà không thấy chỗ ngắt hơi.' },
        { t: '03 · 00:25–00:42', s: 'Khóa sáng giữ da thật', m: 'Hạ nhẹ thanh sáng -0.3 để mặt rõ khối, không cháy trán.', l: 'Chạm khóa nét vào mắt rồi kéo nhẹ biểu tượng mặt trời xuống một nấc giúp vùng da sáng mịn và chữ trên giấy rõ nét.' }
      ]
    },
    xay_kenh: {
      hS: 'Mổ xẻ clip 38 giây nhiều lượt lưu',
      hM: 'Ba lý do clip mộc 38 giây được người xem lưu và gửi riêng',
      hL: 'Phân tích clip thực tế đạt tỷ lệ xem hết cao dù không dùng hiệu ứng',
      rec: 'PLAY · 00:09 / 00:38',
      spec: 'Reels & Shorts · Giữ chân 68%',
      cap: 'Clip mộc quay tại bàn làm việc · Không nhạc giật · Phụ đề gọn',
      ytS: 'Mở YouTube ↗',
      ytM: 'Xem clip đối chiếu trên YouTube ↗',
      url: 'https://www.youtube.com/results?search_query=cach+xay+kenh+chia+se+nghe+that',
      noteL: 'Mở trực tiếp trên YouTube để nghe rõ nhịp ngắt giọng ở giây 03 và giây 19.',
      pts: [
        { t: '01 · 00:00–00:03', s: 'Gọi đúng chỗ vướng', m: 'Câu đầu nói thẳng tình huống quay xong xóa đi làm lại.', l: 'Không giới thiệu tên tuổi ở giây đầu, đọc thẳng câu hỏi người mới nào cũng gặp khiến họ dừng tay nghe tiếp.' },
        { t: '02 · 00:04–00:22', s: 'Chia sẵn 3 bước nhỏ', m: 'Mỗi ý hiện đúng 1 dòng chữ 5 từ dễ đọc trên điện thoại.', l: 'Đặt phụ đề cao hơn đáy màn hình 220px để không bị tên kênh và dòng mô tả che khuất khi xem dọc.' },
        { t: '03 · 00:23–00:38', s: 'Kết bằng bản tóm tắt', m: 'Giữ tĩnh bảng 3 ý ở 4 giây cuối để khách chụp lại.', l: 'Thay vì xin lượt thích chung chung, dừng hình 4 giây ở trang tổng hợp gọn để người cần tự bấm nút lưu bài.' }
      ]
    },
    kinh_doanh: {
      hS: 'Mổ xẻ clip tư vấn khách từ xa',
      hM: 'Ba điểm giúp clip giới thiệu hàng thật tạo tin cậy ngay lần đầu',
      hL: 'Xem cách một chủ cơ sở quay 45 giây giải thích giá bán minh bạch',
      rec: 'CASE · 00:18 / 00:45',
      spec: 'Quay tại quầy · Ánh sáng thật',
      cap: 'Đặt hai mẫu hàng cạnh nhau dưới nắng thường, không chỉnh màu ảo',
      ytS: 'Mở YouTube ↗',
      ytM: 'Mở video mẫu tư vấn trên YouTube ↗',
      url: 'https://www.youtube.com/results?search_query=quay+video+gioi+thieu+san+pham+chan+that',
      noteL: 'Bấm mở clip gốc để quan sát cách cầm sản phẩm ổn định không rung tay.',
      pts: [
        { t: '01 · 00:00–00:06', s: 'Đặt hai mẫu cạnh nhau', m: 'Cho khách tự thấy sự khác nhau về độ dày ngay khung đầu.', l: 'Đặt bản phổ thông cạnh bản làm kỹ trong cùng một khung sáng để mắt khách tự nhận ra phần chênh lệch.' },
        { t: '02 · 00:07–00:28', s: 'Nói rõ ai chưa cần mua', m: 'Chỉ rõ nhu cầu ít thì dùng bản thường đã đủ tiết kiệm.', l: 'Sự thẳng thắn khuyên khách chọn đúng mức dùng thực tế làm tăng ngay độ tin cậy cho dòng hàng cao hơn.' },
        { t: '03 · 00:29–00:45', s: 'Quay rõ phiếu bảo hành', m: 'Cận cảnh quy định đổi trả rõ ngày tháng trước khi khép.', l: 'Đưa tờ cam kết viết rõ điều kiện đổi trả vào khung cận 3 giây cuối giúp khách ở tỉnh yên tâm nhắn đặt.' }
      ]
    },
    ai: {
      hS: 'Mổ xẻ clip dựng nhanh cùng AI',
      hM: 'Ba điểm giữ chất người thật khi dùng AI hỗ trợ cắt dựng',
      hL: 'Xem ví dụ kết hợp AI lọc khoảng nghỉ mà giọng nói vẫn tự nhiên',
      rec: 'DEMO · 00:12 / 00:40',
      spec: 'Giọng thật 100% · Phụ đề tự động',
      cap: 'Thu giọng thật bằng mic rời · Dùng AI cắt khoảng lặng và tách chữ',
      ytS: 'Mở YouTube ↗',
      ytM: 'Mở video thao tác mẫu trên YouTube ↗',
      url: 'https://www.youtube.com/results?search_query=ung+dung+ai+cat+dung+video+ngan',
      noteL: 'Mở thẳng YouTube để nghe độ mượt ở các điểm cắt chừa 0.2 giây hơi thở.',
      pts: [
        { t: '01 · 00:00–00:05', s: 'Giữ nguyên giọng nói thật', m: 'Tuyệt đối không thay bằng giọng đọc máy đều đều vô cảm.', l: 'Chỉ dùng công cụ lọc tiếng quạt nền nhẹ nhàng, giữ nguyên âm sắc riêng để khách quen nhận ra ngay chủ kênh.' },
        { t: '02 · 00:06–00:25', s: 'Chừa 0.2 giây lấy hơi', m: 'Không cắt sát sạt đuôi chữ khiến câu nói nghe dồn dập.', l: 'Chỉnh ngưỡng cắt tự động chừa lại 0.2 giây đầu và cuối câu để nhịp nói thong thả đúng kiểu trò chuyện.' },
        { t: '03 · 00:26–00:40', s: 'Duyệt tay từ chuyên môn', m: 'Sửa lại tên riêng và số liệu trước khi bấm xuất tệp.', l: 'Dành 2 phút đọc rà lại toàn bộ dòng phụ đề để sửa sạch lỗi chính tả tên sản phẩm mà máy nghe nhầm.' }
      ]
    }
  };

  function renderS33(opts) {
    ensureD7Styles();
    var o = normOpts(opts);
    var d = DATA_S33[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var crumbTxt = o.density === 'S' ? 'D7 › S33' : 'D7 · Hình ảnh & Thao tác › S33 · Sân khấu video';
    var pillTxt = o.density === 'S' ? d.ytS : d.ytM;

    var cardsHtml = d.pts.map(function (p) {
      var desc = o.density === 'S' ? '' : (o.density === 'M' ? p.m : p.l);
      return '<div class="d7-pt-card">' +
        '<span class="d7-pt-stamp">' + esc(p.t) + '</span>' +
        '<h3 class="d7-pt-title">' + esc(p.s) + '</h3>' +
        (desc ? '<p class="d7-pt-desc">' + esc(desc) + '</p>' : '') +
        '</div>';
    }).join('');

    return '<div class="s-canvas d7-canvas" data-frame="S33" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d7-topbar"><div class="d7-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (o.density === 'S' ? '' : '<div class="d7-pill-meta">16:9 · Link mở thẳng YouTube</div>') + '</div>' +
      '<div class="d7-head" style="margin-bottom:18px;"><h1 class="d7-h1" style="font-size:43px;">' + esc(h) + '</h1></div></div>' +
      '<div class="d7-body"><div class="d7-s33-wrap">' +
      '<div class="d7-vid-col">' +
      '<div class="d7-vid-screen">' + videoStageSvg(d.rec, o.density === 'S' ? '1080p' : d.spec, o.density === 'S' ? '' : d.cap) +
      '<div class="d7-play-btn"><svg width="38" height="38" viewBox="0 0 36 36" fill="none"><polygon points="12,8 28,18 12,28" fill="#FFFFFF"/></svg></div></div>' +
      '<div class="d7-vid-bar">' +
      '<a class="d7-yt-pill" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="6,4 20,12 6,20" fill="#FFFFFF"/></svg>' +
      '<span>' + esc(pillTxt) + '</span></a>' +
      (o.density === 'L' ? '<span class="d7-vid-note">' + esc(d.noteL) + '</span>' : '') +
      '</div></div>' +
      '<div class="d7-dissect-col">' + cardsHtml + '</div>' +
      '</div></div></div>';
  }

  var DATA_S34 = {
    quay_dung: {
      hS: 'Ba nút chỉnh máy quay trước khi bấm',
      hM: 'Bấm đúng 3 điểm trên màn hình điện thoại để hình nét ngay',
      hL: 'Thiết lập 3 điểm trên màn hình camera trong 10 giây trước khi bấm quay',
      ui: { topBar: '1080p · 30 fps · Lưới 3×3 BẬT', midBox: 'AE/AF LOCK', midSub: 'Giữ 2 giây · Sáng -0.3 EV', botBar: '0.5x   [ 1x ]   2x   ·   REC' },
      calls: [
        { sym: '1', mark: '①', s: 'Bật chuẩn 1080p · 30fps', m: 'Đủ nét cho mọi nền tảng mà không làm đầy bộ nhớ máy.', l: 'Bấm góc trên chọn 1080p ở mức 30 khung hình/giây và bật sẵn đường lưới 3×3 để canh thẳng mép bàn.' },
        { sym: '2', mark: '②', s: 'Chạm giữ khóa AE/AF', m: 'Ấn giữ 2 giây vào vùng mặt rồi kéo mặt trời xuống nhẹ.', l: 'Chạm giữ vào ngang tầm mắt tới khi hiện chữ AE/AF LOCK giúp máy không tự nhảy sáng tối khi bạn đưa tay.' },
        { sym: '3', mark: '③', s: 'Chọn đúng ống 1x hoặc 2x', m: 'Tránh dùng ống 0.5x ở gần làm méo mặt và cong cạnh bàn.', l: 'Quay nói chuyện dùng mức 1x chuẩn; khi quay sát bàn tay hoặc sản phẩm nhỏ thì bấm sang 2x để hình phẳng đẹp.' }
      ]
    },
    xay_kenh: {
      hS: 'Ba vùng kiểm tra trước khi đăng dọc',
      hM: 'Kiểm 3 vùng trên màn hình đăng bài để không bị che chữ',
      hL: 'Rà đúng 3 vị trí hiển thị trên màn hình dọc giúp người xem đọc trọn vẹn',
      ui: { topBar: 'KHUNG AN TOÀN 9:16 · 1080×1920', midBox: 'VÙNG ĐẶT CHỮ', midSub: 'Chữ ≥ 22pt · Tối đa 2 dòng', botBar: 'Đệm đáy 220px tránh che tên kênh' },
      calls: [
        { sym: '1', mark: '①', s: 'Chừa trống thanh trên 140px', m: 'Không đặt tiêu đề sát mép trên dễ vướng thanh tìm kiếm.', l: 'Hạ dòng tiêu đề chính xuống dưới mép trên khoảng một lóng tay để hiển thị sạch trên cả ba nền tảng dọc.' },
        { sym: '2', mark: '②', s: 'Đặt phụ đề ở tâm dưới', m: 'Giữ tối đa 6–8 chữ mỗi nhịp để mắt quét kịp trong 2 giây.', l: 'Đặt phụ đề ngay dưới ngực nhân vật, dùng chữ trắng viền tối rõ ràng giúp người xem tắt tiếng vẫn hiểu hết ý.' },
        { sym: '3', mark: '③', s: 'Cách đáy màn hình 220px', m: 'Tránh vùng tên tài khoản, dòng mô tả và cụm nút bên phải.', l: 'Bật lớp khung kiểm tra trước khi đăng để chắc chắn số điện thoại hoặc bảng tóm tắt không bị dòng chữ kênh đè lên.' }
      ]
    },
    kinh_doanh: {
      hS: 'Ba điểm cần thấy rõ khi quay hàng',
      hM: 'Canh 3 vị trí trong khung hình khi gửi clip báo giá cho khách',
      hL: 'Đặt đúng 3 điểm thông tin trên khung quay sản phẩm để khách dễ chốt mua',
      ui: { topBar: 'ÁNH SÁNG TỰ NHIÊN · KHÔNG LỌC MÀU', midBox: 'TÂM SẢN PHẨM', midSub: 'Đặt giao điểm 1/3 · Rõ bề mặt', botBar: 'Mã hàng · Kích thước · Bảo hành' },
      calls: [
        { sym: '1', mark: '①', s: 'Tắt hết bộ lọc làm mịn ảo', m: 'Giữ đúng màu thật của chất liệu dưới ánh sáng ban ngày.', l: 'Kiểm góc trên màn hình tắt chế độ làm mịn da để vân gỗ, thớ vải hay màu sơn hiện đúng như hàng giao tới tay.' },
        { sym: '2', mark: '②', s: 'Đặt vật đối chiếu kích thước', m: 'Đặt cạnh bàn tay hoặc cuốn sổ A5 để khách hình dung độ lớn.', l: 'Khách xem qua màn hình rất dễ đoán nhầm to nhỏ, đặt bàn tay cầm trực tiếp vào khung tâm giúp ước lượng chuẩn ngay.' },
        { sym: '3', mark: '③', s: 'Gắn dòng mã hàng gọn ở đáy', m: 'Ghi rõ mã, kích cỡ và thời hạn đổi trả trên một thanh ngang.', l: 'Giữ cố định một dòng thông tin rõ ràng phía dưới giúp khách chụp màn hình gửi lại qua Zalo hỏi đúng mẫu cần lấy.' }
      ]
    },
    ai: {
      hS: 'Ba nút kiểm soát công cụ dựng AI',
      hM: 'Chỉnh 3 thông số trên phần mềm AI để cắt mượt không cụt chữ',
      hL: 'Ba điểm bắt buộc chỉnh tay trên màn hình cắt tự động trước khi xuất bản',
      ui: { topBar: 'TỰ ĐỘNG TÁCH CÂU · TIẾNG VIỆT', midBox: 'ĐỆM CẮT 0.20s', midSub: 'Ngưỡng lặng -38dB · Giữ hơi thở', botBar: 'Xuất 1080p · Phụ đề 1 dòng · Lưu' },
      calls: [
        { sym: '1', mark: '①', s: 'Chọn nhận diện tiếng Việt chuẩn', m: 'Nạp kèm danh sách 5 từ chuyên ngành hay viết sai.', l: 'Mở mục từ điển riêng ở thanh trên, gõ sẵn tên thương hiệu và thuật ngữ nghề để máy chép lời đúng ngay từ đầu.' },
        { sym: '2', mark: '②', s: 'Đặt khoảng đệm cắt 0.20 giây', m: 'Giữ lại nhịp lấy hơi tự nhiên giữa hai câu nói liên tiếp.', l: 'Không để mức cắt 0.00s vì sẽ làm mất phụ âm cuối câu; đặt 0.20s giúp giọng nói điềm đạm đúng chất người thật.' },
        { sym: '3', mark: '③', s: 'Khóa phụ đề 1 dòng trước xuất', m: 'Chia tối đa 7 từ mỗi thẻ chữ rồi xuất tệp MP4 1080p.', l: 'Bấm gộp hoặc tách lại những câu dài ở thanh dưới cùng để mỗi lần hiện chữ chỉ nằm gọn trên một hàng ngang.' }
      ]
    }
  };

  function renderS34(opts) {
    ensureD7Styles();
    var o = normOpts(opts);
    var d = DATA_S34[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var crumbTxt = o.density === 'S' ? 'D7 › S34' : 'D7 · Hình ảnh & Thao tác › S34 · Màn hình callout';

    var callsHtml = d.calls.map(function (c) {
      var desc = o.density === 'S' ? '' : (o.density === 'M' ? c.m : c.l);
      return '<div class="d7-call-card">' +
        '<div class="d7-call-num" title="' + esc(c.mark) + '">' + esc(c.sym) + '</div>' +
        '<div><h3 class="d7-call-title">' + esc(c.mark + ' ' + c.s) + '</h3>' +
        (desc ? '<p class="d7-call-desc">' + esc(desc) + '</p>' : '') +
        '</div></div>';
    }).join('');

    return '<div class="s-canvas d7-canvas" data-frame="S34" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d7-topbar"><div class="d7-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (o.density === 'S' ? '' : '<div class="d7-pill-meta">Lưới 3×3 · Đường gióng ① ② ③</div>') + '</div>' +
      '<div class="d7-head" style="margin-bottom:18px;"><h1 class="d7-h1" style="font-size:43px;">' + esc(h) + '</h1></div></div>' +
      '<div class="d7-body"><div class="d7-s34-wrap">' +
      '<div class="d7-ui-box">' + uiScreenSvg(d.ui) + '</div>' +
      wiresBridgeSvg() +
      '<div class="d7-call-col">' + callsHtml + '</div>' +
      '</div></div></div>';
  }

  window.registerSlideFrames([
    {
      id: 'S31',
      slug: 'S31_gallery_co_canh',
      category: 'D7',
      name: 'Dải ảnh cỡ cảnh 4 khung dọc',
      legacy: 'Chuẩn hóa K_GALLERY',
      use_when: 'Đặt 4 khung dọc 9:16 hoặc 4:5 cạnh nhau để phân biệt Toàn – Trung – Cận – Chi tiết trong cùng một bối cảnh (khi items=1 chuyển sang ảnh tràn kèm chú thích).',
      avoid_when: 'Không dùng khi nội dung chỉ có chữ giải thích dài không kèm hình minh họa cỡ cảnh.',
      routing: { intent: 'Hình-Video', so_muc: '4 ô ma trận (hoặc 1 tâm điểm khi items=1)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Có ảnh dọc 9:16 / 4:5' },
      fields: [
        { name: 'heading', label: 'Tiêu đề dải cỡ cảnh', max_words: { S: 6, M: 12, L: 16 } },
        { name: 'shots', label: '4 khung cỡ cảnh (Mã + Hình SVG + Mô tả)', max_words: { S: 14, M: 46, L: 92 } },
        { name: 'foot_note', label: 'Ghi chú nhịp nối & biến thể items=1', max_words: { S: 4, M: 10, L: 22 } }
      ],
      render: renderS31
    },
    {
      id: 'S32',
      slug: 'S32_luoi_storyboard_3x3',
      category: 'D7',
      name: 'Lưới storyboard 9 cảnh 3×3',
      legacy: 'Mới bổ sung',
      use_when: 'Trình bày kịch bản hình ảnh 9 cảnh liên tiếp kèm góc máy, mốc giây và mạch truyện 3 chặng bên phải.',
      avoid_when: 'Không chèn nguyên câu thoại dài vào từng ô 16:9 làm vỡ tỷ lệ lưới 3×3.',
      routing: { intent: 'Hình-Video', so_muc: '5–9 mục chuỗi/lưới (9 cảnh 3×3)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Có ảnh ngang 16:9' },
      fields: [
        { name: 'heading', label: 'Tiêu đề bảng storyboard', max_words: { S: 6, M: 12, L: 15 } },
        { name: 'cells_9', label: '9 ô phân cảnh 01..09', max_words: { S: 14, M: 40, L: 75 } },
        { name: 'story_rail', label: 'Cột tóm tắt mạch truyện & phách nhạc', max_words: { S: 5, M: 18, L: 40 } }
      ],
      render: renderS32
    },
    {
      id: 'S33',
      slug: 'S33_san_khau_video_link',
      category: 'D7',
      name: 'Sân khấu video ví dụ và mổ xẻ',
      legacy: 'Mới bổ sung · Sửa lỗi link Figma',
      use_when: 'Chiếu ví dụ video 16:9 có nút mở thẳng YouTube ngay dưới chân khung và 3 thẻ mổ xẻ kỹ thuật bên phải.',
      avoid_when: 'Không dùng khi không có video mẫu cụ thể cần mở đối chiếu trên hội trường.',
      routing: { intent: 'Hình-Video', so_muc: '3 nhịp/tầng (1 video + 3 điểm mổ xẻ)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Có link Video' },
      fields: [
        { name: 'heading', label: 'Tiêu đề ca mổ xẻ video', max_words: { S: 6, M: 12, L: 16 } },
        { name: 'video_stage', label: 'Khung 16:9 + Nút Pill mở YouTube', max_words: { S: 5, M: 14, L: 24 } },
        { name: 'points_3', label: '3 thẻ phân tích kỹ thuật đáng học', max_words: { S: 12, M: 42, L: 90 } }
      ],
      render: renderS33
    },
    {
      id: 'S34',
      slug: 'S34_man_hinh_thao_tac_callout',
      category: 'D7',
      name: 'Màn hình thao tác thực tế kèm callout ①②③',
      legacy: 'Mới bổ sung',
      use_when: 'Chỉ dẫn đúng 3 vị trí bấm nút trên màn hình máy quay hoặc phần mềm bằng số tròn vàng đồng ① ② ③ nối gióng ngang.',
      avoid_when: 'Không gắn quá 4 điểm gióng trên một màn hình khiến người ngồi xa khó dò mắt.',
      routing: { intent: 'Hình-Video', so_muc: '3 nhịp/tầng (Callout ① ② ③)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Có ảnh màn hình thao tác' },
      fields: [
        { name: 'heading', label: 'Tiêu đề màn hình thao tác', max_words: { S: 6, M: 12, L: 16 } },
        { name: 'ui_screen', label: 'Nhãn trên màn hình lưới 3×3', max_words: { S: 5, M: 12, L: 18 } },
        { name: 'callouts_3', label: '3 thẻ hướng dẫn nối với ① ② ③', max_words: { S: 12, M: 44, L: 96 } }
      ],
      render: renderS34
    }
  ]);
})();
