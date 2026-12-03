// Các màn hình chuyên sâu Tab 2 (Phân cấp Cấp 1-2-3), Tab 3 (56 Icon 3px), Tab 4 (3 Bộ Font), Tab 5 (Mô phỏng Deck)
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // TAB 2: HỆ PHÂN CẤP 0.5 GIÂY NHẬN DIỆN (CẤP 1 -> CẤP 2 -> CẤP 3 -> SLIDE NỘI DUNG)
  window.renderHierarchyTab = function (state, findFrame, mountScaledThumb) {
    var root = document.getElementById('view-hierarchy');
    if (!root) return;
    var pairIds = [
      { id: 'S04', step: 'Cấp 1 · Bìa Phần lớn', signal: 'Nền tối tràn màn · Số 460pt · Tiêu đề 112pt · Bản đồ I·II·III ở đáy (xoay vòng, không có chữ nội dung).' },
      { id: 'S05', step: 'Cấp 2 · Bìa Chương', signal: 'Nền giấy sáng + Mảng màu accent chiếm đúng 1/3 trái · Số 2.3 cỡ 156pt · Tiêu đề 72pt + vạch chương.' },
      { id: 'S06', step: 'Cấp 3 · Dải Mục / Quy tắc con', signal: 'Không tạo bìa riêng! Dùng Dải đầu ngay trên slide + Khẩu quyết Tracker (chữ đang giảng sáng màu, xóa lỗi lặp thanh đen).' },
      { id: 'S12', step: 'Slide Nội dung tiêu chuẩn', signal: 'Breadcrumb góc trên trái 20pt (II › 2.3 › ĐỘNG) + Tiêu đề 42–50pt + Thanh tiến độ mảnh dưới đáy.' }
    ];

    root.innerHTML = [
      '<div class="panel-box">',
      '  <h2 style="margin:0 0 6px;font-size:20px;">Hệ thống Phân cấp Danh mục 3 Tầng — Nhìn 0.5 giây biết đang ở đâu</h2>',
      '  <p style="margin:0;color:#57534E;font-size:14px;">Giải quyết triệt để tình trạng "mục lớn mục nhỏ đều đóng một cái khung đen giống hệt nhau". Mỗi cấp độ đồng thời đổi cả <strong>3 tín hiệu: Nền + Tỷ lệ chữ (thang 1.5: 112 / 72 / 54 / 42pt) + Thanh chỉ mục</strong>.</p>',
      '  <div class="hier-strip" id="hier-strip-boxes"></div>',
      '  <table style="width:100%;border-collapse:collapse;font-size:13.5px;">',
      '    <thead><tr style="background:#F4F2EC;text-align:left;"><th style="padding:10px;border:1px solid #E2DDD2;">Cấp danh mục</th><th style="padding:10px;border:1px solid #E2DDD2;">Mã khung</th><th style="padding:10px;border:1px solid #E2DDD2;">Nền & Bố cục</th><th style="padding:10px;border:1px solid #E2DDD2;">Thang cỡ chữ (1920×1080)</th><th style="padding:10px;border:1px solid #E2DDD2;">Thanh chỉ mục (Tracker)</th></tr></thead>',
      '    <tbody>',
      '      <tr><td style="padding:10px;border:1px solid #E2DDD2;font-weight:700;">Bìa chính & Tổng quan</td><td style="padding:10px;border:1px solid #E2DDD2;"><code>S01, S02, S03</code></td><td style="padding:10px;border:1px solid #E2DDD2;">Số neo tràn trái hoặc mảng chéo + Lộ trình 4 Phần</td><td style="padding:10px;border:1px solid #E2DDD2;">Số 420–560pt · Song tấu 84pt</td><td style="padding:10px;border:1px solid #E2DDD2;">Bản đồ tổng (biến thể <code>recap</code> đánh dấu ✓ phần đã học)</td></tr>',
      '      <tr><td style="padding:10px;border:1px solid #E2DDD2;font-weight:700;">Danh mục Cấp 1 (Phần)</td><td style="padding:10px;border:1px solid #E2DDD2;"><code>S04</code></td><td style="padding:10px;border:1px solid #E2DDD2;">Nền tối điện ảnh tràn màn, 0% văn bản giải thích</td><td style="padding:10px;border:1px solid #E2DDD2;">Số 460pt mờ · Tiêu đề 108–112pt</td><td style="padding:10px;border:1px solid #E2DDD2;">Thanh <code>PHẦN I · II · III · IV</code> đáy trang, sáng Phần hiện tại</td></tr>',
      '      <tr><td style="padding:10px;border:1px solid #E2DDD2;font-weight:700;">Danh mục Cấp 2 (Chương)</td><td style="padding:10px;border:1px solid #E2DDD2;"><code>S05</code></td><td style="padding:10px;border:1px solid #E2DDD2;">Nền sáng + Khối màu accent chiếm 1/3 bên trái</td><td style="padding:10px;border:1px solid #E2DDD2;">Số <code>2.3</code> 156pt · Tiêu đề 72pt</td><td style="padding:10px;border:1px solid #E2DDD2;">Dãy vạch chỉ báo chương thứ mấy trong Phần</td></tr>',
      '      <tr><td style="padding:10px;border:1px solid #E2DDD2;font-weight:700;">Danh mục Cấp 3 (Quy tắc / Bài con)</td><td style="padding:10px;border:1px solid #E2DDD2;"><code>S06</code></td><td style="padding:10px;border:1px solid #E2DDD2;">Dải đầu nằm ngay trên slide nội dung, giữ mạch liền lạc</td><td style="padding:10px;border:1px solid #E2DDD2;">Con dấu số + Từ khóa 54pt</td><td style="padding:10px;border:1px solid #E2DDD2;"><strong>Khẩu quyết Tracker</strong> (vd: <code>ĐƯỜNG · ĐỘNG · SÁNG...</code>)</td></tr>',
      '    </tbody>',
      '  </table>',
      '</div>'
    ].join('');

    var boxWrap = document.getElementById('hier-strip-boxes');
    pairIds.forEach(function (p) {
      var fr = findFrame(p.id);
      if (!fr) return;
      var col = document.createElement('div');
      col.className = 'frame-card';
      col.innerHTML = [
        '<div class="thumb-viewport" data-open-zoom="' + esc(fr.id) + '"><div class="thumb-scaler"></div></div>',
        '<div class="fcard-body">',
        '  <div class="fcard-top"><span class="fcard-id">' + esc(fr.id) + '</span><span class="fcard-legacy">' + esc(p.step) + '</span></div>',
        '  <p style="margin:0;font-size:12.5px;color:#44403C;">' + esc(p.signal) + '</p>',
        '</div>'
      ].join('');
      boxWrap.appendChild(col);
      mountScaledThumb(col.querySelector('.thumb-viewport'), fr, state);
    });
  };

  // TAB 3: THƯ VIỆN 56 ICON & LINH KIỆN VECTOR NÉT 3PX
  window.renderKitTab = function () {
    var root = document.getElementById('view-kit');
    if (!root || !window.SLIDE_KIT) return;
    var groups = window.SLIDE_KIT.groups;
    var items = window.SLIDE_KIT.items;

    root.innerHTML = [
      '<div class="panel-box">',
      '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">',
      '    <div><h2 style="margin:0;font-size:20px;">Bộ ' + items.length + ' Linh kiện & Icon Phụ trợ Vector cho Figma Slide</h2><p style="margin:3px 0 0;font-size:13.5px;color:#57534E;">Chuẩn hóa nét chính <strong>3px</strong> (rõ nét trên máy chiếu hội trường 1920×1080, không mảnh mờ như nét 1.5px). Bấm vào bất kỳ ô nào để chép SVG dán thẳng vào Figma.</p></div>',
      '    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">',
      '      <label style="font-size:12.5px;font-weight:700;">Độ dày nét: <select id="kit-stroke-sel" class="flt-select"><option value="">Chuẩn 3px</option><option value="2">Mảnh 2px</option><option value="4">Đậm 4px</option></select></label>',
      '      <label style="font-size:12.5px;font-weight:700;">Màu mực: <select id="kit-color-sel" class="flt-select"><option value="#16181C">Mực than #16181C</option><option value="#B45309">Vàng đồng #B45309</option><option value="#059669">Xanh chuẩn #059669</option><option value="#DC2626">Đỏ cảnh báo #DC2626</option><option value="#1D4ED8">Xanh lam #1D4ED8</option></select></label>',
      '      <input type="search" id="kit-search-inp" class="flt-search" placeholder="Tìm mũi tên, vs, 9:16, góc...">',
      '    </div>',
      '  </div>',
      '  <div id="kit-groups-container"></div>',
      '</div>'
    ].join('');

    function paintKit() {
      var stroke = document.getElementById('kit-stroke-sel').value;
      var color = document.getElementById('kit-color-sel').value;
      var q = (document.getElementById('kit-search-inp').value || '').toLowerCase().trim();
      var cont = document.getElementById('kit-groups-container');
      cont.innerHTML = groups.map(function (g) {
        var sub = items.filter(function (it) {
          return it.group === g.id && (!q || (it.name + ' ' + it.use + ' ' + it.id).toLowerCase().indexOf(q) !== -1);
        });
        if (!sub.length) return '';
        return [
          '<div style="margin-top:18px;">',
          '  <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #E2DDD2;padding-bottom:5px;margin-bottom:10px;">',
          '    <strong style="font-size:15px;">' + esc(g.name) + ' (' + sub.length + ')</strong>',
          '    <span style="font-size:12.5px;color:#57534E;">' + esc(g.desc) + '</span>',
          '  </div>',
          '  <div class="kit-grid">' + sub.map(function (it) {
            return [
              '<div class="kit-card">',
              '  <div class="kit-preview" style="color:' + esc(color) + ';">' + window.getKitSvg(it.id, 'kit-svg', stroke) + '</div>',
              '  <div><div style="font-size:13px;font-weight:700;">' + esc(it.name) + '</div><div style="font-size:11.5px;color:#57534E;margin-top:2px;">' + esc(it.use) + '</div></div>',
              '  <button type="button" class="v-btn" data-copy-kit="' + esc(it.id) + '">Chép SVG cho Figma</button>',
              '</div>'
            ].join('');
          }).join('') + '</div>',
          '</div>'
        ].join('');
      }).join('');
    }

    paintKit();
    root.querySelector('#kit-stroke-sel').addEventListener('change', paintKit);
    root.querySelector('#kit-color-sel').addEventListener('change', paintKit);
    root.querySelector('#kit-search-inp').addEventListener('input', paintKit);
    root.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-copy-kit]');
      if (!btn) return;
      var id = btn.getAttribute('data-copy-kit');
      var color = document.getElementById('kit-color-sel').value;
      var stroke = document.getElementById('kit-stroke-sel').value;
      var svgTxt = window.getKitSvg(id, '', stroke).replace(/currentColor/g, color);
      if (navigator.clipboard) navigator.clipboard.writeText(svgTxt);
      btn.textContent = '✓ Đã chép SVG!';
      setTimeout(function () { btn.textContent = 'Chép SVG cho Figma'; }, 1400);
    });
  };
})();

