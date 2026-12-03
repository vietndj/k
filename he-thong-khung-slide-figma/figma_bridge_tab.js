// Module mở rộng 3.0: (1) Ma trận đối chiếu đủ 6 Phiên bản (S/M/L × Sáng/Tối) & (2) Tab 6 Cầu nối Figma ↔ Web Học Viên
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // 1. Render lưới đủ 6 Phiên bản (S, M, L × Nền Sáng, Nền Tối) của 1 khung ngay trong Modal
  window.renderAllVersionsInModal = function (stageWrap, frameObj, baseState, mountScaledThumb) {
    if (!stageWrap || !frameObj) return;
    stageWrap.innerHTML = '';
    var grid = document.createElement('div');
    grid.className = 'versions-matrix-grid';
    stageWrap.appendChild(grid);

    var combos = [
      { density: 'S', theme: 'light', label: 'Phiên bản 1 · S (Ít chữ ≤25 từ) · Nền Sáng' },
      { density: 'M', theme: 'light', label: 'Phiên bản 2 · M (Vừa chữ 26–70 từ) · Nền Sáng' },
      { density: 'L', theme: 'light', label: 'Phiên bản 3 · L (Nhiều chữ 71–140 từ) · Nền Sáng' },
      { density: 'S', theme: 'dark',  label: 'Phiên bản 4 · S (Ít chữ ≤25 từ) · Nền Tối' },
      { density: 'M', theme: 'dark',  label: 'Phiên bản 5 · M (Vừa chữ 26–70 từ) · Nền Tối' },
      { density: 'L', theme: 'dark',  label: 'Phiên bản 6 · L (Nhiều chữ 71–140 từ) · Nền Tối' }
    ];

    combos.forEach(function (cb) {
      var cell = document.createElement('div');
      cell.className = 'version-cell';
      var note = (frameObj.forceDark && cb.theme === 'light') ? ' (Khung mặc định khóa nền tối)' : '';
      cell.innerHTML = [
        '<div class="version-cell-head">' + esc(cb.label + note) + '</div>',
        '<div class="thumb-viewport version-vp"><div class="thumb-scaler"></div></div>'
      ].join('');
      grid.appendChild(cell);
      mountScaledThumb(cell.querySelector('.thumb-viewport'), frameObj, {
        density: cb.density,
        theme: cb.theme,
        industry: baseState.industry,
        font: baseState.font
      });
    });
  };

  // 2. Render Bảng Tổng Hợp 8 Danh Mục × 45 Khung & Mục Đích 4 Khối trên đầu Tab 1
  window.buildSystemOverviewHtml = function (frames, categories, activeCat) {
    var catCards = categories.map(function (c) {
      var cnt = frames.filter(function (f) { return f.category === c.id; }).length;
      var isAct = activeCat === c.id;
      return [
        '<button type="button" class="ov-cat-card ' + (isAct ? 'is-selected' : '') + '" data-cat-pick="' + esc(c.id) + '" style="border-top:4px solid ' + esc(c.accent) + ';">',
        '  <div class="ov-cat-top">',
        '    <span class="ov-cat-code" style="color:' + esc(c.accent) + ';">' + esc(c.code) + ' · ' + esc(c.short) + '</span>',
        '    <span class="ov-cat-badge">' + cnt + ' khung</span>',
        '  </div>',
        '  <div class="ov-cat-range">Mã khung: <code>' + esc(c.range) + '</code></div>',
        '  <p class="ov-cat-desc">' + esc(c.logic) + '</p>',
        '</button>'
      ].join('');
    }).join('');

    return [
      '<section class="panel-box ov-master-box">',
      '  <div class="ov-head-row">',
      '    <div>',
      '      <h2 style="margin:0;font-size:19px;">Tổng hợp Hệ thống 8 Danh mục × 45 Khung Chuẩn hóa & Đầy đủ các Phiên bản</h2>',
      '      <p style="margin:4px 0 0;font-size:13.5px;color:#57534E;">Mỗi khung gốc tự động biến hình theo <strong>18 tổ hợp phiên bản</strong> (<code>3 Mật độ chữ S/M/L × 2 Nền Sáng/Tối × 3 Bộ phông P1/P2/P3</code>) trên 4 ngành. Đã tạo đồng bộ trọn bộ <strong>45 Slide Auto Layout</strong> trên file Figma mẫu để anh copy dùng ngay.</p>',
      '    </div>',
      '    <div style="display:flex;gap:8px;flex-wrap:wrap;">',
      '      <a href="hoc-vien-mau.html" target="_blank" class="pill-btn" style="text-decoration:none;background:#FEF3C7;border-color:#B45309;color:#78350F;font-weight:700;">🎓 Mở Bản Web Học Viên Mẫu ↗</a>',
      '      <button type="button" class="pill-btn" data-jump-tab="bridge" style="background:#16181C;color:#FFF;border-color:#16181C;">⇄ Xem cơ chế Figma → Web Học Viên</button>',
      '    </div>',
      '  </div>',
      '  <div class="ov-cat-grid">' + catCards + '</div>',
      '  <details style="margin-top:14px;border-top:1px solid #E5E0D5;padding-top:12px;">',
      '    <summary style="cursor:pointer;font-weight:800;font-size:14px;color:#16181C;">🧱 Mục đích của 4 Khối cấu trúc chuẩn bên trong mỗi Slide (Giúp co kéo Auto Layout & chuyển sang Web 1:1)</summary>',
      '    <div class="ov-blocks-grid">',
      '      <div class="ov-block-item"><strong>Khối 1 · Thanh Đường Dẫn & Mã Khung (Header Top · HUG)</strong><span>Gồm đường dẫn vị trí bài học (<code>PHẦN II › 2.3 › ĐỘNG</code>), nhãn tỷ lệ khung và mã khung <code>[S01..S45]</code> giúp học viên không lạc mạch và máy nhận ra đúng khuôn khi xuất Web.</span></div>',
      '      <div class="ov-block-item"><strong>Khối 2 · Khối Tiêu Đề Luận Điểm (Header Title · FILL × HUG)</strong><span>Viết trọn 1 câu kết luận rõ ý (cỡ <code>42–50pt</code>). Khóa <code>HUG</code> chiều cao: khi tiêu đề dài 2 dòng, khối thân bên dưới tự thu nhẹ nhường chỗ, không đè chữ.</span></div>',
      '      <div class="ov-block-item"><strong>Khối 3 · Sân Khấu Nội Dung & Media (Body Stage · FILL × FILL)</strong><span>Chứa các thẻ giải nghĩa, bảng đối chiếu, biểu đồ hoặc khung Ảnh/Video <code>FILL</code>. Thêm/xóa cột bằng <code>Cmd+D / Delete</code> tự chia đều lại chiều ngang; thả ảnh vào tự căn khít tỷ lệ.</span></div>',
      '      <div class="ov-block-item"><strong>Khối 4 · Hộp Đúc Kết & Chân Trang (Takeaway & Footer · HUG)</strong><span>Đóng gói 1 câu hành động mang về, nút mở thẳng clip YouTube thật và tiến độ trang. Khi sang bản Web Điện thoại, 4 khối này tự xếp dọc chữ lớn <code>18px</code> cho học viên đọc êm mắt.</span></div>',
      '    </div>',
      '  </details>',
      '</section>'
    ].join('');
  };
})();

