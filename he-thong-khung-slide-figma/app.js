// Bộ điều phối trung tâm: Hệ thống 37 Khung Slide Figma 3.0 (Catalog, Bộ lọc, Zoom 1920×1080, Phiếu duyệt)
(function () {
  'use strict';

  var STORAGE_KEY = 'fedu_figma_slide_v3_reviews';
  var state = {
    tab: 'catalog',
    category: 'ALL',
    density: 'M',
    theme: 'light',
    font: 'P1',
    industry: 'quay_dung',
    query: '',
    zoomId: null,
    reviews: loadReviews()
  };

  function loadReviews() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { return {}; }
  }
  function saveReviews() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.reviews)); } catch (e) {}
    updateReviewCounter();
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function sortedFrames() {
    return (window.SLIDE_REGISTRY || []).slice().sort(function (a, b) {
      return a.id.localeCompare(b.id, undefined, { numeric: true });
    });
  }
  function findFrame(id) {
    var list = window.SLIDE_REGISTRY || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function mountScaledThumb(viewportEl, frameObj, customState) {
    if (!viewportEl || !frameObj) return;
    var st = customState || state;
    var scaler = viewportEl.querySelector('.thumb-scaler');
    if (!scaler) {
      scaler = document.createElement('div');
      scaler.className = 'thumb-scaler';
      viewportEl.innerHTML = '';
      viewportEl.appendChild(scaler);
    }
    var effTheme = frameObj.forceDark ? 'dark' : st.theme;
    var html = '';
    try {
      html = frameObj.render({ density: st.density, theme: effTheme, industry: st.industry, state: st.state || 'normal' });
    } catch (err) {
      html = '<div style="padding:80px;color:#DC2626;font-size:32px;">Lỗi render ' + esc(frameObj.id) + ': ' + esc(err.message) + '</div>';
    }
    scaler.innerHTML = '<div class="s-canvas" data-theme="' + esc(effTheme) + '" data-frame-id="' + esc(frameObj.id) + '">' + html + '</div>';
    fitScaler(viewportEl, scaler);
  }

  function fitScaler(viewportEl, scaler) {
    var w = viewportEl.clientWidth || 560;
    scaler.style.transform = 'scale(' + (w / 1920).toFixed(5) + ')';
  }

  function refreshAllScale() {
    document.querySelectorAll('.thumb-viewport, .zoom-stage-wrap').forEach(function (vp) {
      var sc = vp.querySelector('.thumb-scaler');
      if (sc) fitScaler(vp, sc);
    });
  }

  function updateFontBadge() {
    document.body.setAttribute('data-font', state.font);
    var badge = document.getElementById('font-mode-badge');
    if (!badge || !window.SLIDE_META) return;
    var pack = window.SLIDE_META.fontArchetypes.filter(function (p) { return p.id === state.font; })[0];
    if (!pack) return;
    if (!pack.commercial) {
      badge.className = 'font-status-pill';
      badge.textContent = '✓ 100% OFL · Khớp Figma & Web';
    } else if (window.checkLocalFontAvailable && window.checkLocalFontAvailable(pack.localProbe)) {
      badge.className = 'font-status-pill';
      badge.textContent = '✓ Font gốc Local Mac (' + pack.localProbe + ')';
    } else {
      badge.className = 'font-status-pill is-fallback';
      badge.textContent = 'Bản web thay thế OFL';
    }
  }

  function updateReviewCounter() {
    var el = document.getElementById('review-count');
    if (!el) return;
    var cnt = Object.keys(state.reviews).filter(function (k) { return state.reviews[k] && state.reviews[k].verdict; }).length;
    el.textContent = String(cnt);
  }

  function renderSidebar(frames) {
    var sb = document.getElementById('cat-sidebar');
    if (!sb || !window.SLIDE_META) return;
    var cats = window.SLIDE_META.categories;
    var html = '<div class="side-head">8 Danh mục chức năng</div>';
    html += '<button type="button" class="side-item ' + (state.category === 'ALL' ? 'is-active' : '') + '" data-cat-pick="ALL"><span>Tất cả khung chuẩn</span><span class="side-cnt">' + frames.length + '</span></button>';
    cats.forEach(function (c) {
      var cCount = frames.filter(function (f) { return f.category === c.id; }).length;
      html += '<button type="button" class="side-item ' + (state.category === c.id ? 'is-active' : '') + '" data-cat-pick="' + esc(c.id) + '"><span>' + esc(c.code + ' · ' + c.short) + '</span><span class="side-cnt">' + cCount + ' (' + esc(c.range) + ')</span></button>';
    });
    html += '<div style="margin-top:14px;padding-top:12px;border-top:1px solid #E2DDD2;font-size:12px;color:#57534E;"><strong>4 Khóa chọn khuôn tự động:</strong><br>1. Ý đồ câu nói (D1–D8)<br>2. Số mục (1 / 2 / 3 / 4 / 5+)<br>3. Số từ (S ≤25 · M ≤70 · L ≤140)<br>4. Chất liệu (Chữ / Số / Ảnh / Video)</div>';
    sb.innerHTML = html;
  }

  function renderCatalog() {
    var frames = sortedFrames();
    renderSidebar(frames);
    var main = document.getElementById('cat-main');
    if (!main || !window.SLIDE_META) return;
    var q = state.query.toLowerCase().trim();
    var cats = window.SLIDE_META.categories.filter(function (c) {
      return state.category === 'ALL' || c.id === state.category;
    });

    main.innerHTML = window.buildSystemOverviewHtml
      ? window.buildSystemOverviewHtml(frames, window.SLIDE_META.categories, state.category)
      : '';
    cats.forEach(function (cat) {
      var list = frames.filter(function (f) {
        if (f.category !== cat.id) return false;
        if (!q) return true;
        var hay = (f.id + ' ' + f.slug + ' ' + f.name + ' ' + (f.legacy || '') + ' ' + f.use_when + ' ' + f.avoid_when).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
      if (!list.length) return;

      var sec = document.createElement('section');
      sec.className = 'cat-section';
      sec.id = 'sec-' + cat.id;
      sec.innerHTML = [
        '<div class="cat-sec-head" style="border-left-color:' + esc(cat.accent) + ';">',
        '  <h2 class="cat-sec-title"><span>' + esc(cat.title) + '</span><span style="font-size:13px;font-family:\'JetBrains Mono\',monospace;color:#57534E;">' + list.length + ' khung (' + esc(cat.range) + ')</span></h2>',
        '  <p class="cat-sec-logic">' + esc(cat.logic) + '</p>',
        '</div>',
        '<div class="frames-grid"></div>'
      ].join('');
      var grid = sec.querySelector('.frames-grid');

      list.forEach(function (fr) {
        var rv = state.reviews[fr.id] || {};
        var card = document.createElement('article');
        card.className = 'frame-card';
        if (rv.verdict) card.setAttribute('data-verdict', rv.verdict);
        var fChips = (fr.fields || []).map(function (fl) {
          var mw = fl.max_words ? fl.max_words[state.density] : '';
          return '<span class="field-chip">' + esc(fl.label) + (mw ? ' ≤' + mw + ' từ' : '') + '</span>';
        }).join('');

        card.innerHTML = [
          '<div class="thumb-viewport" data-open-zoom="' + esc(fr.id) + '" title="Bấm để phóng to 1920×1080"><div class="thumb-scaler"></div></div>',
          '<div class="fcard-body">',
          '  <div class="fcard-top"><div><span class="fcard-id">' + esc(fr.id) + '</span> <span style="font-size:11.5px;color:#57534E;font-family:\'JetBrains Mono\',monospace;">' + esc(fr.slug) + '</span></div><div style="display:flex;gap:5px;align-items:center;"><button type="button" class="v-btn" data-open-matrix="' + esc(fr.id) + '" title="Đối chiếu đủ 6 phiên bản S/M/L × Sáng/Tối">⊞ 6 phiên bản</button><span class="fcard-legacy">' + esc(fr.legacy || 'Mới bổ sung') + '</span></div></div>',
          '  <h3 class="fcard-title">' + esc(fr.name) + '</h3>',
          '  <div class="fcard-rules"><div class="rule-use"><strong>Dùng khi:</strong> ' + esc(fr.use_when) + '</div><div class="rule-avoid"><strong>Tránh khi:</strong> ' + esc(fr.avoid_when) + '</div></div>',
          '  <div class="fcard-fields">' + fChips + '</div>',
          '  <div class="fcard-foot">',
          '    <div class="verdict-group">',
          '      <button type="button" class="v-btn ' + (rv.verdict === 'keep' ? 'is-keep' : '') + '" data-verdict-btn="keep" data-fid="' + esc(fr.id) + '">✓ Giữ</button>',
          '      <button type="button" class="v-btn ' + (rv.verdict === 'edit' ? 'is-edit' : '') + '" data-verdict-btn="edit" data-fid="' + esc(fr.id) + '">✎ Sửa</button>',
          '      <button type="button" class="v-btn ' + (rv.verdict === 'drop' ? 'is-drop' : '') + '" data-verdict-btn="drop" data-fid="' + esc(fr.id) + '">× Bỏ</button>',
          '    </div>',
          '    <input type="text" class="note-inp" data-note-fid="' + esc(fr.id) + '" placeholder="Ghi chú chỉnh cho khung ' + esc(fr.id) + '..." value="' + esc(rv.note || '') + '">',
          '  </div>',
          '</div>'
        ].join('');
        grid.appendChild(card);
        mountScaledThumb(card.querySelector('.thumb-viewport'), fr, state);
      });
      main.appendChild(sec);
    });
  }

  window. SlideCatalogApp = { state: state, findFrame: findFrame, mountScaledThumb: mountScaledThumb, renderCatalog: renderCatalog, updateFontBadge: updateFontBadge, refreshAllScale: refreshAllScale, saveReviews: saveReviews, sortedFrames: sortedFrames };
})();

// Phần 2 app.js: Sự kiện tương tác, Modal 1920×1080, Xuất JSON phiếu duyệt & Hàm Audit chống tràn chữ
(function () {
  'use strict';
  var App = window.SlideCatalogApp;
  if (!App) return;
  var state = App.state;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderActiveView() {
    App.updateFontBadge();
    ['catalog', 'hierarchy', 'kit', 'fonts', 'simulator', 'bridge'].forEach(function (t) {
      var el = document.getElementById('view-' + t);
      if (el) el.style.display = (state.tab === t) ? '' : 'none';
    });
    if (state.tab === 'catalog') App.renderCatalog();
    else if (state.tab === 'hierarchy' && window.renderHierarchyTab) window.renderHierarchyTab(state, App.findFrame, App.mountScaledThumb);
    else if (state.tab === 'kit' && window.renderKitTab) window.renderKitTab();
    else if (state.tab === 'fonts' && window.renderFontsTab) window.renderFontsTab(state, function (fid) {
      state.font = fid;
      document.getElementById('font-select').value = fid;
      renderActiveView();
    });
    else if (state.tab === 'simulator' && window.renderSimulatorTab) window.renderSimulatorTab(state, App.findFrame, App.mountScaledThumb);
    else if (state.tab === 'bridge' && window.renderBridgeTab) window.renderBridgeTab(state, App.findFrame, App.mountScaledThumb);
  }

  function openZoom(fid, matrixMode) {
    var fr = App.findFrame(fid);
    var dlg = document.getElementById('zoom-modal');
    if (!fr || !dlg) return;
    state.zoomId = fr.id;
    if (matrixMode !== undefined) state.zoomMatrix = !!matrixMode;
    document.getElementById('zoom-title').textContent = fr.id + ' · ' + fr.name + ' (' + fr.category + ' · ' + (fr.legacy || 'Mới bổ sung') + ')';
    var stageWrap = document.getElementById('zoom-stage-wrap');
    var mBtn = document.getElementById('zoom-matrix-btn');
    if (!dlg.open) dlg.showModal();
    if (state.zoomMatrix && window.renderAllVersionsInModal) {
      stageWrap.className = 'zoom-stage-wrap is-matrix-mode';
      if (mBtn) mBtn.textContent = '⊡ Quay về 1 khung lớn';
      window.renderAllVersionsInModal(stageWrap, fr, state, App.mountScaledThumb);
    } else {
      stageWrap.className = 'zoom-stage-wrap';
      if (mBtn) mBtn.textContent = '⊞ Xem đủ 6 phiên bản';
      stageWrap.innerHTML = '<div class="thumb-scaler"></div>';
      App.mountScaledThumb(stageWrap, fr, state);
    }

    var rk = fr.routing || {};
    var meta = document.getElementById('zoom-meta-panel');
    meta.innerHTML = [
      '<div style="font-weight:800;font-size:14px;margin-bottom:8px;color:#FBBF24;">Thông số kỹ thuật khung ' + esc(fr.id) + '</div>',
      '<p style="margin:0 0 8px;"><strong>Mã slug:</strong> <code>' + esc(fr.slug) + '</code></p>',
      '<p style="margin:0 0 8px;"><strong>Dùng khi:</strong> ' + esc(fr.use_when) + '</p>',
      '<p style="margin:0 0 10px;"><strong>Tránh khi:</strong> ' + esc(fr.avoid_when) + '</p>',
      '<div style="padding:10px;background:#181920;border-radius:8px;margin-bottom:10px;font-size:12px;">',
      '  <strong>Khóa định tuyến AI:</strong><br>',
      '  • Ý đồ: <code>' + esc(rk.intent || fr.category) + '</code><br>',
      '  • Số mục: <code>' + esc(rk.so_muc || '-') + '</code><br>',
      '  • Mật độ chuẩn: <code>' + esc(rk.so_tu || state.density) + '</code><br>',
      '  • Chất liệu: <code>' + esc(rk.co_anh_so || '-') + '</code>',
      '</div>',
      '<div style="font-size:12px;"><strong>Giới hạn từ theo mức ' + esc(state.density) + ':</strong><ul style="margin:6px 0 0;padding-left:18px;">' +
        (fr.fields || []).map(function (fl) {
          var mw = fl.max_words ? fl.max_words[state.density] : '-';
          return '<li>' + esc(fl.label) + ': tối đa <strong>' + esc(mw) + ' từ</strong></li>';
        }).join('') +
      '</ul></div>'
    ].join('');
  }

  function bindGlobalEvents() {
    document.getElementById('main-tabs').addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-tab]');
      if (!btn) return;
      state.tab = btn.getAttribute('data-tab');
      document.querySelectorAll('#main-tabs .nav-tab').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderActiveView();
    });

    document.getElementById('global-filter-bar').addEventListener('click', function (ev) {
      var dBtn = ev.target.closest('[data-density]');
      if (dBtn) {
        state.density = dBtn.getAttribute('data-density');
        document.querySelectorAll('[data-density]').forEach(function (b) { b.classList.toggle('is-active', b === dBtn); });
        renderActiveView();
        return;
      }
      var tBtn = ev.target.closest('[data-theme]');
      if (tBtn) {
        state.theme = tBtn.getAttribute('data-theme');
        document.querySelectorAll('[data-theme]').forEach(function (b) { b.classList.toggle('is-active', b === tBtn); });
        renderActiveView();
      }
    });

    document.getElementById('font-select').addEventListener('change', function (ev) {
      state.font = ev.target.value;
      renderActiveView();
    });
    document.getElementById('industry-select').addEventListener('change', function (ev) {
      state.industry = ev.target.value;
      renderActiveView();
    });
    document.getElementById('search-input').addEventListener('input', function (ev) {
      state.query = ev.target.value || '';
      if (state.tab === 'catalog') App.renderCatalog();
    });

    document.body.addEventListener('click', function (ev) {
      var jumpTab = ev.target.closest('[data-jump-tab]');
      if (jumpTab) {
        var targetTab = jumpTab.getAttribute('data-jump-tab');
        state.tab = targetTab;
        document.querySelectorAll('#main-tabs .nav-tab').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-tab') === targetTab); });
        renderActiveView();
        window.scrollTo(0, 0);
        return;
      }
      var catBtn = ev.target.closest('[data-cat-pick]');
      if (catBtn) {
        state.category = catBtn.getAttribute('data-cat-pick');
        App.renderCatalog();
        window.scrollTo(0, 0);
        return;
      }
      var matTrigger = ev.target.closest('[data-open-matrix]');
      if (matTrigger) {
        openZoom(matTrigger.getAttribute('data-open-matrix'), true);
        return;
      }
      var zoomTrigger = ev.target.closest('[data-open-zoom]');
      if (zoomTrigger) {
        openZoom(zoomTrigger.getAttribute('data-open-zoom'), false);
        return;
      }
      var vBtn = ev.target.closest('[data-verdict-btn]');
      if (vBtn) {
        var fid = vBtn.getAttribute('data-fid');
        var v = vBtn.getAttribute('data-verdict-btn');
        state.reviews[fid] = state.reviews[fid] || {};
        state.reviews[fid].verdict = (state.reviews[fid].verdict === v) ? '' : v;
        App.saveReviews();
        App.renderCatalog();
      }
    });

    document.body.addEventListener('input', function (ev) {
      var inp = ev.target.closest('[data-note-fid]');
      if (!inp) return;
      var fid = inp.getAttribute('data-note-fid');
      state.reviews[fid] = state.reviews[fid] || {};
      state.reviews[fid].note = inp.value;
      App.saveReviews();
    });

    document.getElementById('export-review-btn').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify({ updatedAt: new Date().toISOString(), reviews: state.reviews }, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'phieu_duyet_45_khung_slide_figma.json';
      a.click();
    });

    var dlg = document.getElementById('zoom-modal');
    document.getElementById('zoom-close-btn').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (ev) {
      var zm = ev.target.closest('[data-zoom-matrix]');
      if (zm) { openZoom(state.zoomId, !state.zoomMatrix); return; }
      var zd = ev.target.closest('[data-zoom-density]');
      if (zd) { state.density = zd.getAttribute('data-zoom-density'); openZoom(state.zoomId, false); renderActiveView(); return; }
      var zt = ev.target.closest('[data-zoom-theme]');
      if (zt) { state.theme = state.theme === 'light' ? 'dark' : 'light'; openZoom(state.zoomId, false); renderActiveView(); return; }
      var zn = ev.target.closest('[data-zoom-nav]');
      if (zn) {
        var all = App.sortedFrames();
        var idx = all.findIndex(function (x) { return x.id === state.zoomId; });
        if (idx !== -1) {
          var next = all[(idx + Number(zn.getAttribute('data-zoom-nav')) + all.length) % all.length];
          openZoom(next.id);
        }
      }
    });

    window.addEventListener('resize', App.refreshAllScale);
  }

  // Cổng kiểm định tràn chữ tự động cho Playwright Gate
  window.auditSlideOverflow = function () {
    var overflows = [];
    document.querySelectorAll('.s-canvas').forEach(function (cv) {
      if (cv.scrollHeight > 1084 || cv.scrollWidth > 1924) {
        overflows.push({ id: cv.getAttribute('data-frame-id'), sh: cv.scrollHeight, sw: cv.scrollWidth });
      }
    });
    return { totalRendered: document.querySelectorAll('.s-canvas').length, overflows: overflows };
  };

  document.addEventListener('DOMContentLoaded', function () {
    bindGlobalEvents();
    App.saveReviews();
    renderActiveView();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { App.updateFontBadge(); App.refreshAllScale(); });
    }
  });
})();