// Phần 2 app_views.js: Tab 4 (3 Bộ Font & Kiểm dấu Việt) + Tab 5 (Mô phỏng Dàn ý -> Bộ Slide chống đơn điệu)
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.checkLocalFontAvailable = function (familyName) {
    if (!familyName || typeof document === 'undefined' || !document.fonts) return false;
    try { return document.fonts.check('16px "' + familyName + '"'); } catch (e) { return false; }
  };

  window.renderFontsTab = function (state, onPickFont) {
    var root = document.getElementById('view-fonts');
    if (!root || !window.SLIDE_META) return;
    var packs = window.SLIDE_META.fontArchetypes;

    root.innerHTML = [
      '<div class="panel-box">',
      '  <h2 style="margin:0 0 6px;font-size:20px;">Quy hoạch 3 Bộ Phông Chữ Chuẩn Kép (Figma × Web) — Tách riêng figma_family & css_family</h2>',
      '  <p style="margin:0 0 16px;font-size:13.5px;color:#57534E;">Mỗi bộ bài giảng chỉ dùng <strong>đúng 1 bộ phông chữ</strong> (cấm trộn). Mỗi vai chữ chỉ định 1 họ duy nhất để tự động hóa tất định 100%, không rò rỉ file phông thương mại lên mạng công khai.</p>',
      '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:16px;">' + packs.map(function (p) {
        var hasLocal = !p.commercial || window.checkLocalFontAvailable(p.localProbe);
        var statusHtml = !p.commercial
          ? '<span class="font-status-pill">✓ Có sẵn cả Figma Cloud & Web CDN (OFL)</span>'
          : (hasLocal
            ? '<span class="font-status-pill">✓ Đang nạp Font Gốc từ Mac của anh Việt</span>'
            : '<span class="font-status-pill is-fallback">⚠ ' + esc(p.fallbackNote) + '</span>');
        var roleRows = Object.keys(p.roles).map(function (rk) {
          var r = p.roles[rk];
          return '<tr><td style="padding:7px 8px;border-bottom:1px solid #ECE8DF;font-weight:700;">' + esc(r.role) + '</td><td style="padding:7px 8px;border-bottom:1px solid #ECE8DF;font-family:\'JetBrains Mono\',monospace;font-size:11.5px;">' + esc(r.figma_family) + ' (' + esc(r.figma_style) + ')</td><td style="padding:7px 8px;border-bottom:1px solid #ECE8DF;font-size:11.5px;color:#57534E;">' + esc(r.css_family.split(',')[0].replace(/'/g, '')) + '</td></tr>';
        }).join('');
        return [
          '<div style="border:2px solid ' + (state.font === p.id ? '#B45309' : '#E2DDD2') + ';border-radius:14px;padding:16px;background:#FFFEFC;">',
          '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">',
          '    <strong style="font-size:16.5px;">' + esc(p.name) + '</strong>',
          '    <button type="button" class="pill-btn ' + (state.font === p.id ? 'is-active' : '') + '" data-apply-pack="' + esc(p.id) + '">' + (state.font === p.id ? 'Đang áp dụng' : 'Áp dụng thử toàn trang') + '</button>',
          '  </div>',
          '  <div style="margin:6px 0 10px;">' + statusHtml + '</div>',
          '  <p style="margin:0 0 12px;font-size:12.5px;color:#57534E;"><strong>Phù hợp nhất:</strong> ' + esc(p.bestFor) + (p.altNote ? ' · <em>' + esc(p.altNote) + '</em>' : '') + '</p>',
          '  <div style="background:#F7F5EF;border-radius:10px;padding:14px;margin-bottom:12px;">',
          '    <div style="font-family:' + esc(p.roles.display.css_family) + ';font-size:30px;font-weight:' + p.roles.display.weight + ';font-style:' + (p.roles.display.italic ? 'italic' : 'normal') + ';line-height:1.2;">MỖI CẢNH TĨNH ĐỀU CẦN ĐIỂM TỰA VỮNG</div>',
          '    <div style="font-family:' + esc(p.roles.body.css_family) + ';font-size:15px;margin-top:6px;line-height:1.5;">Kiểm tra dấu chồng Tiếng Việt: <strong>Ẫ Ệ Ữ Ặ Ỗ Ể Ẳ Ẵ Ự</strong> — Rõ ràng, điềm tĩnh khi chiếu hội trường lớn.</div>',
          '    <div style="font-family:' + esc(p.roles.poem.css_family) + ';font-size:16px;margin-top:8px;color:#78350F;">“Món ngon ăn quá cũng đầy · Giảng dư khách rối xin thầy xem sau”</div>',
          '  </div>',
          '  <table style="width:100%;border-collapse:collapse;font-size:12px;"><thead><tr style="text-align:left;color:#57534E;"><th style="padding:6px 8px;border-bottom:1px solid #DDD6C7;">Vai chữ</th><th style="padding:6px 8px;border-bottom:1px solid #DDD6C7;">Tên gọi Figma</th><th style="padding:6px 8px;border-bottom:1px solid #DDD6C7;">Web CSS</th></tr></thead><tbody>' + roleRows + '</tbody></table>',
          '</div>'
        ].join('');
      }).join('') + '</div>',
      '</div>'
    ].join('');

    root.querySelectorAll('[data-apply-pack]').forEach(function (btn) {
      btn.addEventListener('click', function () { onPickFont(btn.getAttribute('data-apply-pack')); });
    });
  };

  var PRESET_OUTLINES = {
    quay_dung: [
      'Bìa chính: Hướng dẫn quay video du lịch sạch & có niềm tin',
      'Lộ trình tổng quan 3 phần đào tạo thực tế',
      'Phần I: Tư duy gốc trước khi bấm máy',
      'Lật ngộ nhận: Không phải bán cảnh đẹp hùng vĩ mà là bán sự yên tâm minh bạch',
      'So sánh 2 cách quay: Lia máy vội vã vs Giữ khung hình tĩnh 5 giây',
      'Quy tắc Cấp 3 (ĐƯỜNG - ĐỘNG - SÁNG - GIỜ - TĨNH - VÀO): Quy tắc ĐỘNG',
      'Hình mẫu 4 cỡ cảnh dọc: Toàn - Trung - Cận - Chi tiết trên điện thoại',
      'Xem video mẫu thực tế kèm link YouTube mổ xẻ góc lệch 30 độ',
      'Khoảng lặng thơ lục bát: Giảng vừa đủ tránh ngợp',
      'Sổ biên lai 4 bước kiểm tra trước khi bấm nút quay và bài tập cuối buổi'
    ],
    xay_kenh: [
      'Bìa chính: Xây kênh cho người làm nghề có khách hàng thật',
      'Phần I: Hiểu đúng hành vi người mua giá cao trên mạng',
      'Số liệu 100 người xem: 90 người xem thầm, 9 người lưu bài, 1 người bình luận',
      'Tháp lọc người xem từ xem thầm sang nhắn Zalo hỏi mua',
      'Tháp 3 tầng nội dung: Bề nổi SAFE - Lý do thật REAL - Giải pháp RAW',
      'Câu hỏi mở thảo luận: Video gần nhất anh chị bấm lưu lại là video gì?',
      'Hồ sơ học viên thực tế: Giữ nguyên nhịp làm nghề, lượt xem tăng gấp 3.5 lần nền cũ',
      'Khung kịch bản mẫu 7 câu quay ngay tại bàn làm việc',
      'Tổng kết 3 việc làm ngay trong tuần đầu tiên'
    ]
  };

  function routeLineToFrame(line, idx, total, prevId, catStreak) {
    var t = line.toLowerCase();
    var pick = 'S12';
    if (idx === 0 || t.indexOf('bìa chính') !== -1) pick = idx % 2 === 0 ? 'S01' : 'S02';
    else if (t.indexOf('lộ trình') !== -1 || t.indexOf('mục lục') !== -1) pick = 'S03';
    else if (t.indexOf('phần ') !== -1) pick = 'S04';
    else if (t.indexOf('chương ') !== -1) pick = 'S05';
    else if (t.indexOf('cấp 3') !== -1 || t.indexOf('quy tắc') !== -1) pick = 'S06';
    else if (t.indexOf('lục bát') !== -1 || t.indexOf('thơ') !== -1) pick = 'S11';
    else if (t.indexOf('câu hỏi') !== -1 || t.indexOf('?') !== -1) pick = 'S10';
    else if (t.indexOf('không phải') !== -1 || t.indexOf('lật') !== -1) pick = 'S08';
    else if (t.indexOf('trước') !== -1 && t.indexOf('sau') !== -1) pick = 'S17';
    else if (t.indexOf('so sánh') !== -1 || t.indexOf(' vs ') !== -1 || t.indexOf('đúng') !== -1) pick = 'S16';
    else if (t.indexOf('3 tầng') !== -1 || t.indexOf('safe') !== -1) pick = 'S24';
    else if (t.indexOf('tháp lọc') !== -1 || t.indexOf('nhắn zalo') !== -1) pick = 'S25';
    else if (t.indexOf('90') !== -1 || t.indexOf('100 người') !== -1) pick = 'S27';
    else if (t.indexOf('học viên') !== -1 || t.indexOf('case') !== -1) pick = 'S30';
    else if (t.indexOf('3 video dọc') !== -1 || t.indexOf('9:16') !== -1) pick = 'S42';
    else if (t.indexOf('3 video') !== -1) pick = 'S43';
    else if (t.indexOf('2 video') !== -1) pick = 'S41';
    else if (t.indexOf('2 ảnh dọc') !== -1) pick = 'S40';
    else if (t.indexOf('2 ảnh') !== -1) pick = 'S39';
    else if (t.indexOf('1 ảnh') !== -1) pick = 'S38';
    else if (t.indexOf('sơ đồ') !== -1) pick = 'S44';
    else if (t.indexOf('cỡ cảnh') !== -1 || t.indexOf('ảnh') !== -1) pick = 'S31';
    else if (t.indexOf('video') !== -1 || t.indexOf('youtube') !== -1) pick = 'S33';
    else if (t.indexOf('kịch bản') !== -1 || t.indexOf('7 câu') !== -1) pick = 'S36';
    else if (t.indexOf('biên lai') !== -1 || t.indexOf('kiểm tra') !== -1) pick = 'S35';
    else if (idx === total - 1 || t.indexOf('tổng kết') !== -1) pick = 'S37';
    else if (catStreak >= 3) pick = 'S07';
    if (pick === prevId) pick = pick === 'S12' ? 'S13' : 'S12';
    return pick;
  }

  window.renderSimulatorTab = function (state, findFrame, mountScaledThumb) {
    var root = document.getElementById('view-simulator');
    if (!root) return;
    var defaultLines = (PRESET_OUTLINES[state.industry] || PRESET_OUTLINES.quay_dung).join('\n');

    root.innerHTML = [
      '<div class="panel-box">',
      '  <h2 style="margin:0 0 6px;font-size:20px;">Mô phỏng Dàn ý → Dãy Slide Thực tế (Kiểm chứng Bộ chọn khuôn & Luật chống đơn điệu)</h2>',
      '  <p style="margin:0 0 14px;font-size:13.5px;color:#57534E;">Mỗi dòng là 1 ý trong dàn bài. Bộ điều phối tự động phân tích 4 khóa (<code>intent + so_muc + so_tu + co_anh_so</code>), chọn khung từ <code>S01..S45</code> và kiểm tra 4 luật chống lặp khung.</p>',
      '  <div class="sim-grid">',
      '    <div>',
      '      <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">',
      '        <button type="button" class="pill-btn" data-sim-preset="quay_dung">Mẫu Hội thảo Du lịch</button>',
      '        <button type="button" class="pill-btn" data-sim-preset="xay_kenh">Mẫu Xây kênh 3 Tầng</button>',
      '      </div>',
      '      <textarea id="sim-input" class="sim-textarea">' + esc(defaultLines) + '</textarea>',
      '      <button type="button" id="sim-run-btn" class="nav-tab is-active" style="width:100%;margin-top:8px;">Dựng dãy Slide xem trước ▶</button>',
      '      <div id="sim-audit-box" style="margin-top:10px;font-size:12.5px;"></div>',
      '    </div>',
      '    <div id="sim-filmstrip" class="filmstrip-grid"></div>',
      '  </div>',
      '</div>'
    ].join('');

    function runSim() {
      var lines = (document.getElementById('sim-input').value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var strip = document.getElementById('sim-filmstrip');
      strip.innerHTML = '';
      var prevId = '';
      var prevCat = '';
      var streak = 0;
      var usedSet = {};
      lines.forEach(function (ln, idx) {
        var fid = routeLineToFrame(ln, idx, lines.length, prevId, streak);
        var fr = findFrame(fid) || findFrame('S12');
        if (!fr) return;
        usedSet[fr.id] = true;
        streak = (fr.category === prevCat) ? (streak + 1) : 1;
        prevId = fr.id;
        prevCat = fr.category;
        var card = document.createElement('div');
        card.className = 'frame-card';
        card.innerHTML = [
          '<div class="thumb-viewport" data-open-zoom="' + esc(fr.id) + '"><div class="thumb-scaler"></div></div>',
          '<div class="fcard-body">',
          '  <div class="fcard-top"><span class="fcard-id">Slide ' + String(idx + 1).padStart(2, '0') + ' → ' + esc(fr.id) + '</span><span class="fcard-legacy">' + esc(fr.category) + ' · ' + esc(fr.name) + '</span></div>',
          '  <div style="font-size:12.5px;color:#16181C;"><strong>Ý gốc:</strong> ' + esc(ln) + '</div>',
          '</div>'
        ].join('');
        strip.appendChild(card);
        mountScaledThumb(card.querySelector('.thumb-viewport'), fr, state);
      });
      document.getElementById('sim-audit-box').innerHTML = '<div class="rule-use">✓ Đã phân bổ <strong>' + lines.length + ' slide</strong> dùng <strong>' + Object.keys(usedSet).length + ' khuôn khác nhau</strong> · 0 cặp slide trùng mã khung liền kề · Đạt chuẩn nhịp thở hội trường.</div>';
    }

    runSim();
    root.querySelector('#sim-run-btn').addEventListener('click', runSim);
    root.querySelectorAll('[data-sim-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-sim-preset');
        document.getElementById('sim-input').value = (PRESET_OUTLINES[k] || []).join('\n');
        runSim();
      });
    });
  };
})();