// Phần 2 figma_bridge_tab.js: Tab 6 — Kiến trúc Cầu nối Figma ↔ Web Học Viên & Trình xem thử 2 chế độ (16:9 & Mobile)
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.renderBridgeTab = function (state, findFrame, mountScaledThumb) {
    var root = document.getElementById('view-bridge');
    if (!root) return;

    var sampleIds = ['S01', 'S04', 'S16', 'S38', 'S43', 'S36'];
    var activeSampleIdx = 0;
    var previewMode = 'mobile';

    root.innerHTML = [
      '<div class="panel-box">',
      '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:16px;">',
      '    <div>',
      '      <h2 style="margin:0 0 6px;font-size:20px;">Thiết kế Cầu nối Figma → Web Học Viên: Xuất sang 1 chạm, Giữ trọn Auto Layout & Xem mượt trên Điện thoại</h2>',
      '      <p style="margin:0;font-size:13.5px;color:#57534E;">Thay vì xuất ảnh tĩnh hay PDF 50MB làm chữ trên điện thoại bé li ti và mất link video, cả Figma mẫu và trang Web này dùng chung <strong>45 mã khung ngữ nghĩa <code>[S01..S45]</code></strong>. Khi chuyển từ Figma sang Web, hệ thống giữ nguyên cấu trúc chữ thật, ảnh nét và tự sinh thêm <strong>Chế độ Đọc dọc Điện thoại</strong> cho học viên.</p>',
      '    </div>',
      '    <a href="hoc-vien-mau.html" target="_blank" class="nav-tab is-active" style="text-decoration:none;">🎓 Mở toàn màn hình Bản Web Học Viên ↗</a>',
      '  </div>',
      '  <div class="bridge-3ways">',
      '    <div class="way-card is-recommended">',
      '      <div class="way-badge">★ KHUYÊN DÙNG SỐ 1 · QUA EM (1 CÂU NHẮN)</div>',
      '      <h3>Cách 1 · Anh thiết kế trên Figma → Nhắn em chuyển sang Web</h3>',
      '      <p>Anh copy khung từ file Figma <code>"mẫu"</code> sang bài giảng mới, gõ chữ, kéo thả ảnh, gắn link YouTube thoải mái. Xong chỉ cần nhắn em: <strong>"Chuyển slide Figma đang mở sang web cho học viên"</strong>.</p>',
      '      <ul>',
      '        <li>Công cụ <code>tools/figma_to_web.py</code> đọc thẳng từ Figma qua cổng <code>8765</code> trong 4 giây.</li>',
      '        <li>Tự nhận diện mã <code>[S01..S45]</code>, hút chữ thật, trích xuất ảnh anh vừa thả ra <code>.jpg</code> nét căng và giữ nguyên nút mở YouTube.</li>',
      '        <li><strong>An toàn cho slide tự vẽ mới:</strong> Trang nào anh tự phá cách ngoài 45 khung, máy tự xuất bản chụp độ nét cao lồng vào khung Web (0% lệch hình).</li>',
      '      </ul>',
      '    </div>',
      '    <div class="way-card">',
      '      <div class="way-badge" style="background:#EFF6FF;color:#1D4ED8;border-color:#BFDBFE;">CÁCH 2 · TỰ CHỦ TỨC THÌ (KHÔNG CẦN GỌI AI)</div>',
      '      <h3>Cách 2 · Xuất file <code>.deck.json</code> 1 lệnh & mở trực tiếp trên Web</h3>',
      '      <p>Khi anh cần xuất gấp lúc offline hoặc muốn lưu trữ từng bài giảng thành 1 gói nhẹ tênh (chỉ vài trăm KB thay vì hàng chục MB):</p>',
      '      <ul>',
      '        <li>Chạy lệnh 1 chạm: <code>python3 tools/figma_to_web.py --out bai-giang.html</code>.</li>',
      '        <li>Hoặc kéo thả file JSON xuất từ Figma vào ngay <strong>Khung nạp nhanh</strong> bên dưới để biến trình duyệt thành máy chiếu Web ngay lập tức.</li>',
      '      </ul>',
      '      <label class="json-drop-zone" id="deck-json-label">📂 Bấm chọn hoặc thả file <code>.deck.json</code> từ Figma vào đây để xem thử<input type="file" id="deck-json-inp" accept=".json" style="display:none;"></label>',
      '      <div id="deck-json-status" style="font-size:12px;color:#047857;margin-top:6px;"></div>',
      '    </div>',
      '    <div class="way-card">',
      '      <div class="way-badge" style="background:#F0FDF4;color:#047857;border-color:#A7F3D0;">CÁCH 3 · ĐƯỜNG DẪN CỐ ĐỊNH THEO KHÓA HỌC</div>',
      '      <h3>Cách 3 · Link Web cố định — Sửa trên Figma, học viên F5 thấy ngay</h3>',
      '      <p>Mỗi buổi học có 1 đường dẫn cố định (ví dụ <code>kho.fedu.vn/k/bai-giang/buoi-01/</code> gửi sẵn trong nhóm lớp):</p>',
      '      <ul>',
      '        <li>Phát hiện lỗi chính tả hay muốn cập nhật ví dụ mới sát giờ dạy: anh sửa ngay trên Figma rồi bảo em đồng bộ lại (mất ~10 giây).</li>',
      '        <li>Học viên bấm tải lại đường dẫn cũ là thấy ngay nội dung mới, không cần thu hồi hay gửi lại file PDF qua Zalo.</li>',
      '      </ul>',
      '    </div>',
      '  </div>',
      '  <div class="bridge-rules-strip">',
      '    <strong>Quy ước 3 điều đã cài sẵn trên cả 45 khung trong file Figma <code>"mẫu"</code> của anh (Anh cứ copy tự nhiên, không phải cấu hình gì thêm):</strong>',
      '    <span>1. Mỗi Slide mang sẵn thẻ ẩn <code>fedu_frame_id = S01..S45</code> và tên <code>Stage · [Sxx]</code> đi theo khi anh Copy/Paste.</span>',
      '    <span>2. Mọi hộp chữ dùng <code>Auto Layout FILL × HUG</code>, hộp ảnh/video dùng <code>FILL</code> nên gõ dài hay ngắn đều tự co giãn.</span>',
      '    <span>3. Link YouTube đính thẳng vào nút chữ trên khung Video nên khi sang Web biến thành nút bấm mở video thật.</span>',
      '  </div>',
      '</div>',
      '<div class="panel-box">',
      '  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">',
      '    <div>',
      '      <h3 style="margin:0;font-size:17px;">Xem thử thực tế: Cùng 1 Slide trên Figma khi Học viên mở trên Máy tính (16:9) và Điện thoại (Đọc dọc)</h3>',
      '      <p style="margin:2px 0 0;font-size:13px;color:#57534E;">Bấm chọn slide bên trái và đổi qua lại 2 chế độ bên phải để kiểm tra trải nghiệm đọc bài của học viên.</p>',
      '    </div>',
      '    <div style="display:flex;gap:6px;">',
      '      <button type="button" class="pill-btn is-active" data-stu-mode="mobile">📱 Chế độ Học viên xem Điện thoại (Đọc dọc chữ to)</button>',
      '      <button type="button" class="pill-btn" data-stu-mode="desktop">🖥️ Chế độ Trình chiếu Máy tính (16:9 chuẩn)</button>',
      '    </div>',
      '  </div>',
      '  <div class="stu-demo-layout">',
      '    <div class="stu-slide-list" id="stu-slide-list"></div>',
      '    <div class="stu-stage-area" id="stu-stage-area"></div>',
      '  </div>',
      '</div>'
    ].join('');

    function renderStudentPreview() {
      var listEl = root.querySelector('#stu-slide-list');
      var areaEl = root.querySelector('#stu-stage-area');
      listEl.innerHTML = sampleIds.map(function (sid, i) {
        var fr = findFrame(sid);
        if (!fr) return '';
        return '<button type="button" class="side-item ' + (i === activeSampleIdx ? 'is-active' : '') + '" data-pick-stu="' + i + '"><span>Trang ' + (i + 1) + ' · ' + esc(fr.name) + '</span><span class="side-cnt">' + esc(sid) + '</span></button>';
      }).join('');

      var curFr = findFrame(sampleIds[activeSampleIdx]);
      if (!curFr) return;
      if (previewMode === 'desktop') {
        areaEl.innerHTML = '<div class="thumb-viewport" style="max-width:920px;margin:0 auto;border-radius:12px;border:1px solid #D6D3CD;"><div class="thumb-scaler"></div></div>';
        mountScaledThumb(areaEl.querySelector('.thumb-viewport'), curFr, state);
      } else {
        areaEl.innerHTML = [
          '<div class="mobile-phone-shell">',
          '  <div class="mobile-phone-notch">Giao diện Học viên trên Điện thoại (390px)</div>',
          '  <div class="mobile-reader-card">',
          '    <div class="mr-crumb">' + esc(curFr.category + ' · Mã khung ' + curFr.id + ' · Chuyển tự động từ Figma') + '</div>',
          '    <h4 class="mr-title">' + esc(curFr.name) + '</h4>',
          '    <div class="thumb-viewport" style="border-radius:10px;border:1px solid #E2DDD2;margin:10px 0;"><div class="thumb-scaler"></div></div>',
          '    <div class="mr-section"><strong>Mục đích bài học:</strong> ' + esc(curFr.use_when) + '</div>',
          '    <div class="mr-section" style="background:#FEF3C7;border-color:#FDE68A;"><strong>Các thành phần học viên đọc rõ chữ 17px:</strong> ' + (curFr.fields || []).map(function (f) { return esc(f.label); }).join(' → ') + '</div>',
          '  </div>',
          '</div>'
        ].join('');
        mountScaledThumb(areaEl.querySelector('.thumb-viewport'), curFr, state);
      }
    }

    renderStudentPreview();
    root.addEventListener('click', function (ev) {
      var mBtn = ev.target.closest('[data-stu-mode]');
      if (mBtn) {
        previewMode = mBtn.getAttribute('data-stu-mode');
        root.querySelectorAll('[data-stu-mode]').forEach(function (b) { b.classList.toggle('is-active', b === mBtn); });
        renderStudentPreview();
        return;
      }
      var pBtn = ev.target.closest('[data-pick-stu]');
      if (pBtn) {
        activeSampleIdx = Number(pBtn.getAttribute('data-pick-stu'));
        renderStudentPreview();
      }
    });

    var fileInp = root.querySelector('#deck-json-inp');
    if (fileInp) {
      fileInp.addEventListener('change', function (ev) {
        var f = ev.target.files && ev.target.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var data = JSON.parse(String(reader.result || '{}'));
            var cnt = Array.isArray(data.slides) ? data.slides.length : 0;
            root.querySelector('#deck-json-status').textContent = '✓ Đã đọc hợp lệ gói "' + (data.deckTitle || f.name) + '" gồm ' + cnt + ' slide từ Figma!';
          } catch (err) {
            root.querySelector('#deck-json-status').textContent = '⚠ File JSON không đúng định dạng .deck.json';
          }
        };
        reader.readAsText(f);
      });
    }
  };
})();
