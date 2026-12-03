// Danh mục D8 (S35..S37): Thực hành, Kịch bản Mẫu & Đóng gói Hành động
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
      ? window.getKitSvg(id, cls || 'd8-kit')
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
    return { density: d, industry: ind };
  }

  function ensureD8Styles() {
    if (typeof document === 'undefined' || document.getElementById('d8-frame-styles')) return;
    var st = document.createElement('style');
    st.id = 'd8-frame-styles';
    st.textContent = [
      '.s-canvas:has(> .d8-canvas){position:relative;}',
      '.s-canvas.d8-canvas{width:1920px;height:1080px;box-sizing:border-box;padding:48px 104px 46px;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;}',
      '.s-canvas > .s-canvas.d8-canvas{position:absolute;inset:0;width:100%;height:100%;}',
      '.d8-canvas *,.d8-canvas *::before,.d8-canvas *::after{box-sizing:border-box;}',
      '.d8-topbar{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:30px;margin-bottom:12px;}',
      '.d8-crumb{display:inline-flex;align-items:center;gap:10px;font-family:var(--f-mono);font-size:20px;font-weight:500;color:var(--c-muted);}',
      '.d8-crumb svg{width:42px;height:20px;color:var(--c-accent);flex-shrink:0;}',
      '.d8-pill-meta{display:inline-flex;align-items:center;gap:10px;padding:5px 16px;border-radius:999px;border:1.5px solid var(--c-border);background:var(--c-surface);font-family:var(--f-mono);font-size:20px;color:var(--c-muted);}',
      '.d8-head-row{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:18px;}',
      '.d8-h1{margin:0;font-family:var(--f-disp);font-size:44px;line-height:1.15;color:var(--c-ink);letter-spacing:-0.015em;}',
      '.d8-sub{margin:6px 0 0;font-size:22px;line-height:1.35;color:var(--c-muted);}',
      '.d8-body{flex:1;min-height:0;display:flex;flex-direction:column;}',
      /* S35 Sổ biên lai Checklist */
      '.d8-receipt{flex:1;min-height:0;background:var(--c-surface);border:2px solid var(--c-border);border-top:5px solid var(--c-ink);border-radius:20px;padding:18px 28px;display:flex;flex-direction:column;justify-content:space-between;}',
      '.d8-rcp-rows{flex:1;min-height:0;display:grid;grid-template-rows:repeat(4,1fr);}',
      '.d8-rcp-row{display:grid;grid-template-columns:108px 64px 1fr 410px;align-items:center;gap:20px;border-bottom:1.5px dashed var(--c-border);padding:10px 4px;}',
      '.d8-rcp-row:last-child{border-bottom:none;}',
      '.d8-rcp-num{font-family:var(--f-anchor);font-size:60px;line-height:1;color:var(--c-accent);}',
      '.d8-rcp-chk{width:46px;height:46px;border-radius:11px;border:2.5px solid var(--c-good);background:var(--c-bg);color:var(--c-good);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;}',
      '.d8-rcp-title{margin:0;font-size:27px;font-weight:700;line-height:1.25;color:var(--c-ink);}',
      '.d8-rcp-desc{margin:5px 0 0;font-size:21px;line-height:1.34;color:var(--c-muted);}',
      '.d8-rcp-std{justify-self:end;width:100%;padding:12px 18px;border-radius:12px;background:var(--c-bg);border:1.5px solid var(--c-border);font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-ink);text-align:right;}',
      '.d8-rcp-foot{padding-top:12px;border-top:2px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;font-family:var(--f-mono);font-size:20px;color:var(--c-good);font-weight:700;}',
      '.d8-stamp-good{display:inline-flex;align-items:center;gap:10px;padding:8px 18px;border-radius:999px;border:2px solid var(--c-good);color:var(--c-good);font-family:var(--f-mono);font-size:20px;font-weight:700;flex-shrink:0;}',
      '.d8-stamp-good svg{width:26px;height:26px;}',
      /* S36 Kịch bản mẫu 7 câu */
      '.d8-script-tbl{flex:1;min-height:0;background:var(--c-surface);border:2px solid var(--c-border);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;}',
      '.d8-sc-thead{display:grid;grid-template-columns:205px 380px 1fr;gap:20px;padding:12px 26px;background:var(--c-bg);border-bottom:2px solid var(--c-border);font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);}',
      '.d8-sc-tbody{flex:1;min-height:0;display:grid;grid-template-rows:repeat(7,1fr);}',
      '.d8-sc-row{display:grid;grid-template-columns:205px 380px 1fr;gap:20px;align-items:center;padding:6px 26px;border-bottom:1px solid var(--c-border);min-height:0;}',
      '.d8-sc-row:last-child{border-bottom:none;}',
      '.d8-sc-time{font-family:var(--f-mono);font-size:21px;font-weight:700;color:var(--c-accent);}',
      '.d8-sc-chip{display:inline-flex;align-items:center;padding:6px 14px;border-radius:10px;background:var(--c-bg);border:1.5px solid var(--c-border);font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-ink);justify-self:start;max-width:100%;}',
      '.d8-sc-line{margin:0;font-size:23px;line-height:1.3;color:var(--c-ink);font-weight:500;}',
      /* S37 Bài tập & Đúc kết CTA */
      '.d8-s37-split{flex:1;min-height:0;display:grid;grid-template-rows:1.08fr 1fr;gap:22px;}',
      '.d8-tasks-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;min-height:0;}',
      '.d8-task-card{background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between;min-height:0;}',
      '.d8-task-top{display:flex;align-items:center;justify-content:space-between;gap:10px;}',
      '.d8-task-badge{padding:5px 14px;border-radius:999px;background:var(--c-accent);color:#FFFFFF;font-family:var(--f-mono);font-size:20px;font-weight:700;}',
      '.d8-task-when{font-family:var(--f-mono);font-size:20px;color:var(--c-muted);}',
      '.d8-task-title{margin:10px 0 6px;font-size:27px;font-weight:700;line-height:1.25;color:var(--c-ink);}',
      '.d8-task-desc{margin:0;font-size:21px;line-height:1.36;color:var(--c-muted);}',
      '.d8-bottom-grid{display:grid;grid-template-columns:1.58fr 1fr;gap:22px;min-height:0;}',
      '.d8-hw-box{background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:20px;padding:24px 28px;display:flex;flex-direction:column;justify-content:space-between;}',
      '.d8-hw-kicker{display:inline-flex;align-items:center;gap:10px;font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);}',
      '.d8-hw-kicker svg{width:28px;height:28px;}',
      '.d8-hw-title{margin:8px 0 6px;font-size:28px;font-weight:700;line-height:1.25;color:var(--c-ink);}',
      '.d8-hw-desc{margin:0;font-size:22px;line-height:1.36;color:var(--c-ink);}',
      '.d8-hw-meta{margin-top:10px;font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-accent);}',
      '.d8-speaker-box{background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:24px 28px;display:flex;flex-direction:column;justify-content:space-between;}',
      '.d8-spk-head{display:flex;align-items:center;gap:14px;}',
      '.d8-spk-head svg{width:42px;height:42px;color:var(--c-accent);flex-shrink:0;}',
      '.d8-spk-name{margin:0;font-size:26px;font-weight:700;color:var(--c-ink);}',
      '.d8-spk-role{margin:2px 0 0;font-family:var(--f-mono);font-size:20px;color:var(--c-muted);}',
      '.d8-spk-note{margin:10px 0;font-size:21px;line-height:1.36;color:var(--c-muted);}',
      '.d8-spk-chan{padding:10px 16px;border-radius:12px;background:var(--c-bg);border:1px solid var(--c-border);font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-ink);}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var DATA_S35 = {
    quay_dung: {
      hS: 'Bốn bước kiểm trước khi quay',
      hM: 'Sổ kiểm 4 bước tại bàn trước khi bấm nút ghi hình',
      hL: 'Phiếu rà soát 4 hạng mục bắt buộc để quay một lần dùng được ngay',
      stamp: 'ĐẠT 4/4 TRƯỚC BẤM MÁY',
      footL: 'Đủ 4 dấu tích ✓ mới bấm máy · Tiết kiệm 30 phút quay đi quay lại.',
      rows: [
        { s: 'Lau kính máy', m: 'Lau sạch mắt camera và chạm khóa nét cố định', l: 'Dùng vạt áo mềm lau ngang mắt kính trước khi quay để đèn không bị lóa mờ.', stdS: 'AE/AF LOCK', std: 'Kính sạch · Hiện AE/AF LOCK' },
        { s: 'Đón sáng chéo', m: 'Xoay bàn đón ánh sáng cửa sổ chiếu góc chéo', l: 'Tuyệt đối không ngồi quay lưng ra cửa sổ làm tối sầm khuôn mặt.', stdS: 'Lệch 45°', std: 'Cách cửa 1.2m · Lệch 45°' },
        { s: 'Thử mic 5 giây', m: 'Ghi thử 5 giây rồi mở loa ngoài nghe kiểm lại', l: 'Kiểm đèn xanh trên đầu thu cắm sát cổng sạc để tránh quay xong mất tiếng.', stdS: 'Cách 15cm', std: 'Đèn thu xanh · Cách miệng 15cm' },
        { s: 'Chừa nhịp tĩnh', m: 'Giữ yên ánh mắt 2 giây đầu và 2 giây cuối câu', l: 'Không vội thò tay tắt máy ngay khi dứt lời để lúc cắt ghép rất nhàn.', stdS: 'Đệm 2 giây', std: 'Tĩnh 2s đầu · Giữ 2s cuối' }
      ]
    },
    xay_kenh: {
      hS: 'Bốn mục rà trước khi đăng bài',
      hM: 'Phiếu kiểm 4 điểm trước khi bấm đăng clip lên kênh',
      hL: 'Rà soát 4 tiêu chí hiển thị giúp người xem mới hiểu ngay trong 3 giây',
      stamp: 'ĐẠT 4/4 TRƯỚC KHI ĐĂNG',
      footL: 'Kiểm trên màn hình điện thoại thật trước khi hẹn giờ xuất bản.',
      rows: [
        { s: 'Vào thẳng việc', m: 'Câu đầu tiên nói thẳng vào việc người xem đang lo', l: 'Cắt bỏ toàn bộ phần chào hỏi tên tuổi dài dòng ở 3 giây mở màn.', stdS: 'Dưới 3s', std: '0 câu chào · Vào ý < 3 giây' },
        { s: 'Nhịp đổi cảnh', m: 'Xen cảnh bàn tay làm việc sau mỗi câu nói chính', l: 'Mỗi đoạn mặt nói trực diện không kéo dài quá 6 giây liên tục.', stdS: '3–5s / cảnh', std: 'Đổi cỡ cảnh mỗi 3–5 giây' },
        { s: 'Vùng chữ sạch', m: 'Phụ đề nằm gọn trên một hàng trong vùng an toàn', l: 'Kiểm kỹ không để dòng chữ mô tả kênh ở đáy màn hình đè lên phụ đề.', stdS: 'Chữ ≥ 22pt', std: 'Chữ ≥ 22pt · Cách đáy 220px' },
        { s: 'Ảnh bìa rõ chữ', m: 'Chọn khung mặt sáng kèm tiêu đề bìa ngắn dễ đọc', l: 'Người vào trang cá nhân quét mắt 1 giây biết ngay clip giải đáp việc gì.', stdS: 'Tối đa 6 từ', std: 'Bìa ≤ 6 chữ · Đúng chủ đề' }
      ]
    },
    kinh_doanh: {
      hS: 'Bốn điểm kiểm clip gửi khách',
      hM: 'Sổ biên lai kiểm 4 điểm trước khi gửi clip tư vấn mua hàng',
      hL: 'Bốn chuẩn minh bạch giúp khách xem clip tự tin đặt hàng không đắn đo',
      stamp: 'ĐỦ 4/4 CHUẨN NIỀM TIN',
      footL: 'Gửi kèm clip này ngay dưới bảng báo giá để khách cùng người nhà dễ xem.',
      rows: [
        { s: 'Màu hàng thật', m: 'Quay dưới nắng ban ngày không dùng bộ lọc đổi màu', l: 'Giúp hàng nhận tận tay giống hệt trên hình, giảm tối đa việc đổi trả.', stdS: '0 lọc màu', std: 'Sáng tự nhiên · 0 lọc màu ảo' },
        { s: 'Đúng người dùng', m: 'Nói rõ mẫu này hợp với ai và ai chưa cần mua', l: 'Tư vấn thật lòng theo nhu cầu sử dụng giúp khách tin tưởng lâu dài.', stdS: 'Rõ 2 nhóm', std: 'Chỉ rõ nhóm hợp & chưa hợp' },
        { s: 'Khâu bọc lót', m: 'Có ít nhất 1 cảnh cận tay đóng gói và dán tem ngày', l: 'Khách ở xa yên tâm hàng gửi đi được bọc chống va đập cẩn thận.', stdS: 'Tem + Xốp', std: 'Rõ tem kiểm · Bọc lót 4 góc' },
        { s: 'Đầu mối gọn', m: 'Ghi rõ quy định bảo hành và một số Zalo duy nhất', l: 'Khách cần hỏi thêm kích cỡ chỉ bấm một lần là gặp thẳng người phụ trách.', stdS: '1 Zalo rõ', std: 'Rõ hạn đổi trả · 1 Zalo chính' }
      ]
    },
    ai: {
      hS: 'Bốn cổng duyệt bản nháp từ AI',
      hM: 'Phiếu kiểm 4 bước lọc sạch văn mẫu trước khi đưa lên hình',
      hL: 'Bốn bước kiểm duyệt của con người để dùng AI nhanh mà không mất chất riêng',
      stamp: 'ĐÃ DUYỆT CHẤT NGƯỜI THẬT',
      footL: 'AI giúp làm nhanh phần thô · Uy tín kênh nằm ở khâu người thật duyệt cuối.',
      rows: [
        { s: 'Ý gốc có thật', m: 'Đầu vào là ca làm việc thật của chính cơ sở mình', l: 'Nạp từ ghi âm giọng nói hoặc ghi chú thực tế, không nhờ máy bịa ví dụ.', stdS: '100% ca thật', std: 'Có ngày tháng & số liệu thật' },
        { s: 'Xóa từ sáo rỗng', m: 'Gạch bỏ mọi tính từ khoa trương do máy tự thêm', l: 'Đổi hết các cụm chữ sách vở sang cách nói đời thường tại bàn làm việc.', stdS: 'Câu ≤ 25 từ', std: '0 từ đao to · Câu nói ≤ 25 từ' },
        { s: 'Đọc thành tiếng', m: 'Đọc nhẩm to một lượt kiểm tra độ thuận miệng', l: 'Chỗ nào đọc bị hụt hơi hoặc nghe ngượng tai thì tách đôi thành hai câu ngắn.', stdS: 'Đọc 1 hơi', std: 'Trôi chảy · Không vấp chữ' },
        { s: 'Cảnh quay thật', m: 'Ghép 100% hình ảnh chụp và quay tại chỗ làm thật', l: 'Không chèn hình minh họa giả tạo cảm giác thiếu tin cậy với khách mua.', stdS: 'Ảnh thật', std: '100% cảnh tay làm & quầy thật' }
      ]
    }
  };

  function renderS35(opts) {
    ensureD8Styles();
    var o = normOpts(opts);
    var d = DATA_S35[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var crumbTxt = o.density === 'S' ? 'D8 › S35' : 'D8 · Thực hành & Đóng gói › S35 · Sổ biên lai checklist';

    var rowsHtml = d.rows.map(function (r, idx) {
      var num = '0' + (idx + 1);
      var title = o.density === 'S' ? r.s : r.m;
      var desc = o.density === 'L' ? r.l : '';
      var std = o.density === 'S' ? r.stdS : r.std;
      return '<div class="d8-rcp-row">' +
        '<div class="d8-rcp-num">' + num + '</div>' +
        '<div class="d8-rcp-chk">✓</div>' +
        '<div><h3 class="d8-rcp-title">' + esc(title) + '</h3>' +
        (desc ? '<p class="d8-rcp-desc">' + esc(desc) + '</p>' : '') + '</div>' +
        '<div class="d8-rcp-std">' + esc(std) + '</div>' +
        '</div>';
    }).join('');

    return '<div class="s-canvas d8-canvas" data-frame="S35" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d8-topbar"><div class="d8-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (o.density === 'S' ? '' : '<div class="d8-pill-meta">K11 · 4 chuẩn đo được</div>') + '</div>' +
      '<div class="d8-head-row"><h1 class="d8-h1">' + esc(h) + '</h1>' +
      (o.density === 'S' ? '' : '<div class="d8-stamp-good">' + kit('bdg_check') + '<span>' + esc(d.stamp) + '</span></div>') +
      '</div></div>' +
      '<div class="d8-body"><div class="d8-receipt"><div class="d8-rcp-rows">' + rowsHtml + '</div>' +
      (o.density === 'L' ? '<div class="d8-rcp-foot"><span>' + esc(d.footL) + '</span><span>BIÊN LAI KIỂM ĐỊNH #04</span></div>' : '') +
      '</div></div></div>';
  }

  var DATA_S36 = {
    quay_dung: {
      hS: 'Sườn kịch bản 7 câu',
      hM: 'Kịch bản 7 câu quay một mình tại bàn',
      hL: 'Kịch bản mẫu 7 câu (40 giây) đọc theo và bấm máy ngay tại bàn',
      rows: [
        ['Câu 1 · 00–05s', 'TOÀN', 'TOÀN · Đặt ly nước xuống', 'Mở', 'Mở máy lên lại xóa đi vì thấy mình nói thiếu tự nhiên.', 'Nhiều anh chị bật máy quay lên ba lần lại tắt đi vì thấy mặt mình cứ thiếu tự nhiên.'],
        ['Câu 2 · 05–11s', 'TRUNG', 'TRUNG · Nhìn thẳng ống kính', 'Vướng', 'Lý do là phải vừa nhìn kính vừa cố nhớ văn dài.', 'Không phải do mình kém ăn nói đâu, mà vì vừa nhìn ống kính vừa cố nhớ thuộc lòng cả trang giấy.'],
        ['Câu 3 · 11–17s', 'CẬN', 'CẬN · Gạch 3 dòng ra sổ', 'Đổi', 'Tách bài nói thành 7 câu rời, mỗi câu một ý.', 'Cách gỡ rất nhẹ: bạn chỉ cần viết 7 gạch đầu dòng thật to ra quyển sổ đặt ngay dưới máy.'],
        ['Câu 4 · 17–23s', 'TRUNG', 'TRUNG · Ngẩng lên nói 1 câu', 'Làm', 'Cúi nhìn một dòng rồi ngẩng lên nói đúng 5 giây.', 'Trước mỗi câu cứ thong thả cúi nhìn giấy hai giây, rồi ngẩng lên nói trọn vẹn một hơi ngắn.'],
        ['Câu 5 · 23–29s', 'CẬN', 'CẬN · Tay bấm máy cắt đoạn', 'Ghép', 'Chỗ nghỉ nhìn giấy sẽ đè cảnh bàn tay làm việc lên.', 'Đoạn cúi xuống nhìn giấy lát nữa mình chèn cảnh bàn tay ghi chép đè lên là liền mạch ngay.'],
        ['Câu 6 · 29–35s', 'TOÀN', 'TOÀN · Góc nghiêng sáng mặt', 'Đạt', 'Chỉ 15 phút là xong một clip rõ ràng, sáng sủa.', 'Làm kiểu này một mình tại bàn chỉ mất mười lăm phút là xong trọn một clip rõ ràng.'],
        ['Câu 7 · 35–40s', 'TRUNG', 'TRUNG · Mỉm cười cầm sổ', 'Mời', 'Tối nay bạn thử viết 7 câu cho việc ngày mai nhé.', 'Tối nay bạn thử viết đúng 7 câu về việc đang làm rồi bấm quay thử một lần xem sao nhé.']
      ]
    },
    xay_kenh: {
      hS: 'Khung 7 câu giữ chân kênh',
      hM: 'Kịch bản 7 câu chia sẻ nghề thu hút khách thật',
      hL: 'Bản mẫu 7 câu biến một ca làm việc hằng ngày thành clip có khách hỏi',
      rows: [
        ['Câu 1 · 00–05s', 'CẬN', 'CẬN · Cầm sản phẩm lỗi', 'Mở', 'Khách mang món đồ này qua hỏi có cứu được không.', 'Sáng nay có vị khách cầm món đồ này qua hỏi mình liệu còn sửa lại cho lành được không.'],
        ['Câu 2 · 05–11s', 'TOÀN', 'TOÀN · Đặt lên bàn sáng', 'Vướng', 'Nhìn ngoài tưởng hỏng nặng nhưng chỉ lệch một khớp nhỏ.', 'Nhìn bên ngoài thì ai cũng tưởng phải thay mới tốn kém, nhưng mở ra chỉ lệch đúng một chi tiết nhỏ.'],
        ['Câu 3 · 11–17s', 'TRUNG', 'TRUNG · Chỉ tay vào điểm vướng', 'Hiểu', 'Người dùng ở nhà thường không để ý dấu hiệu báo trước.', 'Người dùng hằng ngày ở nhà rất khó nhận ra nếu không để ý tiếng kêu lạ từ tuần trước.'],
        ['Câu 4 · 17–23s', 'CẬN', 'CẬN · Thao tác chỉnh bằng tay', 'Làm', 'Mình vệ sinh sạch và cân lại đúng vị trí ban đầu.', 'Mình chỉ cần tháo nhẹ phần nắp, lau sạch bụi bám rồi cân lại đúng khớp chuẩn ban đầu.'],
        ['Câu 5 · 23–29s', 'CẬN', 'CẬN · Soi sát chỗ vừa sửa', 'Kiểm', 'Kiểm tra lại ba lần thấy chạy êm như lúc mới mua.', 'Bấm chạy thử ba lượt liên tiếp dưới nắng sáng là thấy máy êm trở lại ngay tại bàn.'],
        ['Câu 6 · 29–35s', 'TRUNG', 'TRUNG · Đưa trả khách xem', 'Đạt', 'Đỡ được cả khoản tiền lớn chỉ nhờ kiểm sớm 5 phút.', 'Chỉ tốn mười phút kiểm tra đúng chỗ là khách tiết kiệm được cả khoản tiền thay mới không đáng.'],
        ['Câu 7 · 35–40s', 'TRUNG', 'TRUNG · Nhìn máy dặn nhẹ', 'Mời', 'Nhà bạn gặp dấu hiệu tương tự cứ chụp gửi mình xem.', 'Nếu đồ ở nhà bạn cũng có tiếng kêu giống vậy thì chụp góc đó gửi qua Zalo mình xem giúp cho.']
      ]
    },
    kinh_doanh: {
      hS: 'Khung 7 câu tư vấn hàng',
      hM: 'Kịch bản 7 câu giải đáp khi khách phân vân giá',
      hL: 'Bảy câu giải thích minh bạch giúp khách hiểu giá trị hàng làm kỹ',
      rows: [
        ['Câu 1 · 00–05s', 'TRUNG', 'TRUNG · Đặt 2 mẫu lên bàn', 'Mở', 'Nhiều khách hỏi hai mẫu nhìn giống sao chênh nhau giá.', 'Hôm qua có hai anh chị nhắn hỏi sao mẫu bên phải nhìn giống mà giá lại nhỉnh hơn một chút.'],
        ['Câu 2 · 05–11s', 'CẬN', 'CẬN · Xoay mặt trong hai mẫu', 'Soi', 'Nhìn ảnh chụp xa thì giống nhưng lật mặt trong khác hẳn.', 'Nếu chỉ nhìn ảnh chụp từ xa thì khó phân biệt, nhưng lật phần lõi bên trong ra sẽ thấy khác ngay.'],
        ['Câu 3 · 11–17s', 'CẬN', 'CẬN · Ấn thử độ đàn hồi', 'Thử', 'Bản phổ thông mỏng nhẹ hợp dùng tạm vài tháng ngắn.', 'Bản phổ thông làm lớp lót mỏng, hợp với người chỉ cần dùng tạm trong vài tháng ngắn hạn.'],
        ['Câu 4 · 17–23s', 'CẬN', 'CẬN · Soi sát đường khâu đôi', 'Kỹ', 'Bản làm kỹ gia cố hai lớp chịu lực dùng bền nhiều năm.', 'Còn bản bên mình may đúp hai đường chỉ và lót dày gấp đôi để dùng liên tục ba bốn năm không xẹp.'],
        ['Câu 5 · 23–29s', 'TOÀN', 'TOÀN · Cầm mẫu đặt cạnh người', 'Chọn', 'Dùng ít chọn bản thường, dùng hằng ngày nên lấy bản dày.', 'Nếu ít dùng bạn cứ lấy bản thường cho tiết kiệm, còn dùng mỗi ngày thì bản dày tính ra rẻ hơn nhiều.'],
        ['Câu 6 · 29–35s', 'CẬN', 'CẬN · Đặt phiếu bảo hành 12T', 'Cam kết', 'Mỗi hộp gửi đi đều kèm phiếu bảo hành rõ ngày tháng.', 'Mỗi đơn gửi đi tỉnh mình đều ghi sẵn phiếu bảo hành mười hai tháng và cho mở hộp kiểm trước.'],
        ['Câu 7 · 35–40s', 'TRUNG', 'TRUNG · Chỉ dòng kích cỡ', 'Mời', 'Bạn nhắn chiều cao cân nặng mình chọn đúng cỡ vừa in.', 'Bạn cứ nhắn nhu cầu sử dụng thực tế qua Zalo, mình báo đúng mẫu vừa vặn nhất không lo mua dư.']
      ]
    },
    ai: {
      hS: 'Khung 7 câu rút từ AI',
      hM: 'Kịch bản 7 câu lọc từ ghi âm 2 phút bằng AI',
      hL: 'Mẫu 7 câu sạch gọn sau khi dùng AI rút từ bản thu giọng nói tự nhiên',
      rows: [
        ['Câu 1 · 00–05s', 'TRUNG', 'TRUNG · Cầm điện thoại bật mic', 'Mở', 'Đừng mở trang giấy trắng ngồi gõ kịch bản lúc đang mệt.', 'Lúc đi làm về mệt, bạn đừng mở trang giấy trắng ra ngồi gõ từng chữ kịch bản làm gì cho lâu.'],
        ['Câu 2 · 05–11s', 'CẬN', 'CẬN · Bấm nút thu âm đỏ', 'Thu', 'Hãy bấm ghi âm kể lại đúng ca làm việc vừa xong.', 'Cứ mở phần ghi âm trên điện thoại, kể lại đúng câu chuyện vừa trả lời khách trong hai phút.'],
        ['Câu 3 · 11–17s', 'CẬN', 'CẬN · Dán chữ vào khung AI', 'Lọc', 'Nhờ AI gom ý lặp lại thành đúng 7 câu nói ngắn.', 'Sau đó đưa đoạn ghi âm đó cho AI rút gọn lại thành 7 câu ngắn, giữ nguyên từ ngữ hay nói của bạn.'],
        ['Câu 4 · 17–23s', 'CẬN', 'CẬN · Gạch 2 từ sách vở', 'Sửa', 'Dành 1 phút gạch bỏ những từ lạ miệng không giống mình.', 'Bạn chỉ mất đúng một phút đọc lướt để đổi vài chữ nghe hơi sách vở sang lời ăn tiếng nói hằng ngày.'],
        ['Câu 5 · 23–29s', 'TOÀN', 'TOÀN · Ngồi trước cửa sổ sáng', 'Quay', 'Đặt điện thoại lên giá đỡ và đọc thong thả từng câu.', 'Giờ thì đặt máy cạnh cửa sổ, đọc từng câu năm giây một cách nhẹ nhõm không lo quên bài.'],
        ['Câu 6 · 29–35s', 'CẬN', 'CẬN · Bấm lọc khoảng nghỉ', 'Dựng', 'Công cụ tự cắt khoảng trống và gắn phụ đề một dòng.', 'Đưa tệp vừa quay vào phần mềm tự cắt khoảng nghỉ thừa là có ngay bản dựng gọn trong năm phút.'],
        ['Câu 7 · 35–40s', 'TRUNG', 'TRUNG · Giơ màn hình kết quả', 'Mời', 'Thử thu âm ngay một câu chuyện nghề hôm nay của bạn nhé.', 'Tối nay bạn thử bấm ghi âm hai phút chuyện nghề hôm nay rồi rút thành 7 câu xem nhanh cỡ nào nhé.']
      ]
    }
  };

  function renderS36(opts) {
    ensureD8Styles();
    var o = normOpts(opts);
    var d = DATA_S36[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var crumbTxt = o.density === 'S' ? 'D8 › S36' : 'D8 · Thực hành & Đóng gói › S36 · Kịch bản 7 câu';

    var rowsHtml = d.rows.map(function (r, idx) {
      var col1 = o.density === 'S' ? ('C' + (idx + 1)) : r[0];
      var col2 = o.density === 'S' ? r[1] : r[2];
      var col3 = o.density === 'S' ? r[3] : (o.density === 'M' ? r[4] : r[5]);
      return '<div class="d8-sc-row">' +
        '<div class="d8-sc-time">' + esc(col1) + '</div>' +
        '<div class="d8-sc-chip">' + esc(col2) + '</div>' +
        '<p class="d8-sc-line">' + esc(col3) + '</p>' +
        '</div>';
    }).join('');

    return '<div class="s-canvas d8-canvas" data-frame="S36" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d8-topbar"><div class="d8-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (o.density === 'S' ? '' : '<div class="d8-pill-meta">7 câu · 40 giây · Đọc tự nhiên</div>') + '</div>' +
      '<div class="d8-head-row" style="margin-bottom:14px;"><h1 class="d8-h1" style="font-size:40px;">' + esc(h) + '</h1></div></div>' +
      '<div class="d8-body"><div class="d8-script-tbl">' +
      '<div class="d8-sc-thead"><span>' + (o.density === 'S' ? 'Câu' : '[Câu / Giây]') + '</span>' +
      '<span>' + (o.density === 'S' ? 'Cảnh' : '[Cỡ cảnh / Hành động]') + '</span>' +
      '<span>' + (o.density === 'S' ? 'Nhịp' : '[Lời thoại tự nhiên]') + '</span></div>' +
      '<div class="d8-sc-tbody">' + rowsHtml + '</div>' +
      '</div></div></div>';
  }

  var DATA_S37 = {
    quay_dung: {
      hS: 'Ba việc làm ngay trong 24 giờ',
      hM: 'Đúc kết mang về: 3 việc làm trong 24 giờ và bài thực hành',
      hL: 'Đóng gói buổi học thành 3 việc làm ngay trong 24 giờ tới tại bàn của bạn',
      tasks: [
        { b: 'Việc 1', w: 'Tối nay · 10 phút', s: 'Chọn góc bàn cạnh cửa sổ', m: 'Đặt sẵn chân máy lệch 45 độ so với cửa sổ sáng.', l: 'Tìm một góc bàn yên tĩnh gần cửa sổ, đánh dấu vị trí đặt chân máy để mai chỉ việc ngồi vào bấm quay.' },
        { b: 'Việc 2', w: 'Sáng mai · 15 phút', s: 'Quay đủ 4 cỡ cảnh 3 giây', m: 'Bấm 4 đoạn ngắn Toàn – Trung – Cận – Chi tiết.', l: 'Quay thử 4 đoạn ngắn 3 giây về công việc buổi sáng có khóa nét AE/AF và lau sạch mắt kính máy.' },
        { b: 'Việc 3', w: 'Trước 18h mai · 10 phút', s: 'Nối thẳng không hiệu ứng', m: 'Ghép 4 đoạn kèm 3 câu nói thật rồi xuất 1080p.', l: 'Đưa 4 đoạn vào phần mềm cắt bỏ đầu đuôi thừa, giữ nguyên ánh sáng thật và nghe kiểm lại âm lượng.' }
      ],
      hwS: 'Nộp 1 clip 30s đủ 3 cỡ cảnh',
      hwM: 'Quay 1 clip 30–40 giây tại bàn làm việc có đủ Toàn – Trung – Cận',
      hwDescM: 'Giữ nguyên giọng nói thật, không chèn nhạc lấn tiếng, nộp trước 21h tối mai.',
      hwDescL: 'Yêu cầu đạt: Mặt sáng rõ nhờ ánh sáng chéo, âm thanh nghe rõ từng chữ, có ít nhất 2 cảnh cận bàn tay chèn đè lên lời nói.',
      hwMeta: 'Hạn nộp bài: Trước 21:00 tối mai · Định dạng MP4 dọc 9:16',
      spkRole: 'Hướng dẫn Quay dựng & AI ứng dụng',
      spkNoteM: 'Gửi thẳng tệp video kèm 1 chỗ đang vướng, không cần chào hỏi câu nệ.',
      spkNoteL: 'Khi nộp bài bạn cứ gửi thẳng clip thô kèm câu hỏi cụ thể vào nhóm lớp hoặc Zalo cá nhân để sửa trực tiếp từng khung.',
      spkChan: 'Zalo nhận bài & Góp ý trực tiếp · Nguyễn Việt'
    },
    xay_kenh: {
      hS: 'Ba việc mở kênh trong 24 giờ',
      hM: 'Ba việc làm ngay trong 24 giờ để đăng bài đầu tiên đều nhịp',
      hL: 'Bắt tay làm 3 việc nhỏ trong 24 giờ tới để vượt qua ngưỡng ngại đăng bài',
      tasks: [
        { b: 'Việc 1', w: 'Tối nay · 10 phút', s: 'Ghi lại 5 câu khách hay hỏi', m: 'Mở tin nhắn Zalo chép ra 5 câu khách hỏi thật tuần qua.', l: 'Không ngồi tự nghĩ đề tài xa xôi: mở lại lịch sử trò chuyện với khách và chép nguyên văn 5 câu hỏi thật.' },
        { b: 'Việc 2', w: 'Sáng mai · 15 phút', s: 'Viết 1 bản nháp 7 câu', m: 'Chọn 1 câu dễ nhất tách thành 7 dòng chữ to ra sổ.', l: 'Chọn câu hỏi bạn trả lời quen miệng nhất, viết ra 7 dòng ngắn dưới 20 chữ mỗi dòng để đọc không vấp.' },
        { b: 'Việc 3', w: 'Chiều mai · 15 phút', s: 'Quay và đăng clip đầu tiên', m: 'Quay 40 giây, gắn phụ đề 1 dòng rồi đăng đúng giờ.', l: 'Kiểm vùng chữ cách đáy màn hình 220px, đặt tiêu đề bìa 5 chữ rõ nghĩa và bấm đăng không chần chừ.' }
      ],
      hwS: 'Nộp 1 clip giải đáp khách thật',
      hwM: 'Hoàn thành 1 clip 40 giây trả lời 1 câu hỏi thật của khách hàng',
      hwDescM: 'Vào thẳng câu hỏi ở 3 giây đầu, có bảng tóm tắt cuối clip để người xem lưu lại.',
      hwDescL: 'Yêu cầu đạt: Không có câu chào dạo đầu, đổi cảnh mỗi 4 giây, phụ đề nằm gọn trong vùng an toàn dễ đọc trên điện thoại.',
      hwMeta: 'Hạn nộp bài: Trước 21:00 tối mai · Gửi link hoặc tệp gốc',
      spkRole: 'Đồng hành Xây kênh nghề thật',
      spkNoteM: 'Nhắn thẳng đường dẫn bài đăng và chỗ còn lăn tăn để xem cùng nhau.',
      spkNoteL: 'Gửi kèm ảnh chụp 5 câu hỏi khách hàng và clip vừa quay để mình góp ý cách gọt câu mở đầu gọn hơn.',
      spkChan: 'Nhóm thực hành lớp học & Zalo · Nguyễn Việt'
    },
    kinh_doanh: {
      hS: 'Ba việc làm clip bán hàng thật',
      hM: 'Ba việc trong 24 giờ biến quy trình làm kỹ thành niềm tin mua hàng',
      hL: 'Triển khai 3 việc ngay ngày mai để khách mới ở xa nhìn thấy uy tín cơ sở',
      tasks: [
        { b: 'Việc 1', w: 'Sáng mai · 10 phút', s: 'Dọn gọn góc quầy đóng hàng', m: 'Xếp ngay ngắn bàn kiểm hàng có đủ tem, phiếu và hộp.', l: 'Sắp lại mặt bàn đóng gói sáng sủa sạch sẽ để bất cứ lúc nào có đơn cũng bấm máy quay lại được ngay.' },
        { b: 'Việc 2', w: 'Giờ trưa · 15 phút', s: 'Quay 1 đơn hàng kiểm kỹ', m: 'Ghi lại 4 cảnh từ soi chi tiết đến bọc chống sốc.', l: 'Chọn một sản phẩm chủ lực, quay cận đường nét làm kỹ và cảnh đặt phiếu bảo hành rõ ngày tháng vào hộp.' },
        { b: 'Việc 3', w: 'Chiều mai · 10 phút', s: 'Lưu thành mẫu gửi Zalo', m: 'Ghim clip 40 giây vào mục trả lời nhanh khi tư vấn.', l: 'Mỗi khi khách mới nhắn hỏi giá, gửi kèm clip thực tế này để khách cùng người nhà xem rõ trước khi quyết định.' }
      ],
      hwS: 'Nộp 1 clip giới thiệu hàng thật',
      hwM: 'Quay 1 clip 45 giây giới thiệu minh bạch 1 sản phẩm chủ lực tại quầy',
      hwDescM: 'Nêu rõ sản phẩm hợp với ai, chưa hợp với ai và quy định đổi trả rõ ràng.',
      hwDescL: 'Yêu cầu đạt: Quay dưới ánh sáng tự nhiên không áp màu ảo, có vật đối chiếu kích thước và rõ thông tin bảo hành.',
      hwMeta: 'Hạn nộp bài: Trước 21:00 tối mai · Áp dụng ngay cho khách tuần này',
      spkRole: 'Thực hành Video cho Chủ cơ sở',
      spkNoteM: 'Gửi clip tư vấn mẫu để cùng rà lại độ rõ nét và mạch giải thích giá.',
      spkNoteL: 'Bạn cứ gửi thẳng đoạn clip định gửi cho khách qua Zalo, mình sẽ chỉ chỗ cần cắt gọn để khách xem một mạch tới cuối.',
      spkChan: 'Kênh trao đổi bài tập Zalo · Nguyễn Việt'
    },
    ai: {
      hS: 'Ba bước ráp AI vào việc ngày mai',
      hM: 'Ba việc trong 24 giờ đưa trợ lý AI vào khâu rút kịch bản và cắt nhặt',
      hL: 'Thiết lập thói quen làm việc cùng AI trong 24 giờ tới mà vẫn giữ trọn giọng riêng',
      tasks: [
        { b: 'Việc 1', w: 'Tối nay · 10 phút', s: 'Thu âm 2 phút chuyện nghề', m: 'Mở điện thoại kể lại 1 việc vừa xử lý xong hôm nay.', l: 'Nói tự nhiên như đang kể cho đồng nghiệp nghe tại bàn, giữ nguyên các con số và chi tiết thực tế vừa làm.' },
        { b: 'Việc 2', w: 'Sáng mai · 10 phút', s: 'Dùng AI rút gọn 7 câu nói', m: 'Tách bản ghi âm thành 7 câu ngắn và xóa sạch từ lạ.', l: 'Đọc thành tiếng bản 7 câu vừa rút, gạch bỏ ngay mọi tính từ khoa trương để câu chữ đúng giọng hằng ngày của bạn.' },
        { b: 'Việc 3', w: 'Chiều mai · 15 phút', s: 'Quay thật và cắt khoảng lặng', m: 'Ngồi đọc 7 câu, chừa đệm cắt 0.20s rồi kiểm phụ đề.', l: 'Ghép thêm 3 cảnh cận bàn tay làm việc thật và rà kỹ lỗi chính tả tên riêng trước khi xuất bản 1080p.' }
      ],
      hwS: 'Nộp bản 7 câu + 1 clip 40 giây',
      hwM: 'Nộp cặp bài: Bản chữ 7 câu đã gọt tay và 1 clip 40 giây hoàn chỉnh',
      hwDescM: 'Giọng nói thật 100%, câu chữ đời thường, phụ đề 1 dòng không sai tên riêng.',
      hwDescL: 'Yêu cầu đạt: Đối chiếu rõ bản ghi âm gốc sang 7 câu ngắn gọn, nhịp cắt chừa hơi thở 0.20s nghe điềm đạm tự nhiên.',
      hwMeta: 'Hạn nộp bài: Trước 21:00 tối mai · Nộp kèm ảnh chụp 7 câu nháp',
      spkRole: 'Đào tạo Quay dựng & Hệ thống AI',
      spkNoteM: 'Gửi cả bản nháp AI lẫn bản bạn đã sửa tay để góp ý sát nhất.',
      spkNoteL: 'Nhắn thẳng phần câu lệnh hoặc khâu cắt tự động bạn còn lúng túng qua Zalo để mình hướng dẫn bấm lại đúng nút.',
      spkChan: 'Zalo hỗ trợ học viên · Diễn giả Nguyễn Việt'
    }
  };

  function renderS37(opts) {
    ensureD8Styles();
    var o = normOpts(opts);
    var d = DATA_S37[o.industry];
    var h = o.density === 'S' ? d.hS : (o.density === 'M' ? d.hM : d.hL);
    var crumbTxt = o.density === 'S' ? 'D8 › S37' : 'D8 · Thực hành & Đóng gói › S37 · Bài tập & Đúc kết';

    var tasksHtml = d.tasks.map(function (t) {
      var desc = o.density === 'S' ? '' : (o.density === 'M' ? t.m : t.l);
      return '<div class="d8-task-card">' +
        '<div><div class="d8-task-top"><span class="d8-task-badge">' + esc(t.b) + '</span>' +
        (o.density === 'S' ? '' : '<span class="d8-task-when">' + esc(t.w) + '</span>') + '</div>' +
        '<h3 class="d8-task-title">' + esc(t.s) + '</h3>' +
        (desc ? '<p class="d8-task-desc">' + esc(desc) + '</p>' : '') +
        '</div></div>';
    }).join('');

    var hwTitle = o.density === 'S' ? d.hwS : d.hwM;
    var hwDesc = o.density === 'S' ? '' : (o.density === 'M' ? d.hwDescM : d.hwDescL);
    var spkNote = o.density === 'S' ? '' : (o.density === 'M' ? d.spkNoteM : d.spkNoteL);

    return '<div class="s-canvas d8-canvas" data-frame="S37" data-density="' + o.density + '" data-industry="' + o.industry + '">' +
      '<div><div class="d8-topbar"><div class="d8-crumb">' + kit('nav_crumb') + '<span>' + esc(crumbTxt) + '</span></div>' +
      (o.density === 'S' ? '' : '<div class="d8-pill-meta">24 giờ tới · Đóng gói hành động</div>') + '</div>' +
      '<div class="d8-head-row" style="margin-bottom:16px;"><h1 class="d8-h1" style="font-size:42px;">' + esc(h) + '</h1></div></div>' +
      '<div class="d8-body"><div class="d8-s37-split">' +
      '<div class="d8-tasks-grid">' + tasksHtml + '</div>' +
      '<div class="d8-bottom-grid">' +
      '<div class="d8-hw-box">' +
      '<div><div class="d8-hw-kicker">' + kit('ico_script') + '<span>ĐỀ BÀI THỰC HÀNH NỘP BÀI</span></div>' +
      '<h3 class="d8-hw-title">' + esc(hwTitle) + '</h3>' +
      (hwDesc ? '<p class="d8-hw-desc">' + esc(hwDesc) + '</p>' : '') + '</div>' +
      (o.density === 'S' ? '' : '<div class="d8-hw-meta">' + esc(d.hwMeta) + '</div>') +
      '</div>' +
      '<div class="d8-speaker-box">' +
      '<div class="d8-spk-head">' + kit('ico_chat') +
      '<div><h4 class="d8-spk-name">Nguyễn Việt</h4>' +
      (o.density === 'S' ? '' : '<p class="d8-spk-role">' + esc(d.spkRole) + '</p>') + '</div></div>' +
      (spkNote ? '<p class="d8-spk-note">' + esc(spkNote) + '</p>' : '') +
      '<div class="d8-spk-chan">' + esc(o.density === 'S' ? 'Zalo · Nguyễn Việt' : d.spkChan) + '</div>' +
      '</div></div></div></div></div>';
  }

  window.registerSlideFrames([
    {
      id: 'S35',
      slug: 'S35_so_bien_lai_checklist',
      category: 'D8',
      name: 'Sổ biên lai kiểm tra trước khi quay và đăng',
      legacy: 'K11',
      use_when: 'Đóng gói 4 bước rà soát thành phiếu biên lai đánh số 01..04 có ô tích ✓ và tiêu chuẩn đo cụ thể trước khi bấm máy hoặc đăng bài.',
      avoid_when: 'Không dùng cho các gạch đầu dòng chung chung không có con số hay trạng thái kiểm tra rõ ràng.',
      routing: { intent: 'Thực hành', so_muc: '4 ô ma trận (4 hàng kiểm tra 01–04)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Thuần chữ' },
      fields: [
        { name: 'heading', label: 'Tiêu đề sổ biên lai', max_words: { S: 6, M: 12, L: 16 } },
        { name: 'rows_4', label: '4 hàng kiểm tra 01..04 + tiêu chuẩn đo', max_words: { S: 16, M: 48, L: 98 } },
        { name: 'stamp_foot', label: 'Con dấu xác nhận & ghi chú chân phiếu', max_words: { S: 3, M: 8, L: 18 } }
      ],
      render: renderS35
    },
    {
      id: 'S36',
      slug: 'S36_kich_ban_mau_7_cau',
      category: 'D8',
      name: 'Khung kịch bản mẫu 7 câu áp dụng ngay',
      legacy: 'Mới bổ sung',
      use_when: 'Trình bày kịch bản nói 7 câu chia sẵn cột [Câu / Giây], chip Mono [Cỡ cảnh / Hành động] và [Lời thoại tự nhiên] dễ đọc trên hội trường.',
      avoid_when: 'Không nhét đoạn văn dài nhiều câu vào một hàng làm chữ nhỏ khó nhìn từ xa.',
      routing: { intent: 'Thực hành', so_muc: '5–9 mục chuỗi/lưới (7 câu kịch bản)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Thuần chữ' },
      fields: [
        { name: 'heading', label: 'Tiêu đề kịch bản mẫu 7 câu', max_words: { S: 5, M: 10, L: 15 } },
        { name: 'script_7', label: '7 hàng kịch bản (Giây + Chip cỡ cảnh + Thoại)', max_words: { S: 18, M: 56, L: 116 } }
      ],
      render: renderS36
    },
    {
      id: 'S37',
      slug: 'S37_bai_tap_tong_ket_cta',
      category: 'D8',
      name: 'Bài tập thực hành và bản đúc kết cuối buổi',
      legacy: 'Mới bổ sung',
      use_when: 'Khép lại buổi học bằng 3 việc làm ngay trong 24h tới ở phần trên, kèm hộp đề bài thực hành nộp bài và thông tin liên hệ diễn giả ở phần dưới.',
      avoid_when: 'Không thay thế bằng trang cảm ơn trống trải khiến học viên ra về không rõ bước làm đầu tiên.',
      routing: { intent: 'Thực hành', so_muc: '3 nhịp/tầng (Việc 1–2–3 + Hộp đề bài nộp)', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)', co_anh_so: 'Thuần chữ' },
      fields: [
        { name: 'heading', label: 'Tiêu đề đúc kết cuối buổi', max_words: { S: 6, M: 12, L: 16 } },
        { name: 'tasks_24h', label: '3 việc làm ngay trong 24h tới (Việc 1–2–3)', max_words: { S: 12, M: 34, L: 68 } },
        { name: 'homework_contact', label: 'Hộp đề bài nộp bài & liên hệ diễn giả', max_words: { S: 6, M: 22, L: 46 } }
      ],
      render: renderS37
    }
  ]);
})();
