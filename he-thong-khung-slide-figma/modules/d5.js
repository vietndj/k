// Danh mục D5: Cấu trúc, Quy trình & Tầng Tâm lý (6 khung S21..S26)
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function kit(id, cls, sw) {
    return typeof window.getKitSvg === 'function' ? window.getKitSvg(id, cls || '', sw) : '';
  }

  var IND_NAMES = {
    quay_dung: 'Quay dựng & Khung hình',
    xay_kenh: 'Xây kênh & Nội dung',
    kinh_doanh: 'Kinh doanh & Bán hàng',
    ai: 'Ứng dụng AI & Hệ thống'
  };

  function normOpts(opts) {
    var o = opts || {};
    var den = (o.density === 'S' || o.density === 'M' || o.density === 'L') ? o.density : 'M';
    var ind = IND_NAMES[o.industry] ? o.industry : 'quay_dung';
    return { density: den, industry: ind, raw: o };
  }

  function pickText(obj, den) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[den] || obj.M || obj.S || '';
  }

  function renderSlideShell(cfg) {
    var den = cfg.density;
    var indLabel = IND_NAMES[cfg.industry] || IND_NAMES.quay_dung;
    var crumbText = cfg.raw.crumb || ('D5 · QUY TRÌNH & TẦNG TÂM LÝ  ›  ' + indLabel.toUpperCase() + '  ›  ' + cfg.id);
    var titleText = cfg.raw.heading || cfg.raw.title || pickText(cfg.title, den);
    var leadText = den === 'S' ? '' : pickText(cfg.lead, den);
    var hSize = den === 'S' ? '50px' : (den === 'L' ? '42px' : '45px');

    return (
      '<div style="width:100%;height:100%;box-sizing:border-box;padding:48px 96px 44px;display:flex;flex-direction:column;justify-content:space-between;gap:18px;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);position:relative;overflow:hidden;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-shrink:0;">' +
          '<div style="display:flex;align-items:center;gap:12px;min-width:0;">' +
            '<span style="display:inline-flex;width:64px;height:20px;color:var(--c-accent);flex-shrink:0;">' + kit('nav_crumb') + '</span>' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:500;color:var(--c-muted);letter-spacing:0.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(crumbText) + '</span>' +
          '</div>' +
          '<span style="font-family:var(--f-mono);font-size:20px;font-weight:500;color:var(--c-muted);padding:4px 14px;border-radius:999px;border:1.5px solid var(--c-border);background:var(--c-surface);flex-shrink:0;">' + esc(cfg.id + ' · ' + cfg.legacy) + '</span>' +
        '</div>' +
        '<div style="flex-shrink:0;">' +
          '<h2 style="margin:0;font-family:var(--f-disp);font-size:' + hSize + ';font-weight:600;line-height:1.15;letter-spacing:-0.015em;color:var(--c-ink);">' + esc(titleText) + '</h2>' +
          (leadText ? '<p style="margin:8px 0 0;font-size:24px;line-height:1.38;color:var(--c-muted);max-width:1520px;">' + esc(leadText) + '</p>' : '') +
        '</div>' +
        '<div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;position:relative;">' + cfg.bodyHtml + '</div>' +
        (cfg.footHtml ? '<div style="flex-shrink:0;">' + cfg.footHtml + '</div>' : '') +
      '</div>'
    );
  }

  // ==================== S21: CHUỖI NGANG 4 BƯỚC ====================
  var S21_DATA = {
    quay_dung: {
      title: { S: '4 bước bấm máy gọn nhẹ tại bàn làm việc', M: '4 bước bấm máy gọn nhẹ tại bàn để ra clip trong 25 phút', L: '4 bước bấm máy tuần tự tại bàn giúp người bận rộn quay xong 1 video rõ nét chỉ trong 25 phút' },
      lead: { M: 'Làm dứt điểm từng khâu theo chiều ngang để tay không rối và không phải quay đi quay lại.', L: 'Tách riêng việc khóa sáng, thu câu nói mộc và lấy cảnh tay làm nghề giúp người mới hết hẳn áp lực học thuộc lòng.' },
      steps: [
        { ico: 'ico_sun', time: '03 PHÚT', out: 'Khung sáng rõ mặt', name: 'Đặt máy cạnh cửa sổ', m: 'Xoay mặt lệch hướng nắng 90°–135°, bấm giữ khóa nét.', l: 'Đặt chân máy ngang tầm mắt, đứng chéo cửa sổ 90°–135° và chạm giữ màn hình 2 giây để khóa sáng.' },
        { ico: 'ico_mic', time: '07 PHÚT', out: 'File tiếng sạch', name: 'Nói từng câu ngắn', m: 'Đọc nhẩm 1 câu rồi nhìn thẳng ống kính nói tự nhiên.', l: 'Gài mic lên cổ áo, nhìn giấy nhẩm 1 ý ngắn rồi ngẩng lên nói tròn câu, nghỉ 2 giây cuối câu.' },
        { ico: 'ico_close', time: '08 PHÚT', out: '6 cảnh tay nghề', name: 'Quay cảnh tay làm', m: 'Đổi tiêu cự 1x–2x lấy Toàn, Trung, Cận giữ tĩnh 5 giây.', l: 'Dời chân đổi góc trên 30°, quay 6 cảnh tay thao tác thật, mỗi cảnh giữ im máy đủ 5 giây.' },
        { ico: 'frm_rec', time: '07 PHÚT', out: 'Clip 60s hoàn chỉnh', name: 'Ghép cảnh đè lên tiếng', m: 'Cắt khoảng nghỉ thừa và đặt cảnh làm nghề lên trên lời nói.', l: 'Mở phần mềm cắt bỏ nhịp thở thừa, giữ mặt 3 giây đầu rồi phủ cảnh tay làm lên 80% thời lượng.' }
      ],
      foot: { S: 'Làm đúng thứ tự: Khóa sáng → Thu tiếng → Quay cảnh đôi tay → Phủ cảnh.', M: 'Đúc kết: Tách riêng lúc nói và lúc quay cảnh đôi tay giúp giảm một nửa thời gian bấm máy mỗi tuần.', L: 'Đúc kết thực tế: Khi thu xong tiếng gốc rồi mới quay 6 cảnh đôi tay chèn lên trên, bạn chỉ mất đúng 25 phút cho 1 video chỉn chu.' }
    },
    xay_kenh: {
      title: { S: '4 bước từ chuyện nghề mỗi ngày thành bài đăng', M: '4 bước biến câu hỏi thật của khách thành video giữ chân người xem', L: '4 bước chuyển một câu hỏi thật tại cửa hàng thành video có người xem hết và nhắn hỏi riêng' },
      lead: { M: 'Đi thẳng từ câu hỏi khách vừa hỏi sáng nay thay vì ngồi nghĩ đề tài viễn vông.', L: 'Mỗi ngày tại cơ sở đều có sẵn chất liệu sống; chỉ cần ghi lại đúng trình tự 4 khâu này để kênh đều bài quanh năm.' },
      steps: [
        { ico: 'ico_chat', time: '02 PHÚT', out: '1 câu hỏi gốc', name: 'Ghi lại câu khách hỏi', m: 'Chép nguyên văn câu khách hay lăn tăn trước khi mua.', l: 'Mở sổ điện thoại ghi nguyên chữ câu khách vừa hỏi về giá, độ bền hoặc nỗi lo làm hỏng.' },
        { ico: 'ico_script', time: '05 PHÚT', out: 'Dàn ý 7 câu', name: 'Viết câu trả lời thật', m: 'Đặt kết luận ngay câu đầu, giải thích bằng ví dụ đời thường.', l: 'Bỏ toàn bộ lời chào dạo đầu, mở bằng câu trả lời thẳng và 2 chi tiết kiểm chứng bằng mắt thường.' },
        { ico: 'ico_cam', time: '10 PHÚT', out: 'Bản quay mộc', name: 'Quay ngay tại chỗ làm', m: 'Đứng ngay quầy hoặc bàn nghề, vừa chỉ tay vừa giải thích.', l: 'Đặt máy trước bàn làm việc có sẵn đồ nghề thật phía sau để người xem tin ngay từ giây đầu.' },
        { ico: 'ico_send', time: '03 PHÚT', out: 'Nhắn Zalo tư vấn', name: 'Đăng kèm lời mời nhẹ', m: 'Ghim bình luận hướng dẫn rõ cách nhắn riêng khi cần hỏi sâu.', l: 'Viết dòng mô tả gọn gàng và ghim 1 bình luận mời khách gửi ảnh hiện trạng qua Zalo để xem giúp.' }
      ],
      foot: { S: 'Câu khách hỏi → Trả lời thẳng → Quay tại chỗ → Đón tin nhắn.', M: 'Đúc kết: Kênh đều đặn 3 bài mỗi tuần nhờ lấy đề tài từ chính việc khách hỏi hằng ngày.', L: 'Đúc kết thực tế: Người xem có tiền không cần kỹ xảo lạ mắt; họ cần nghe câu trả lời thật từ người trực tiếp cầm việc.' }
    },
    kinh_doanh: {
      title: { S: '4 bước đón khách lạ thành khách quen lâu năm', M: '4 bước dẫn khách từ lần đầu xem kênh đến khi quay lại mua lần hai', L: '4 bước chăm sóc mạch lạc từ lúc khách âm thầm xem video đến lúc tin tưởng giới thiệu người quen' },
      lead: { M: 'Bán hàng giá trị cao cần nhịp đi đàng hoàng, không thúc ép vội vã ở lần chạm đầu.', L: 'Khách mua dịch vụ kỹ thuật luôn dò xét sự minh bạch trước khi mở lời; 4 bước dưới đây giữ trọn lòng tin đó.' },
      steps: [
        { ico: 'ico_eye', time: 'KHÂU 01', out: 'Khách nhớ mặt', name: 'Cho thấy việc làm thật', m: 'Đăng cảnh kiểm hàng, sửa lỗi và báo rõ ưu nhược điểm.', l: 'Cho khách thấy tận mắt cách cơ sở kiểm tra từng chi tiết nhỏ và nói thẳng trường hợp nào không nên mua.' },
        { ico: 'ico_chat', time: 'KHÂU 02', out: 'Cuộc trò chuyện', name: 'Khám đúng nhu cầu', m: 'Hỏi kỹ hiện trạng của khách trước khi đưa ra bảng báo giá.', l: 'Khi khách nhắn Zalo, hỏi 3 câu ngắn về nhu cầu thực tế rồi gửi đúng 2 phương án vừa túi tiền nhất.' },
        { ico: 'ico_shield', time: 'KHÂU 03', out: 'Bàn giao chuẩn', name: 'Làm kỹ như đã hứa', m: 'Gửi ảnh tiến độ thực hiện và hướng dẫn sử dụng cặn kẽ.', l: 'Trong lúc làm chủ động chụp 2 tấm ảnh báo tiến độ, khi giao hàng kèm tờ dặn dò cách giữ bền tại nhà.' },
        { ico: 'ico_user', time: 'KHÂU 04', out: 'Khách quay lại', name: 'Hỏi thăm sau 7 ngày', m: 'Nhắn 1 câu hỏi thăm trải nghiệm thật, không gài lời chào bán.', l: 'Đúng 7 ngày sau khi bàn giao, nhắn hỏi xem khách dùng có vướng chỗ nào không để chỉnh lại miễn phí.' }
      ],
      foot: { S: 'Minh bạch việc thật → Tư vấn đúng → Giao chuẩn → Hỏi thăm sau 7 ngày.', M: 'Đúc kết: Đơn hàng đều đặn đến từ khâu giữ lời sau bán chứ không chỉ nằm ở lời quảng cáo đầu.', L: 'Đúc kết thực tế: Chỉ cần làm tử tế khâu bàn giao và hỏi thăm sau 7 ngày, khách cũ tự khắc gửi video kênh bạn cho bạn bè họ.' }
    },
    ai: {
      title: { S: '4 bước dùng AI soạn bài từ 3 phút ghi âm giọng thật', M: '4 bước biến đoạn ghi âm mộc 3 phút thành bài đăng giữ nguyên giọng mình', L: '4 bước kết hợp ghi âm giọng nói tự nhiên với AI để ra kịch bản và bài viết đúng chất người làm nghề' },
      lead: { M: 'Đưa nguyên liệu thật của mình vào trước để AI sắp xếp ý, tuyệt đối không nhờ AI bịa thay.', L: 'AI chỉ sắc bén khi ăn đúng chất liệu thật do bạn kể; chuỗi 4 bước này giữ nguyên giọng đời thường mà nhàn gấp ba lần.' },
      steps: [
        { ico: 'ico_mic', time: '03 PHÚT', out: 'Bản thu mộc', name: 'Kể miệng 1 ca việc thật', m: 'Bấm ghi âm điện thoại kể lại chuyện vừa gặp với khách.', l: 'Mở ghi âm điện thoại kể tự nhiên như đang nói với đồng nghiệp: khách gặp lỗi gì, xử lý ra sao, số liệu cụ thể.' },
        { ico: 'ico_ai', time: '01 PHÚT', out: '3 góc mở bài', name: 'Nhờ AI tách ý chính', m: 'Dán bản gỡ băng vào AI để rút ra 3 câu mở đầu ngắn gọn.', l: 'Chuyển giọng nói thành chữ, yêu cầu AI giữ nguyên từ vựng gốc và xếp lại thành 3 phương án mở đầu dưới 20 từ.' },
        { ico: 'ico_script', time: '04 PHÚT', out: 'Bản nháp 7 câu', name: 'Dựng khung 7 câu gọn', m: 'Chọn 1 câu mở ưng ý nhất để ghép thành sườn nói 60 giây.', l: 'Ghép câu mở đã chọn vào khung 7 câu: nhận định đầu, lý do khách hay vấp, 3 thao tác gỡ và câu kết.' },
        { ico: 'bdg_check', time: '02 PHÚT', out: 'Bài chuẩn giọng', name: 'Đọc to gọt lại chữ thừa', m: 'Tự đọc thành tiếng 1 lượt để gạch bỏ từ sáo rỗng của máy.', l: 'Đọc to toàn bài một lần, chỗ nào vấp miệng hoặc nghe giống văn sách vở thì đổi ngay về lời ăn tiếng nói hằng ngày.' }
      ],
      foot: { S: 'Ghi âm chuyện thật → AI tách ý → Khung 7 câu → Đọc to gọt chữ.', M: 'Đúc kết: Người giữ chất liệu thật và khâu duyệt cuối, AI chỉ làm phần xếp ý tốn thời gian.', L: 'Đúc kết thực tế: Dành 3 phút ghi âm đầu vào và 2 phút đọc to cuối cùng là cách giữ bài viết không bao giờ mang mùi máy móc.' }
    }
  };

  function renderS21(opts) {
    var o = normOpts(opts);
    var d = S21_DATA[o.industry];
    var den = o.density;
    var cards = [];
    d.steps.forEach(function (st, idx) {
      var desc = den === 'S' ? '' : (den === 'L' ? st.l : st.m);
      cards.push(
        '<div style="flex:1;min-width:0;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:' + (den === 'S' ? '34px 26px' : '28px 26px') + ';display:flex;flex-direction:column;justify-content:space-between;gap:16px;position:relative;">' +
          '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px;">' +
              '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);padding:5px 12px;border-radius:10px;background:var(--c-accent-soft);">BƯỚC 0' + (idx + 1) + '</span>' +
              '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);font-variant-numeric:tabular-nums;">' + esc(st.time) + '</span>' +
            '</div>' +
            '<div style="width:48px;height:48px;color:var(--c-ink);margin-bottom:16px;">' + kit(st.ico, '', 3) + '</div>' +
            '<h3 style="margin:0;font-size:' + (den === 'S' ? '30px' : '28px') + ';font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(st.name) + '</h3>' +
            (desc ? '<p style="margin:12px 0 0;font-size:22px;line-height:1.45;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
          '</div>' +
          '<div style="padding-top:14px;border-top:1.5px dashed var(--c-border);display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);">Đầu ra:</span>' +
            '<span style="font-size:20px;font-weight:700;color:var(--c-good);">' + esc(st.out) + '</span>' +
          '</div>' +
        '</div>'
      );
      if (idx < 3) {
        cards.push('<div style="width:54px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:var(--c-accent);">' + kit('arr_right', '', 3) + '</div>');
      }
    });

    var bodyHtml = '<div style="display:flex;align-items:stretch;gap:10px;width:100%;">' + cards.join('') + '</div>';
    var footHtml =
      '<div style="padding:18px 26px;border-radius:16px;background:var(--c-accent-soft);border:1.5px solid var(--c-accent);display:flex;align-items:center;gap:14px;">' +
        '<span style="width:34px;height:34px;color:var(--c-accent);flex-shrink:0;">' + kit('bdg_check', '', 3) + '</span>' +
        '<p style="margin:0;font-size:22px;font-weight:600;line-height:1.35;color:var(--c-ink);">' + esc(pickText(d.foot, den)) + '</p>' +
      '</div>';

    return renderSlideShell({ id: 'S21', legacy: 'K10', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml, footHtml: footHtml });
  }

  // ==================== S22: TRỤC THỜI GIAN / LỘ TRÌNH 4 TUẦN ====================
  var S22_DATA = {
    quay_dung: {
      title: { S: 'Lộ trình 4 tuần quen tay bấm máy tại chỗ làm', M: 'Lộ trình 4 tuần rèn thói quen quay video tự nhiên không cần kịch bản học vẹt', L: 'Lộ trình 4 tuần đi từ quay cảnh đồ nghề không lộ mặt đến tự tin vừa làm vừa nói trước ống kính' },
      lead: { M: 'Mỗi tuần chỉ tập thêm đúng 1 kỹ năng nhỏ để không bị ngợp khi vừa làm nghề vừa quay.', L: 'Chia nhỏ thành 4 chặng tuần tự giúp người ngại ống kính làm quen dần từng nấc mà vẫn có bài đăng ngay từ tuần đầu.' },
      weeks: [
        { wk: 'TUẦN 1', out: '3 clip cảnh tay nghề', name: 'Quay cảnh đôi tay & lồng tiếng sau', m: 'Chưa cần lộ mặt, chỉ quay 6 cảnh đôi tay thao tác rồi đọc lời giải thích đè lên.', l: 'Tập khóa nét cố định, lấy đủ Toàn – Trung – Cận lúc tay thao tác rồi thu âm giọng kể mộc ghép vào.' },
        { wk: 'TUẦN 2', out: '3 clip có 3s mở đầu', name: 'Xuất hiện mặt 3 giây câu đầu', m: 'Đứng cạnh cửa sổ nói đúng 1 câu mở đầu rồi chuyển sang cảnh làm việc.', l: 'Đặt máy góc chéo ánh sáng tự nhiên, nói trọn câu kết luận mở bài 3 giây rồi nhường khung hình cho sản phẩm.' },
        { wk: 'TUẦN 3', out: '3 clip vừa làm vừa nói', name: 'Vừa cầm đồ nghề vừa giải thích', m: 'Tay có việc để cầm nắm giúp cơ thể hết cứng và giọng nói tự nhiên.', l: 'Cầm sản phẩm thật trên tay, chỉ thẳng vào chi tiết khách hay hỏi để nói mạch lạc không cần nhìn giấy.' },
        { wk: 'TUẦN 4', out: 'Nhịp 25 phút / clip', name: 'Đóng khung 3 buổi bấm máy cố định', m: 'Gom quay 3 bài trong 1 buổi sáng đầu tuần để giữ nhịp đăng đều.', l: 'Chốt 1 góc đặt chân máy cố định tại cơ sở, mỗi sáng thứ Hai dành 75 phút quay gọn cả tuần.' }
      ]
    },
    xay_kenh: {
      title: { S: 'Lộ trình 4 tuần dựng kênh nghề từ con số 0', M: 'Lộ trình 4 tuần xây dựng uy tín người làm nghề thật trên kênh mới lập', L: 'Lộ trình 4 tuần đưa kênh mới lập từ chỗ chưa ai biết đến khi có những tin nhắn hỏi mua đầu tiên' },
      lead: { M: 'Không đốt giai đoạn chạy theo lượt xem rỗng; đi chắc từng tuần từ hồ sơ kênh đến chiều sâu tâm lý.', L: 'Bốn tuần đầu tiên quyết định tệp người xem mà thuật toán phân phối cho kênh; cần đi đúng thứ tự dưới đây.' },
      weeks: [
        { wk: 'TUẦN 1', out: 'Hồ sơ rõ nghề + 3 bài', name: 'Làm rõ mặt tiền kênh & 3 bài nền', m: 'Ghi rõ làm nghề gì, cho ai và ghim 3 video trả lời câu hỏi cơ bản nhất.', l: 'Ảnh đại diện rõ mặt thật, tiểu sử 2 dòng nêu thẳng dịch vụ và 3 bài giải đáp thắc mắc phổ biến của khách.' },
        { wk: 'TUẦN 2', out: '6 bài sửa hiểu nhầm', name: 'Gỡ những điều khách hay nghĩ nhầm', m: 'Chỉ ra các sai lầm khi tự chọn mua hoặc bảo quản sai cách tại nhà.', l: 'Phân tích nhẹ nhàng bằng vật thật trên bàn để người xem nhận ra bạn hiểu nghề sâu và không hù dọa khách.' },
        { wk: 'TUẦN 3', out: 'Lượt lưu & gửi Zalo', name: 'Kể ca việc thực tế tại cơ sở', m: 'Chia sẻ tình huống khách thật vừa xử lý xong kèm con số trước và sau.', l: 'Giữ kín thông tin riêng tư của khách, kể rõ đề bài khó ban đầu và 2 thao tác giúp tháo gỡ trọn vẹn.' },
        { wk: 'TUẦN 4', out: 'Tin nhắn hỏi lịch', name: 'Mở lời mời tư vấn nhẹ nhàng', m: 'Xen kẽ 1 bài hướng dẫn cách gửi hiện trạng qua Zalo để được khám trước.', l: 'Sau 9 bài cho đi kiến thức thật, đăng 1 bài chỉ rõ quy trình nhận việc để người xem thầm yên tâm nhắn tin.' }
      ]
    },
    kinh_doanh: {
      title: { S: 'Lộ trình 4 tuần chuẩn hóa đón khách từ kênh về Zalo', M: 'Lộ trình 4 tuần sắp xếp lại khâu đón khách để không rơi rớt người hỏi mua', L: 'Lộ trình 4 tuần nối liền mạch từ người xem video sang cuộc trò chuyện tư vấn đàng hoàng trên Zalo' },
      lead: { M: 'Có người xem mà khâu trả lời chậm hoặc báo giá cộc lốc thì vẫn phí công quay bài.', L: 'Mỗi tuần sửa gọn một mắt xích tiếp đón giúp cửa hàng tăng rõ số khách hẹn lịch mà không tốn thêm tiền quảng cáo.' },
      weeks: [
        { wk: 'TUẦN 1', out: 'Bộ ảnh việc thật', name: 'Gom 20 ảnh kết quả làm nghề thật', m: 'Xếp sẵn thư mục ảnh chụp cận cảnh sản phẩm và phản hồi thật theo từng nhóm.', l: 'Phân loại ảnh trước – sau ngay trên điện thoại để khi khách hỏi ca nào là gửi đúng ví dụ ca đó trong 10 giây.' },
        { wk: 'TUẦN 2', out: '3 câu hỏi khám bài', name: 'Soạn khung 3 câu hỏi nắm nhu cầu', m: 'Thống nhất cách hỏi thăm lịch sự trước khi gửi bảng giá chi tiết.', l: 'Thay vì quăng ngay bảng giá dài, nhân viên hỏi 3 câu ngắn về hiện trạng và ngân sách dự kiến của khách.' },
        { wk: 'TUẦN 3', out: 'Báo giá 2 lựa chọn', name: 'Đóng gói báo giá 2 mức rõ ràng', m: 'Trình bày 1 trang gọn gồm mức tiêu chuẩn và mức làm kỹ kèm điều kiện bảo hành.', l: 'Ghi minh bạch hạng mục nào đã bao gồm, hạng mục nào không phát sinh thêm để khách hết tâm lý dè chừng.' },
        { wk: 'TUẦN 4', out: 'Sổ hẹn chăm khách cũ', name: 'Thiết lập lịch nhắn hỏi sau 7 ngày', m: 'Ghi lịch nhắc tự động hỏi thăm mọi khách đã nhận bàn giao trong tuần.', l: 'Duy trì đều đặn thói quen hỏi thăm sau 1 tuần và 1 tháng giúp tỷ lệ khách cũ giới thiệu người quen tăng bền.' }
      ]
    },
    ai: {
      title: { S: 'Lộ trình 4 tuần dựng trợ lý AI phụ việc viết bài', M: 'Lộ trình 4 tuần huấn luyện AI viết đúng giọng thật của chủ cơ sở', L: 'Lộ trình 4 tuần nạp kho chất liệu nghề thật vào AI để tiết kiệm 5 giờ soạn nội dung mỗi tuần' },
      lead: { M: 'Đừng bắt AI viết ngay từ ngày đầu khi chưa nạp cho máy các ví dụ thật của chính bạn.', L: 'Bốn tuần chuẩn bị từ gốc giúp AI hiểu đúng từ vựng ngành nghề, tránh hẳn kiểu hành văn dịch máy xa lạ.' },
      weeks: [
        { wk: 'TUẦN 1', out: 'Kho 15 câu chuyện gốc', name: 'Thu gom 15 mẩu chuyện nghề thật', m: 'Ghi âm và gỡ băng 15 ca tư vấn khách thực tế đã làm trong tháng qua.', l: 'Lưu lại nguyên văn cách bạn giải thích cho khách ngoài đời làm mẫu chuẩn cho AI học theo.' },
        { wk: 'TUẦN 2', out: 'Bảng từ nên & tránh', name: 'Khóa danh sách từ cấm sáo rỗng', m: 'Liệt kê rõ những từ đao to búa lớn cấm dùng và cách gọi mộc mạc thay thế.', l: 'Đóng gói 1 trang quy ước xưng hô, độ dài câu dưới 35 chữ và yêu cầu luôn đặt kết luận ngay câu đầu tiên.' },
        { wk: 'TUẦN 3', out: '3 khung câu lệnh mẫu', name: 'Chạy thử 3 khung soạn bài cố định', m: 'Tạo sẵn lệnh chuyển ghi âm 3 phút thành kịch bản ngắn và bài viết dài.', l: 'Kiểm tra chéo đầu ra trên 5 đề tài khác nhau, tinh chỉnh lệnh cho tới khi chỉ cần sửa tay dưới 10% số chữ.' },
        { wk: 'TUẦN 4', out: 'Nhịp 60 phút / tuần', name: 'Bàn giao quy trình nháp cho nhân sự', m: 'Nhân sự phụ trách khâu gỡ băng chạy nháp, chủ cơ sở chỉ duyệt và bấm quay.', l: 'Chủ cơ sở giữ nguyên khâu kể chuyện thật 15 phút đầu tuần và 15 phút đọc duyệt cuối trước khi lên hình.' }
      ]
    }
  };

  function renderS22(opts) {
    var o = normOpts(opts);
    var d = S22_DATA[o.industry];
    var den = o.density;

    var cols = d.weeks.map(function (w, idx) {
      var isTop = idx % 2 === 0;
      var desc = den === 'S' ? '' : (den === 'L' ? w.l : w.m);
      var cardHtml =
        '<div style="width:100%;background:var(--c-surface);border:1.5px solid ' + (idx === 3 ? 'var(--c-accent)' : 'var(--c-border)') + ';border-radius:18px;padding:' + (den === 'S' ? '22px 22px' : '20px 22px') + ';box-sizing:border-box;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">MỐC 0' + (idx + 1) + '</span>' +
            '<span style="font-size:20px;font-weight:600;color:var(--c-good);">✓ ' + esc(w.out) + '</span>' +
          '</div>' +
          '<h3 style="margin:0;font-size:26px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(w.name) + '</h3>' +
          (desc ? '<p style="margin:8px 0 0;font-size:21px;line-height:1.4;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
        '</div>';

      var stem = '<div style="width:3px;height:28px;background:var(--c-accent);margin:0 auto;flex-shrink:0;"></div>';
      var oppBadge =
        '<div style="padding:8px 16px;border-radius:999px;border:1.5px dashed var(--c-border);font-family:var(--f-mono);font-size:20px;color:var(--c-muted);text-align:center;">' +
          esc(w.out) +
        '</div>';

      var topSlot = isTop
        ? '<div style="height:292px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;">' + cardHtml + stem + '</div>'
        : '<div style="height:292px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:16px;">' + (den === 'S' ? '' : oppBadge) + '</div>';

      var botSlot = !isTop
        ? '<div style="height:292px;display:flex;flex-direction:column;justify-content:flex-start;align-items:center;">' + stem + cardHtml + '</div>'
        : '<div style="height:292px;display:flex;flex-direction:column;justify-content:flex-start;align-items:center;padding-top:16px;">' + (den === 'S' ? '' : oppBadge) + '</div>';

      var nodePill =
        '<div style="height:64px;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;">' +
          '<div style="padding:10px 26px;border-radius:999px;background:' + (idx === 3 ? 'var(--c-accent)' : 'var(--c-bg)') + ';color:' + (idx === 3 ? '#FFFFFF' : 'var(--c-ink)') + ';border:3px solid var(--c-accent);font-family:var(--f-mono);font-size:21px;font-weight:700;letter-spacing:0.03em;box-shadow:0 4px 14px rgba(0,0,0,0.06);">' +
            esc(w.wk) +
          '</div>' +
        '</div>';

      return '<div style="flex:1;min-width:0;display:flex;flex-direction:column;">' + topSlot + nodePill + botSlot + '</div>';
    });

    var bodyHtml =
      '<div style="position:relative;width:100%;height:648px;display:flex;align-items:center;">' +
        '<div style="position:absolute;left:24px;right:48px;top:322px;height:4px;background:var(--c-accent);z-index:1;border-radius:2px;"></div>' +
        '<div style="position:absolute;right:0;top:308px;width:72px;height:32px;color:var(--c-accent);z-index:2;">' + kit('arr_right', '', 3.2) + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px;width:100%;padding-right:36px;position:relative;z-index:2;">' + cols.join('') + '</div>' +
      '</div>';

    return renderSlideShell({ id: 'S22', legacy: 'Mới bổ sung', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== S23: VÒNG LẶP TUẦN HOÀN 3 ĐỈNH ====================
  var S23_DATA = {
    quay_dung: {
      title: { S: 'Vòng lặp 3 nhịp rèn tay nghề quay dựng mỗi tuần', M: 'Vòng lặp 3 nhịp giúp mỗi lần bấm máy sau gọn và tự nhiên hơn lần trước', L: 'Vòng lặp 3 nhịp khép kín tại chỗ làm giúp người mới tự sửa khung hình và giọng nói chỉ sau 10 clip' },
      lead: { M: 'Không đợi sắm đủ máy đắt tiền mới quay; chính vòng quay đều đặn mới rèn ra mắt nhìn sạch.', L: 'Ba đỉnh nối tiếp nhau tạo đà tự nhiên: quay thật tại bàn, xem lại 3 giây đầu trên điện thoại rồi chỉnh đúng 1 lỗi nhỏ cho bài kế tiếp.' },
      core: '10 CLIP ĐẦU\nTỰ VỮNG TAY',
      nodes: [
        { tag: 'ĐỈNH 01 · BẤM MÁY', ico: 'ico_cam', name: 'Quay việc thật đang làm', m: 'Lấy ánh sáng cửa sổ, giữ tĩnh 5 giây mỗi cỡ cảnh Toàn – Trung – Cận.', l: 'Đặt máy quay lại ca làm việc thật trong ngày, ưu tiên rõ mặt sáng và thấy rõ thao tác đôi tay.' },
        { tag: 'ĐỈNH 02 · NGHE LẠI', ico: 'ico_eye', name: 'Xem lại không bật tiếng & có tiếng', m: 'Kiểm tra xem tắt tiếng có hiểu việc đang làm không, câu đầu có rườm rà không.', l: 'Mở lại trên màn hình dọc điện thoại: xem cảnh đầu đã bắt mắt chưa và gọt bỏ ngay câu chào hỏi dư thừa.' },
        { tag: 'ĐỈNH 03 · CHỈNH 1 ĐIỂM', ico: 'bdg_check', name: 'Sửa đúng 1 chi tiết ở bài sau', m: 'Mỗi bài chỉ sửa 1 điểm nhỏ như dời góc đèn hoặc hạ chậm nhịp nói cuối câu.', l: 'Không ôm đồm sửa 10 thứ cùng lúc; mỗi video sau chỉ cần làm tốt hơn video trước đúng 1 thao tác cụ thể.' }
      ]
    },
    xay_kenh: {
      title: { S: 'Vòng quay 3 đỉnh nuôi kênh nghề không bao giờ cạn ý', M: 'Vòng lặp 3 đỉnh tự sinh đề tài mới từ chính bình luận và tin nhắn thật', L: 'Vòng lặp tuần hoàn biến mỗi bài đăng thành nguồn câu hỏi mới để làm nội dung quanh năm không bí ý' },
      lead: { M: 'Người xây kênh nhàn nhất là người lấy phản hồi ở bài trước làm đề bài cho bài hôm sau.', L: 'Khi vòng quay này khép kín, khách hàng chính là người gợi ý kịch bản sát sườn nhất cho kênh của bạn mỗi tuần.' },
      core: 'KHÔNG BAO GIỜ\nCẠN ĐỀ TÀI',
      nodes: [
        { tag: 'ĐỈNH 01 · CHIA SẺ', ico: 'ico_script', name: 'Đăng 1 bài gỡ vướng thực tế', m: 'Giải thích rõ 1 việc khách hay hiểu nhầm bằng đồ nghề thật trên bàn.', l: 'Chọn 1 thắc mắc cụ thể tại cửa hàng, nói rõ nguyên nhân và cách kiểm tra bằng mắt thường trong 60 giây.' },
        { tag: 'ĐỈNH 02 · LẮNG NGHE', ico: 'ico_chat', name: 'Gom câu hỏi ở bình luận & Zalo', m: 'Lưu lại những câu hỏi sâu hơn từ nhóm người xem thầm nhắn về riêng.', l: 'Để ý các tin nhắn gửi riêng hỏi thêm về giá, trường hợp ngoại lệ hoặc điều kiện áp dụng tại nhà.' },
        { tag: 'ĐỈNH 03 · ĐÀO SÂU', ico: 'ico_save', name: 'Trả lời thành video kế tiếp', m: 'Lấy chính câu hỏi thật vừa nhận được làm câu mở đầu cho video ngày mai.', l: 'Mở bài mới bằng đúng tình huống khách vừa hỏi hôm qua để người xem thấy kênh luôn sát việc thật.' }
      ]
    },
    kinh_doanh: {
      title: { S: 'Vòng tuần hoàn niềm tin giữ khách quay lại tự nhiên', M: 'Vòng lặp 3 đỉnh giúp cửa hàng giảm phụ thuộc vào tiền chạy quảng cáo', L: 'Vòng tuần hoàn từ làm nghề tử tế đến lời giới thiệu truyền miệng giúp đơn hàng về đều đặn mỗi tháng' },
      lead: { M: 'Khách cũ hài lòng quay lại và gửi kênh cho người thân là nguồn khách bền vững nhất.', L: 'Mỗi ca bàn giao vượt mong đợi lại cung cấp thêm bằng chứng sống để người xem mới yên tâm nhắn đặt lịch.' },
      core: 'ĐƠN HÀNG ĐỀU\nÍT MẶC CẢ',
      nodes: [
        { tag: 'ĐỈNH 01 · LÀM TỚI NƠI', ico: 'ico_shield', name: 'Bàn giao kỹ & dặn dò rõ', m: 'Làm đúng cam kết, báo trước cả điểm mạnh lẫn giới hạn sử dụng thật.', l: 'Giao sản phẩm đúng hẹn kèm hướng dẫn bảo quản ngắn gọn giúp khách dùng bền và cảm nhận sự đàng hoàng.' },
        { tag: 'ĐỈNH 02 · GHI NHẬN', ico: 'ico_user', name: 'Xin phép lưu lại kết quả thật', m: 'Chụp lại thành phẩm và lời nhắn phản hồi tự nguyện sau 7 ngày sử dụng.', l: 'Khi khách nhắn khen dùng ổn, xin phép che tên riêng để lưu làm ví dụ thực tế cho người có cùng nhu cầu.' },
        { tag: 'ĐỈNH 03 · ĐÓN KHÁCH MỚI', ico: 'ico_send', name: 'Khách cũ gửi kênh cho bạn bè', m: 'Người quen xem thấy ca việc thật tương đồng nên chủ động nhắn hỏi mua.', l: 'Khi bạn bè hỏi chỗ làm uy tín, khách cũ gửi thẳng link video kênh bạn thay cho lời giới thiệu dài dòng.' }
      ]
    },
    ai: {
      title: { S: 'Vòng lặp 3 bước cho AI học đúng chất giọng chủ nhà', M: 'Vòng lặp rèn AI ngày càng viết sát lời ăn tiếng nói thật của bạn', L: 'Vòng lặp 3 đỉnh cập nhật chất liệu mỗi tuần để trợ lý AI ngày càng hiểu sâu nghề và ít phải sửa tay' },
      lead: { M: 'AI không tự giỏi lên nếu không được nạp lại chính bản văn bạn vừa tự tay gọt giũa.', L: 'Chỉ mất 2 phút lưu lại bản sửa cuối cùng sau mỗi bài đăng, hệ thống sẽ không bao giờ lặp lại lỗi từ sáo cũ.' },
      core: 'CÀNG DÙNG LÂU\nCÀNG ĐÚNG GIỌNG',
      nodes: [
        { tag: 'ĐỈNH 01 · KỂ THẬT', ico: 'ico_mic', name: 'Nạp ca việc & số liệu mới', m: 'Đưa đoạn ghi âm chuyện nghề vừa xảy ra trong tuần vào khung soạn nháp.', l: 'Cung cấp chi tiết vật lý có thật, con số cụ thể và cách xử lý riêng của cơ sở làm nguyên liệu gốc.' },
        { tag: 'ĐỈNH 02 · SỬA TAY', ico: 'ico_script', name: 'Gọt lại các chữ chưa tự nhiên', m: 'Chủ cơ sở gạch bỏ từ sách vở, đổi sang cách nói quen miệng ngoài đời.', l: 'Đọc thành tiếng bản nháp của AI và sửa lại những cụm từ nghe cứng nhắc sang đúng giọng trò chuyện thật.' },
        { tag: 'ĐỈNH 03 · NẠP NGƯỢC', ico: 'ico_ai', name: 'Lưu cặp bài gốc – bài đã sửa', m: 'Đưa bản hoàn chỉnh quay lại thư viện mẫu để lần sau AI tránh vết cũ.', l: 'Cập nhật ngay từ vừa gạch bỏ vào sổ từ tránh dùng để mọi bài nháp tuần sau sạch gọn ngay từ đầu.' }
      ]
    }
  };

  function renderS23(opts) {
    var o = normOpts(opts);
    var d = S23_DATA[o.industry];
    var den = o.density;
    var posStyles = [
      'left:574px;top:0;width:580px;',
      'right:12px;bottom:8px;width:548px;',
      'left:12px;bottom:8px;width:548px;'
    ];
    var nodeHtml = d.nodes.map(function (nd, idx) {
      var desc = den === 'S' ? '' : (den === 'L' ? nd.l : nd.m);
      return (
        '<div style="position:absolute;' + posStyles[idx] + 'background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:' + (den === 'S' ? '22px 26px' : '18px 24px') + ';box-sizing:border-box;z-index:3;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">' + esc(nd.tag) + '</span>' +
            '<span style="width:34px;height:34px;color:var(--c-ink);flex-shrink:0;">' + kit(nd.ico, '', 2.8) + '</span>' +
          '</div>' +
          '<h3 style="margin:0;font-size:27px;font-weight:700;line-height:1.24;color:var(--c-ink);">' + esc(nd.name) + '</h3>' +
          (desc ? '<p style="margin:8px 0 0;font-size:21px;line-height:1.38;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    var coreLines = d.core.split('\n');
    var bodyHtml =
      '<div style="position:relative;width:100%;height:668px;">' +
        '<svg viewBox="0 0 1728 668" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;" fill="none">' +
          '<circle cx="864" cy="368" r="222" stroke="var(--c-border)" stroke-width="2" stroke-dasharray="8 8"/>' +
          '<path d="M 1172 126 Q 1364 218 1382 414" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round"/>' +
          '<polyline points="1366,396 1383,418 1397,394" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M 1156 584 Q 864 660 576 584" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round"/>' +
          '<polyline points="596,572 572,583 590,602" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M 346 418 Q 364 218 552 128" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round"/>' +
          '<polyline points="528,124 555,126 542,150" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<div style="position:absolute;left:50%;top:368px;transform:translate(-50%,-50%);width:238px;height:238px;border-radius:50%;background:var(--c-accent-soft);border:3px solid var(--c-accent);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;box-sizing:border-box;z-index:2;">' +
          '<div style="width:42px;height:42px;color:var(--c-accent);margin-bottom:10px;">' + kit('arr_loop', '', 3) + '</div>' +
          '<div style="font-family:var(--f-mono);font-size:21px;font-weight:700;line-height:1.3;color:var(--c-ink);">' + esc(coreLines[0]) + '<br>' + esc(coreLines[1] || '') + '</div>' +
        '</div>' +
        nodeHtml +
      '</div>';

    return renderSlideShell({ id: 'S23', legacy: 'Nâng cấp K09', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== S24: THÁP / TẢNG BĂNG 3 TẦNG SAFE - REAL - RAW ====================
  var S24_DATA = {
    quay_dung: {
      title: { S: 'Bóc 3 tầng tâm lý đằng sau câu ngại lên hình', M: 'Bóc 3 tầng tâm lý từ lời từ chối xã giao đến cách tháo gỡ trước máy quay', L: 'Tháp 3 tầng tâm lý SAFE – REAL – RAW giải thích vì sao nhiều người giỏi nghề vẫn ngại bật máy quay' },
      lead: { M: 'Nếu chỉ khuyên người mới tự tin lên ở tầng bề nổi thì họ vẫn tắt máy sau 2 lần quay thử.', L: 'Phải đi xuyên qua cái cớ ngoài miệng xuống đúng nỗi e ngại giấu kín rồi đổi sang thao tác tay cụ thể.' },
      layers: [
        { code: 'TẦNG 1 · BỀ NỔI SAFE', short: 'Lời giải thích xã giao', head: '“Mình bận việc cửa hàng, tính hướng nội không hợp lên mạng”', m: 'Câu nói lịch sự ngoài miệng để giữ thể diện với bạn bè và đồng nghiệp.', l: 'Đây là lớp vỏ an toàn ai cũng nói ra đầu tiên để khỏi phải giải thích dài dòng khi chưa sẵn sàng xuất hiện.' },
        { code: 'TẦNG 2 · LÝ DO THẬT REAL', short: 'Chỗ khó nói giấu kín', head: 'Sợ người quen xem được cười chê nói năng chưa tự nhiên', m: 'Người có tuổi nghề sợ một clip vụng về làm giảm uy tín tích lũy bao năm.', l: 'Làm quản lý ngoài đời nói rất trôi chảy nhưng khi nhìn vào ống kính tròn vô hồn lại thấy khớp và lo bị đánh giá.' },
        { code: 'TẦNG 3 · GIẢI PHÁP GỐC RAW', short: 'Thao tác gỡ từ gốc', head: 'Chỉ lộ mặt 3 giây câu đầu, 80% thời lượng quay đôi tay làm việc', m: 'Cho tay cầm đúng đồ nghề quen thuộc để giọng nói trở lại tự nhiên như lúc tư vấn khách.', l: 'Quay tại bàn nghề, nói từng câu ngắn không cần học thuộc rồi phủ cảnh tay làm lên trên giúp giữ trọn sự đàng hoàng.' }
      ]
    },
    xay_kenh: {
      title: { S: '3 tầng bóc tách câu chuyện nghề giữ chân người lớn', M: 'Đi từ bề nổi SAFE xuống tầng RAW để bài đăng nói trúng điều khách đang lo', L: 'Tháp 3 tầng SAFE – REAL – RAW biến một đề tài quen thuộc thành video khiến người xem lặng người gật đầu' },
      lead: { M: 'Video dừng ở tầng 1 nghe trôi tuột; video xuống tới tầng 2 và tầng 3 mới khiến khách lưu lại.', L: 'Người xem trưởng thành chỉ nhắn tin cho người hiểu đúng nỗi lo thầm kín mà họ ngại nói thẳng ra ngoài miệng.' },
      layers: [
        { code: 'TẦNG 1 · BỀ NỔI SAFE', short: 'Lý do nói ngoài miệng', head: '“Để mình về hỏi thêm ý kiến người nhà rồi báo lại sau”', m: 'Câu thoái thác lịch sự khi khách xem xong nhưng chưa đủ tin để đặt tiền.', l: 'Khách hiếm khi chê thẳng trước mặt; họ dùng câu hẹn hôm sau để rút lui êm đẹp mà không mất lòng đôi bên.' },
        { code: 'TẦNG 2 · LÝ DO THẬT REAL', short: 'Điều khách thực sự lo', head: 'Sợ mua nhầm chỗ làm ẩu, mất tiền mà mang tiếng thiếu kinh nghiệm', m: 'Nỗi lo bị hớ hoặc phải đi bảo hành nhiều lần phiền phức hơn cả số tiền bỏ ra.', l: 'Khách có tiền rất ngại cảm giác thanh toán xong thì thái độ phục vụ thay đổi hoặc phát sinh phụ phí không báo trước.' },
        { code: 'TẦNG 3 · GIẢI PHÁP GỐC RAW', short: 'Bằng chứng tháo gỡ ngay', head: 'Quay rõ quy trình kiểm lỗi và báo trước cả điểm không nhận làm', m: 'Cho khách thấy sự minh bạch từ trên kênh trước khi họ phải cất lời hỏi giá.', l: 'Chỉ rõ trên video 3 tiêu chí nghiệm thu bằng mắt thường và biên bản bảo hành rõ chữ để khách hoàn toàn yên tâm.' }
      ]
    },
    kinh_doanh: {
      title: { S: '3 tầng tâm lý khi khách so đo giá dịch vụ', M: 'Nhìn xuyên qua câu chê đắt để thấy điều khách thực sự cần ở cơ sở', L: 'Tháp 3 tầng SAFE – REAL – RAW giúp chủ cơ sở giữ vững mức giá xứng đáng thay vì lao vào giảm giá' },
      lead: { M: 'Khách kêu giá cao thường vì họ chưa nhìn thấy sự khác biệt giữa làm kỹ và làm ẩu.', L: 'Khi bóc rõ chi phí làm kỹ nằm ở khâu nào, khách hiểu chuyện sẽ tự chọn phương án bền lâu thay vì rẻ trước mắt.' },
      layers: [
        { code: 'TẦNG 1 · BỀ NỔI SAFE', short: 'Phản ứng đầu tiên', head: '“Sao bên mình báo giá nhỉnh hơn chỗ ngoài phố một chút nhỉ?”', m: 'Phản xạ dò giá tự nhiên khi khách nhìn 2 tấm ảnh quảng cáo trông giống hệt nhau.', l: 'Nếu trên kênh chỉ đăng ảnh thành phẩm bóng bẩy thì khách không có cơ sở nào khác ngoài lấy giá ra so sánh.' },
        { code: 'TẦNG 2 · LÝ DO THẬT REAL', short: 'Nỗi e ngại bên trong', head: 'Không phân biệt được vật liệu thật và khâu gia cố chìm bên trong', m: 'Khách sẵn sàng trả xứng đáng nếu biết chắc phần tiền chênh đó mua lại độ bền thật.', l: 'Điều khách sợ nhất là trả tiền mức cao nhưng nhận về chất lượng gia công qua loa giống hàng đại trà.' },
        { code: 'TẦNG 3 · GIẢI PHÁP GỐC RAW', short: 'Đặt lên bàn cân thật', head: 'Đặt 2 mẫu cắt ngang cạnh nhau để khách tự chạm tay kiểm chứng', m: 'Chỉ rõ phần lõi bên trong tốn thêm 2 công đoạn xử lý chống hỏng về sau.', l: 'Quay cận cảnh mặt cắt vật liệu và ghi rõ thời gian bảo hành bằng văn bản giúp xóa bỏ hoàn toàn việc mặc cả.' }
      ]
    },
    ai: {
      title: { S: '3 tầng nguyên nhân khiến bài do AI viết bị nhạt', M: 'Vì sao cùng một công cụ AI mà người viết ra đơn, người viết ai cũng lướt qua', L: 'Tháp 3 tầng SAFE – REAL – RAW chỉ rõ chỗ sai từ gốc khi giao khoán toàn bộ bài viết cho AI' },
      lead: { M: 'Lỗi không nằm ở câu lệnh ngắn hay dài, mà nằm ở việc thiếu chất liệu sống nạp vào máy.', L: 'Muốn bài viết giữ được hơi ấm con người, phải đi từ tầng văn mẫu bề nổi xuống tầng chi tiết thật tại bàn làm việc.' },
      layers: [
        { code: 'TẦNG 1 · BỀ NỔI SAFE', short: 'Biểu hiện trên mặt chữ', head: 'Bài viết trơn tru, đủ ý nhưng đọc 3 dòng biết ngay văn máy móc', m: 'Câu chữ chung chung kiểu sách giáo khoa, gắn tên ngành nào vào cũng vừa.', l: 'Đầy những lời khuyên đúng hiển nhiên nhưng không có lấy một hình ảnh thật khiến người đọc dừng ngón tay lại.' },
        { code: 'TẦNG 2 · LÝ DO THẬT REAL', short: 'Nguyên nhân phía sau', head: 'Người dùng chỉ gõ 1 dòng đề tài rồi bắt AI tự tưởng tượng chuyện nghề', m: 'AI không đứng ở cửa hàng của bạn nên buộc phải lấy văn mẫu trung bình trên mạng lắp vào.', l: 'Khi đầu vào trống rỗng trải nghiệm thật, máy sẽ tự bù đắp bằng tính từ cường điệu và khẩu hiệu sáo rỗng.' },
        { code: 'TẦNG 3 · GIẢI PHÁP GỐC RAW', short: 'Cách nạp nguyên liệu gốc', head: 'Ghi âm 3 phút chuyện thật vừa làm sáng nay rồi mới đưa AI biên tập', m: 'Có tên đồ nghề thật, con số thật và câu nói thật của khách thì bài viết sắc ngay.', l: 'Giữ nguyên tỷ lệ vàng: con người cung cấp lát cắt đời thực và duyệt câu cuối, AI chỉ gánh phần sắp xếp bố cục.' }
      ]
    }
  };

  function renderS24(opts) {
    var o = normOpts(opts);
    var d = S24_DATA[o.industry];
    var den = o.density;
    var polys = [
      '156,6 484,6 534,170 106,170',
      '96,6 544,6 590,170 50,170',
      '38,6 602,6 636,170 4,170'
    ];

    var rows = d.layers.map(function (ly, idx) {
      var isRaw = idx === 2;
      var desc = den === 'S' ? '' : (den === 'L' ? ly.l : ly.m);
      var waterLine = idx === 0
        ? '<div style="display:flex;align-items:center;gap:12px;margin:6px 0 -4px;width:640px;">' +
            '<div style="flex:1;border-top:2px dashed var(--c-accent);opacity:0.7;"></div>' +
            '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-accent);font-weight:600;">▼ MẶT NƯỚC TÂM LÝ CHÌM</span>' +
            '<div style="flex:1;border-top:2px dashed var(--c-accent);opacity:0.7;"></div>' +
          '</div>'
        : '';

      return (
        '<div>' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            '<div style="width:640px;height:176px;position:relative;flex-shrink:0;">' +
              '<svg viewBox="0 0 640 176" style="width:100%;height:100%;display:block;">' +
                '<polygon points="' + polys[idx] + '" fill="' + (isRaw ? 'var(--c-accent-soft)' : 'var(--c-surface)') + '" stroke="' + (idx === 0 ? 'var(--c-border)' : 'var(--c-accent)') + '" stroke-width="' + (isRaw ? '3' : '2.2') + '" stroke-linejoin="round"/>' +
              '</svg>' +
              '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 64px;">' +
                '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:' + (isRaw ? 'var(--c-accent)' : 'var(--c-muted)') + ';">' + esc(ly.code) + '</span>' +
                '<span style="margin-top:6px;font-size:26px;font-weight:700;color:var(--c-ink);">' + esc(ly.short) + '</span>' +
              '</div>' +
            '</div>' +
            '<div style="width:104px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:var(--c-accent);">' + kit('arr_callout', '', 2.8) + '</div>' +
            '<div style="flex:1;min-width:0;min-height:172px;background:' + (isRaw ? 'var(--c-accent-soft)' : 'var(--c-surface)') + ';border:' + (isRaw ? '2.5px solid var(--c-accent)' : '1.5px solid var(--c-border)') + ';border-radius:18px;padding:20px 28px;display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;">' +
              '<h3 style="margin:0;font-size:26px;font-weight:700;line-height:1.28;color:var(--c-ink);">' + esc(ly.head) + '</h3>' +
              (desc ? '<p style="margin:8px 0 0;font-size:21px;line-height:1.4;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
            '</div>' +
          '</div>' +
          waterLine +
        '</div>'
      );
    }).join('');

    var bodyHtml = '<div style="display:flex;flex-direction:column;gap:18px;width:100%;">' + rows + '</div>';
    return renderSlideShell({ id: 'S24', legacy: 'Nâng cấp K12', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== S25: HÌNH THANG THU HẸP 3 TẦNG KHÁN GIẢ ====================
  var S25_DATA = {
    quay_dung: {
      title: { S: '3 nấc hành động của người xem trên một video nghề', M: '3 nấc lọc tự nhiên từ người xem thầm đến khách nhắn đặt quay dựng', L: 'Ba tầng thu hẹp dần cho thấy cách khung hình sạch dẫn người xem thầm đi tới tin nhắn hỏi dịch vụ' },
      lead: { M: 'Đừng buồn khi ít người bình luận công khai; nhóm có nhu cầu thật thường đi ngầm qua 3 nấc này.', L: 'Khung hình rõ sáng và cảnh tay làm thật giữ chân nhóm 90% xem hết bài trước khi họ bấm lưu và nhắn riêng.' },
      stages: [
        { pct: '90%', tag: 'XEM THẦM', ico: 'ico_eye', act: 'Xem thầm hết clip, không bấm thích hay bình luận', m: 'Họ nhìn ánh sáng, góc máy và độ gọn gàng trên bàn làm việc để thầm chấm điểm tay nghề.', l: 'Người trưởng thành bận rộn hiếm khi gõ bình luận dạo; họ âm thầm xem liền 4–5 video để kiểm tra độ ổn định.' },
        { pct: '9%', tag: 'LƯU & GỬI ZALO', ico: 'ico_send', act: 'Lưu lại bài hoặc gửi link riêng vào nhóm Zalo nội bộ', m: 'Gửi mẫu góc quay đẹp sang cho cộng sự hoặc người nhà xem cùng để bàn làm theo.', l: 'Lượt lưu và lượt chia sẻ qua tin nhắn riêng mới là tín hiệu báo trước đơn hàng rõ nhất trên kênh nghề.' },
        { pct: '1%', tag: 'NHẮN HỎI MUA', ico: 'ico_chat', act: 'Nhắn hỏi lịch quay hoặc đăng ký học làm trực tiếp', m: 'Đã tin tay nghề từ trước nên vào thẳng việc hỏi lịch trống chứ ít kỳ kèo giá.', l: 'Chỉ cần 1% trong số vài nghìn người xem đúng tệp chủ động nhắn tin là đủ kín lịch làm việc cả tháng.' }
      ]
    },
    xay_kenh: {
      title: { S: 'Xem thầm → Lưu gửi Zalo → Nhắn hỏi mua', M: '3 nấc đi ngầm của tệp khách hàng có tiền khi theo dõi kênh nghề', L: 'Vì sao kênh ít bình luận ồn ào vẫn đều đơn: 3 nấc đi từ xem thầm đến nhắn hỏi mua trực tiếp' },
      lead: { M: 'Mỗi tầng cần một chi tiết cụ thể trong video để nâng người xem bước xuống nấc tiếp theo.', L: 'Hiểu rõ hành vi ở cả 3 tầng giúp chủ kênh bình tâm làm nội dung sâu thay vì chạy theo trào lưu ồn ào.' },
      stages: [
        { pct: '90%', tag: 'XEM THẦM', ico: 'ico_eye', act: 'Xem thầm quan sát cách nói chuyện và làm việc', m: 'Dừng lại vì câu mở đầu nói trúng việc đang vướng, xem tiếp vì giọng kể đàng hoàng.', l: 'Họ kiểm tra xem người trên kênh có phải người trực tiếp cầm việc thật ngoài đời hay chỉ đọc lại lý thuyết.' },
        { pct: '9%', tag: 'LƯU & GỬI ZALO', ico: 'ico_send', act: 'Lưu bài làm cẩm nang & gửi Zalo cho người thân', m: 'Gửi cho vợ chồng hoặc đồng nghiệp kèm lời nhắn: “Chỗ này nói đúng ý mình đang tìm này”.', l: 'Các quyết định chi tiền lớn trong gia đình đều đi qua bước gửi video vào khung trò chuyện riêng tư này.' },
        { pct: '1%', tag: 'NHẮN HỎI MUA', ico: 'ico_chat', act: 'Chủ động nhắn Zalo hỏi giá và đặt lịch hẹn', m: 'Bấm vào thông tin liên hệ trên đầu kênh, gửi ảnh hiện trạng nhờ tư vấn phương án.', l: 'Họ bước vào cuộc trò chuyện với tâm thế đã hiểu rõ cách làm của bạn nên chốt phương án rất nhanh gọn.' }
      ]
    },
    kinh_doanh: {
      title: { S: '3 tầng lọc khách thật cho cửa hàng dịch vụ giá trị cao', M: 'Từ 1.000 người xem thầm tại địa phương đến 10 đơn hàng thực tế tại quầy', L: 'Ba tầng lọc tự nhiên giúp cơ sở kinh doanh đón đúng khách hiểu giá trị mà không phải chèo kéo' },
      lead: { M: 'Kênh nghề không cần hàng triệu lượt xem đại trà; chỉ cần đúng người quanh khu vực đi hết 3 tầng.', L: 'Một video chỉ rõ bảng giá minh bạch và quy trình bảo hành sẽ tự động lọc hộ bạn nhóm khách nghiêm túc nhất.' },
      stages: [
        { pct: '90%', tag: 'XEM THẦM', ico: 'ico_eye', act: 'Xem thầm dò xét cơ sở vật chất & mặt chủ cửa hàng', m: 'Nhìn không gian quầy kệ sạch sẽ và cách xử lý ca khó để bớt tâm lý e ngại.', l: 'Khách mới luôn muốn biết mặt người chịu trách nhiệm chính tại cửa hàng trước khi bước chân tới nơi.' },
        { pct: '9%', tag: 'LƯU & GỬI ZALO', ico: 'ico_send', act: 'Lưu địa chỉ cơ sở & gửi Zalo hẹn người nhà đi cùng', m: 'Lưu lại video báo giá rõ ràng để so chiếu và bàn bạc ngân sách trong gia đình.', l: 'Khi cần mua sắm đợt tới, họ mở thẳng mục Đã lưu để lấy lại số điện thoại của cửa hàng bạn.' },
        { pct: '1%', tag: 'NHẮN HỎI MUA', ico: 'ico_chat', act: 'Nhắn hỏi giờ mở cửa và đặt cọc giữ lịch làm', m: 'Gửi thẳng mẫu muốn làm kèm thời gian ghé qua cơ sở, giao dịch văn minh nhẹ nhàng.', l: 'Mười khách chất lượng ở tầng đáy mang lại doanh thu bền vững hơn hàng trăm bình luận hỏi dạo cho vui.' }
      ]
    },
    ai: {
      title: { S: '3 tầng trợ lý AI hỗ trợ từ người xem đến cuộc hẹn thật', M: 'Kết hợp nội dung thật và trợ lý AI đón khách mạch lạc qua 3 tầng hành vi', L: 'Ba tầng phối hợp giữa video người thật và hệ thống phản hồi nhanh giúp không bỏ lỡ khách nhắn mua' },
      lead: { M: 'Người thật tạo niềm tin ở tầng xem thầm; hệ thống gọn gàng giữ nhịp ở tầng gửi tài liệu và đặt lịch.', L: 'Đặt đúng vai trò của con người và công cụ ở từng nấc giúp chủ cơ sở vừa giữ được sự ấm áp vừa phản hồi kịp thời.' },
      stages: [
        { pct: '90%', tag: 'XEM THẦM', ico: 'ico_eye', act: 'Xem thầm bài chia sẻ do AI phụ dàn ý từ chuyện thật', m: 'Khán giả ở lại vì câu chuyện có chi tiết thật của chủ nghề chứ không phải giọng máy đọc.', l: 'AI giúp bạn duy trì đều 3 video chất lượng mỗi tuần để nhóm người xem thầm luôn thấy cơ sở hoạt động đều.' },
        { pct: '9%', tag: 'LƯU & GỬI ZALO', ico: 'ico_send', act: 'Lưu bảng kiểm tra nhanh & gửi Zalo cho đồng nghiệp', m: 'Tài liệu tóm tắt 1 trang rõ ràng dưới bài đăng khiến người xem muốn lưu về dùng ngay.', l: 'AI hỗ trợ đóng gói lời giảng thành tờ hướng dẫn 5 mục sạch đẹp để khán giả dễ dàng chia sẻ qua Zalo.' },
        { pct: '1%', tag: 'NHẮN HỎI MUA', ico: 'ico_chat', act: 'Nhắn hỏi mua & nhận phản hồi hướng dẫn tức thì', m: 'Khách nhắn lúc tối muộn vẫn nhận ngay 3 câu hỏi khám nhu cầu lịch sự, rõ ràng.', l: 'Sáng hôm sau chủ cơ sở mở máy đã có sẵn thông tin hiện trạng của khách để tư vấn sâu và chốt lịch.' }
      ]
    }
  };

  function renderS25(opts) {
    var o = normOpts(opts);
    var d = S25_DATA[o.industry];
    var den = o.density;
    var funnelPolys = [
      '10,6 670,6 574,174 106,174',
      '116,6 564,6 482,174 198,174',
      '208,6 472,6 426,174 254,174'
    ];

    var rows = d.stages.map(function (st, idx) {
      var isBot = idx === 2;
      var isMid = idx === 1;
      var desc = den === 'S' ? '' : (den === 'L' ? st.l : st.m);
      var polyFill = isBot ? 'var(--c-accent)' : (isMid ? 'var(--c-accent-soft)' : 'var(--c-surface)');
      var polyStroke = isBot ? 'var(--c-accent)' : (isMid ? 'var(--c-accent)' : 'var(--c-border)');
      var numCol = isBot ? '#FFFFFF' : 'var(--c-ink)';
      var tagCol = isBot ? '#FFFFFF' : (isMid ? 'var(--c-accent)' : 'var(--c-muted)');

      return (
        '<div style="display:flex;align-items:center;gap:18px;">' +
          '<div style="width:680px;height:180px;position:relative;flex-shrink:0;">' +
            '<svg viewBox="0 0 680 180" style="width:100%;height:100%;display:block;">' +
              '<polygon points="' + funnelPolys[idx] + '" fill="' + polyFill + '" stroke="' + polyStroke + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">' +
              '<span style="font-family:var(--f-anchor);font-size:54px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;color:' + numCol + ';">' + esc(st.pct) + '</span>' +
              '<span style="margin-top:8px;font-family:var(--f-mono);font-size:20px;font-weight:700;letter-spacing:0.03em;color:' + tagCol + ';">' + esc(st.tag) + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="width:68px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:var(--c-accent);">' + kit('arr_right', '', 3) + '</div>' +
          '<div style="flex:1;min-width:0;min-height:174px;background:' + (isBot ? 'var(--c-accent-soft)' : 'var(--c-surface)') + ';border:' + (isBot ? '2.5px solid var(--c-accent)' : '1.5px solid var(--c-border)') + ';border-radius:18px;padding:20px 28px;display:flex;align-items:center;gap:22px;box-sizing:border-box;">' +
            '<div style="width:52px;height:52px;border-radius:14px;background:var(--c-bg);border:1.5px solid var(--c-border);display:flex;align-items:center;justify-content:center;color:' + (isBot ? 'var(--c-accent)' : 'var(--c-ink)') + ';flex-shrink:0;padding:8px;box-sizing:border-box;">' + kit(st.ico, '', 2.8) + '</div>' +
            '<div style="min-width:0;">' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:' + (isBot ? 'var(--c-accent)' : 'var(--c-muted)') + ';margin-bottom:4px;">TẦNG 0' + (idx + 1) + ' · ' + esc(st.tag) + '</div>' +
              '<h3 style="margin:0;font-size:26px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(st.act) + '</h3>' +
              (desc ? '<p style="margin:8px 0 0;font-size:21px;line-height:1.38;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var bodyHtml = '<div style="display:flex;flex-direction:column;gap:18px;width:100%;">' + rows + '</div>';
    return renderSlideShell({ id: 'S25', legacy: 'Mới bổ sung', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== S26: CÔNG THỨC TOÁN TỬ TRỰC QUAN ====================
  var S26_DATA = {
    quay_dung: {
      title: { S: 'Công thức tạo nên một khung hình giữ mắt người xem', M: 'Phương trình ghép khung sáng, tiếng sạch và nhịp cắt 5 giây ra clip dễ xem', L: 'Công thức 3 thành tố giúp video quay bằng điện thoại thường vẫn sáng rõ và giữ người xem đến cuối' },
      lead: { M: 'Ánh sáng và âm thanh là phần cộng nền tảng; nhịp giữ tĩnh 5 giây là hệ số nhân quyết định.', L: 'Dù máy xịn đến mấy mà lia máy chóng mặt (hệ số nhân bằng 0) thì người xem vẫn lướt qua trong 2 giây đầu.' },
      a: { tag: 'THÀNH TỐ A', ico: 'ico_sun', name: 'Ánh sáng xiên 90°–135°', m: 'Đứng cạnh cửa sổ để mặt có khối sáng tự nhiên, khóa nét cố định.', l: 'Tận dụng nguồn sáng tự nhiên chéo góc giúp gương mặt sáng rõ mà không tốn tiền mua nhiều thiết bị phức tạp.' },
      b: { tag: 'THÀNH TỐ B', ico: 'ico_mic', name: 'Giọng kể mộc sạch tiếng', m: 'Thu gần miệng, nói tròn câu ngắn như đang ngồi trò chuyện tại bàn.', l: 'Âm thanh rõ chữ quan trọng hơn cả độ nét 4K; khách có thể tha thứ hình hơi mộc nhưng tắt ngay nếu tiếng rè.' },
      c: { tag: 'HỆ SỐ NHÂN C', ico: 'ico_clock', name: 'Nhịp giữ tĩnh 5 giây / cảnh', m: 'Mỗi cảnh Toàn – Trung – Cận giữ yên chân máy đủ 5 giây không rung.', l: 'Nếu lia máy liên tục (C = 0), mắt người xem mỏi ngay lập tức làm toàn bộ công sức ánh sáng và thu âm đổ sông.' },
      res: { tag: 'KẾT QUẢ ĐẠT ĐƯỢC', ico: 'bdg_check', name: 'Video rõ nghề, xem hết 70%+', m: 'Khán giả xem trọn bài không mỏi mắt và nhớ rõ tay nghề người làm.', l: 'Tạo ra chuẩn hình ảnh sạch sẽ, đàng hoàng, quay 25 phút mỗi bài và duy trì nhẹ nhàng suốt nhiều năm.' },
      note: { S: '(Ánh sáng cửa sổ + Tiếng sạch) × Giữ tĩnh 5 giây = Khung hình dễ xem.', M: 'Lưu ý hệ số nhân: Chỉ cần giữ yên máy 5 giây mỗi cảnh, giá trị của ánh sáng và lời nói tăng gấp đôi.', L: 'Quy luật nhân: Ánh sáng và tiếng thu tốt tạo điểm tựa ban đầu, nhưng chính sự điềm tĩnh của khung hình mới giữ khách ở lại đến câu cuối.' }
    },
    xay_kenh: {
      title: { S: 'Phương trình ra đơn từ kênh ít lượt xem đại trà', M: 'Công thức cộng việc thật với câu mở trúng tâm lý nhân cùng lịch đăng đều', L: 'Phương trình xây kênh nghề thực tế: Việc làm thật cộng câu chuyện đúng chỗ lo, nhân với nhịp đăng đều' },
      lead: { M: 'Thiếu sự đều đặn ở vế nhân thì một bài may mắn nhiều lượt xem cũng trôi vào quên lãng.', L: 'Ba mảnh ghép đơn giản giúp người làm chuyên môn thắng bằng sự tin cậy thay vì phải bắt xu hướng ồn ào.' },
      a: { tag: 'THÀNH TỐ A', ico: 'ico_close', name: 'Cảnh tay làm nghề thật', m: '80% thời lượng cho thấy sản phẩm, quy trình kiểm lỗi và mặt bằng thật.', l: 'Bằng chứng nhìn thấy bằng mắt thường xóa bỏ mọi nghi ngờ nhanh hơn một trăm lời tự khen suông.' },
      b: { tag: 'THÀNH TỐ B', ico: 'ico_chat', name: 'Gọi đúng chỗ khách đang lo', m: 'Nói thẳng điều khách ngại hỏi ngoài miệng ngay trong 3 giây mở đầu.', l: 'Đặt câu trả lời ngay dòng đầu tiên giúp người xem biết chắc bạn đã va chạm thực tế hàng trăm ca tương tự.' },
      c: { tag: 'HỆ SỐ NHÂN C', ico: 'ico_clock', name: 'Nhịp đều 3 bài / tuần', m: 'Giữ sự hiện diện ổn định suốt 12 tuần để người xem thầm đủ độ chín.', l: 'Nếu đăng 3 bài rồi nghỉ bẵng 2 tháng (C = 0), khách định nhắn mua vào thấy kênh bỏ trống sẽ dừng tay ngay.' },
      res: { tag: 'KẾT QUẢ ĐẠT ĐƯỢC', ico: 'ico_send', name: 'Khách tự nhắn Zalo đặt lịch', m: 'Tệp người xem thầm chủ động gửi tin nhắn riêng hỏi giá và hẹn lịch.', l: 'Kênh chỉ vài nghìn lượt xem mỗi bài nhưng đều đặn mang về khách thật hiểu giá trị mỗi tuần.' },
      note: { S: '(Việc thật + Đúng chỗ khách lo) × Đều 3 bài/tuần = Khách tự nhắn Zalo.', M: 'Lưu ý hệ số nhân: Đăng đều 3 bài vừa sức tốt gấp mười lần dồn sức làm 1 bài cầu kỳ rồi bỏ kênh.', L: 'Quy luật nhân: Khách hàng giá trị cao cần thấy bạn xuất hiện bền bỉ nhiều tuần liên tiếp trước khi họ gửi tin nhắn đầu tiên.' }
    },
    kinh_doanh: {
      title: { S: 'Công thức giữ biên lợi nhuận khỏe cho cửa hàng nghề', M: 'Phương trình giúp cơ sở dịch vụ bán đúng giá trị không cần đua giảm giá', L: 'Công thức kinh doanh bền vững: Tay nghề chuẩn cộng minh bạch báo giá, nhân với khâu chăm khách cũ' },
      lead: { M: 'Chăm sóc sau bán là hệ số nhân biến 1 lần giao dịch thành nhiều năm gắn bó.', L: 'Khi cả 3 vế cùng vận hành, chi phí tìm khách mới giảm dần theo từng quý trong khi uy tín địa phương dày lên.' },
      a: { tag: 'THÀNH TỐ A', ico: 'ico_shield', name: 'Chất lượng bàn giao chuẩn', m: 'Làm kỹ phần lõi bên trong đúng y như mẫu đã quay trên kênh.', l: 'Sản phẩm dùng bền không hỏng vặt là nền móng đầu tiên để chủ cơ sở ngẩng cao đầu giữ giá niêm yết.' },
      b: { tag: 'THÀNH TỐ B', ico: 'ico_script', name: 'Báo giá 2 mức minh bạch', m: 'Ghi rõ hạng mục bao gồm và điều kiện bảo hành trước khi nhận cọc.', l: 'Sự rõ ràng ngay từ đầu giúp khách cảm thấy được tôn trọng và loại bỏ hoàn toàn tranh cãi phát sinh.' },
      c: { tag: 'HỆ SỐ NHÂN C', ico: 'ico_user', name: 'Nhắn hỏi thăm sau 7 ngày', m: 'Chủ động kiểm tra trải nghiệm thật của khách sau 1 tuần bàn giao.', l: 'Nếu thu tiền xong là im lặng (C = 0), bạn đánh rơi mất nguồn khách giới thiệu tự nhiên quý giá nhất.' },
      res: { tag: 'KẾT QUẢ ĐẠT ĐƯỢC', ico: 'bdg_check', name: '40% đơn mới từ khách cũ', m: 'Doanh thu ổn định quanh năm, khách mới đến đã tin sẵn từ lời giới thiệu.', l: 'Cửa hàng thoát khỏi vòng xoáy khuyến mãi cắt máu, đội ngũ thợ yên tâm làm kỹ từng đơn hàng.' },
      note: { S: '(Bàn giao chuẩn + Báo giá rõ) × Hỏi thăm sau 7 ngày = Khách cũ giới thiệu khách mới.', M: 'Lưu ý hệ số nhân: Một tin nhắn hỏi thăm thật lòng sau 7 ngày rẻ bằng 0 đồng nhưng giữ khách cả năm.', L: 'Quy luật nhân: Khách hàng nhớ lâu nhất thái độ của người bán sau khi đã cầm đủ tiền thanh toán.' }
    },
    ai: {
      title: { S: 'Phương trình dùng AI ra bài sắc mà không mùi máy móc', M: 'Công thức phối hợp chất liệu thật của chủ nghề với tốc độ sắp xếp của AI', L: 'Phương trình viết bài bằng AI: Lát cắt việc thật cộng khung lập luận rõ, nhân với khâu đọc to duyệt cuối' },
      lead: { M: 'Bỏ quên bước đọc thành tiếng ở vế nhân là lý do bài viết nghe xa lạ với khách quen.', L: 'AI là bộ khuếch đại tốc độ: nạp chuyện thật và chốt bằng tai người làm nghề sẽ cho ra bài viết vừa nhanh vừa ấm.' },
      a: { tag: 'THÀNH TỐ A', ico: 'ico_mic', name: '3 phút ghi âm ca việc thật', m: 'Chi tiết có thật: khách nói gì, đồ nghề nào trên bàn, con số bao nhiêu.', l: 'Những chi tiết mắt thấy tai nghe tại hiện trường cửa hàng là thứ không mô hình máy tính nào tự nghĩ ra được.' },
      b: { tag: 'THÀNH TỐ B', ico: 'ico_ai', name: 'Khung xếp ý & sổ từ tránh', m: 'AI gom ý lộn xộn thành 3 nhịp rõ ràng và chặn sẵn các từ sáo rỗng.', l: 'Giúp rút thời gian ngồi gõ phím từ 2 tiếng xuống còn 5 phút mà vẫn đi thẳng vào kết luận ngay câu đầu.' },
      c: { tag: 'HỆ SỐ NHÂN C', ico: 'bdg_check', name: '2 phút tự đọc to sửa chữ', m: 'Đọc lên bằng miệng để giữ lại đúng nhịp thở và cách xưng hô quen thuộc.', l: 'Nếu dán thẳng bài máy nhả ra lên mạng không thèm đọc lại (C = 0), uy tín cá nhân sẽ giảm sút rất nhanh.' },
      res: { tag: 'KẾT QUẢ ĐẠT ĐƯỢC', ico: 'ico_send', name: 'Bài đúng giọng mình trong 10p', m: 'Tiết kiệm 80% sức ngồi bàn giấy mà người đọc vẫn nhận ra chất riêng.', l: 'Chủ cơ sở giữ đều nhịp xuất bản hàng tuần nhẹ nhàng để dành trọn tâm sức cho chuyên môn và khách hàng.' },
      note: { S: '(Chuyện thật 3 phút + Khung AI) × Tự đọc to 2 phút = Bài chuẩn giọng trong 10 phút.', M: 'Lưu ý hệ số nhân: Đôi tai đọc duyệt cuối cùng của bạn chính là con dấu giữ hồn cho toàn bộ bài viết.', L: 'Quy luật nhân: Giao việc nặng nhọc cho máy, nhưng tuyệt đối giữ lại trải nghiệm gốc và quyền gọt câu cuối cùng.' }
    }
  };

  function renderS26(opts) {
    var o = normOpts(opts);
    var d = S26_DATA[o.industry];
    var den = o.density;

    function eqCard(item, isRes, isMul) {
      var desc = den === 'S' ? '' : (den === 'L' ? item.l : item.m);
      var bg = isRes ? 'var(--c-accent-soft)' : 'var(--c-surface)';
      var bd = isRes ? '3px solid var(--c-accent)' : (isMul ? '2px dashed var(--c-accent)' : '1.5px solid var(--c-border)');
      return (
        '<div style="flex:' + (isRes ? '1.16' : '1') + ';min-width:0;background:' + bg + ';border:' + bd + ';border-radius:22px;padding:' + (den === 'S' ? '32px 24px' : '26px 24px') + ';display:flex;flex-direction:column;justify-content:space-between;gap:14px;box-sizing:border-box;">' +
          '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:16px;">' +
              '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:' + (isRes || isMul ? 'var(--c-accent)' : 'var(--c-muted)') + ';">' + esc(item.tag) + '</span>' +
              '<span style="width:38px;height:38px;color:' + (isRes ? 'var(--c-accent)' : 'var(--c-ink)') + ';flex-shrink:0;">' + kit(item.ico, '', 2.8) + '</span>' +
            '</div>' +
            '<h3 style="margin:0;font-family:' + (isRes ? 'var(--f-disp)' : 'var(--f-body)') + ';font-size:' + (isRes ? '31px' : '27px') + ';font-weight:700;line-height:1.22;color:var(--c-ink);">' + esc(item.name) + '</h3>' +
            (desc ? '<p style="margin:12px 0 0;font-size:21px;line-height:1.42;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
          '</div>' +
          (isMul ? '<div style="padding-top:12px;border-top:1px dashed var(--c-border);font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-accent);">Nếu = 0 → Cả vế = 0</div>' : '') +
          (isRes ? '<div style="padding-top:12px;border-top:1.5px solid var(--c-accent);font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-good);">✓ Đầu ra kiểm chứng được</div>' : '') +
        '</div>'
      );
    }

    function opBadge(opId, accent) {
      return (
        '<div style="width:52px;flex-shrink:0;display:flex;align-items:center;justify-content:center;">' +
          '<div style="width:48px;height:48px;border-radius:50%;background:' + (accent ? 'var(--c-accent-soft)' : 'var(--c-surface)') + ';border:2px solid ' + (accent ? 'var(--c-accent)' : 'var(--c-border)') + ';display:flex;align-items:center;justify-content:center;color:' + (accent ? 'var(--c-accent)' : 'var(--c-ink)') + ';padding:8px;box-sizing:border-box;">' +
            kit(opId, '', 3.5) +
          '</div>' +
        '</div>'
      );
    }

    var bodyHtml =
      '<div style="display:flex;align-items:stretch;gap:8px;width:100%;">' +
        eqCard(d.a, false, false) +
        opBadge('op_plus', false) +
        eqCard(d.b, false, false) +
        opBadge('op_mul', true) +
        eqCard(d.c, false, true) +
        opBadge('op_eq', true) +
        eqCard(d.res, true, false) +
      '</div>';

    var footHtml =
      '<div style="padding:16px 26px;border-radius:16px;background:var(--c-surface);border:1.5px solid var(--c-border);display:flex;align-items:center;gap:14px;">' +
        '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);flex-shrink:0;">QUY LUẬT PHƯƠNG TRÌNH:</span>' +
        '<p style="margin:0;font-size:21px;line-height:1.35;color:var(--c-ink);">' + esc(pickText(d.note, den)) + '</p>' +
      '</div>';

    return renderSlideShell({ id: 'S26', legacy: 'Mới bổ sung', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml, footHtml: footHtml });
  }

  // ==================== ĐĂNG KÝ 6 KHUNG D5 (S21..S26) ====================
  var D5_FRAMES = [
    {
      id: 'S21',
      slug: 'S21_buoc_ngang',
      category: 'D5',
      name: 'Chuỗi ngang 4 bước làm việc nối tiếp',
      legacy: 'K10',
      use_when: 'Trình bày 4 thao tác làm theo thứ tự trước sau, mỗi bước có thời lượng và kết quả đầu ra rõ ràng kèm câu đúc kết ở đáy.',
      avoid_when: 'Các mục không có quan hệ trước sau (nên chuyển sang lưới D3) hoặc có trên 6 bước nhỏ gây chật chiều ngang.',
      routing: {
        intent: 'Quy trình',
        so_muc: '4 bước tuần tự',
        so_tu: 'S / M / L (22–125 từ)',
        co_anh_so: 'Thuần chữ + Mũi tên 3px'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề slide', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'steps', label: '4 thẻ bước ngang (tên, mô tả, thời gian, đầu ra)', max_words: { S: 14, M: 44, L: 84 } },
        { name: 'foot', label: 'Thanh đúc kết đáy slide', max_words: { S: 10, M: 18, L: 26 } }
      ],
      render: renderS21
    },
    {
      id: 'S22',
      slug: 'S22_timeline_lo_trinh',
      category: 'D5',
      name: 'Trục thời gian và lộ trình triển khai theo tuần',
      legacy: 'Mới bổ sung',
      use_when: 'Chia kế hoạch rèn nghề hoặc triển khai kênh thành 4 mốc Tuần 1 → Tuần 4 trên trục ngang có thẻ so le trên và dưới.',
      avoid_when: 'So sánh 2 phương án đối lập (nên dùng D4) hoặc liệt kê danh mục kiểm tra cuối buổi (nên dùng D8).',
      routing: {
        intent: 'Quy trình',
        so_muc: '4 mốc thời gian',
        so_tu: 'S / M / L (20–125 từ)',
        co_anh_so: 'Thuần chữ + Trục mốc tuần'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề lộ trình', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'weeks', label: '4 mốc Tuần 1 → Tuần 4 kèm đầu ra', max_words: { S: 15, M: 52, L: 96 } }
      ],
      render: renderS22
    },
    {
      id: 'S23',
      slug: 'S23_vong_lap_tam_giac',
      category: 'D5',
      name: 'Vòng lặp tuần hoàn 3 đỉnh khép kín',
      legacy: 'Nâng cấp K09',
      use_when: 'Diễn tả chu trình rèn tay nghề hoặc vòng quay nội dung tự nuôi nhau qua 3 nhịp lặp lại quanh một kết quả trung tâm.',
      avoid_when: 'Công việc chỉ làm 1 lần từ đầu đến cuối rồi dừng lại chứ không quay vòng về đỉnh xuất phát.',
      routing: {
        intent: 'Quy trình',
        so_muc: '3 nhịp khép kín',
        so_tu: 'S / M / L (20–120 từ)',
        co_anh_so: 'Thuần chữ + 3 cung tròn khép kín'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề vòng lặp', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'core', label: 'Nhãn lõi trung tâm', max_words: { S: 5, M: 6, L: 6 } },
        { name: 'nodes', label: '3 thẻ đỉnh tam giác cân', max_words: { S: 12, M: 45, L: 85 } }
      ],
      render: renderS23
    },
    {
      id: 'S24',
      slug: 'S24_thap_3_tang',
      category: 'D5',
      name: 'Tháp 3 tầng tâm lý SAFE – REAL – RAW',
      legacy: 'Nâng cấp K12',
      use_when: 'Bóc tách từ lời nói xã giao bề nổi (SAFE), xuống nỗi e ngại giấu kín (REAL) và chốt bằng thao tác tháo gỡ gốc (RAW).',
      avoid_when: 'Nội dung thuần thông số kỹ thuật máy móc không có chiều sâu tâm lý người xem hay khách hàng.',
      routing: {
        intent: 'Quy trình',
        so_muc: '3 tầng chiều sâu',
        so_tu: 'S / M / L (22–128 từ)',
        co_anh_so: 'Hình thang SVG + Đường gióng Callout'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề tháp tâm lý', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'layers', label: '3 tầng SAFE – REAL – RAW và thẻ giải nghĩa', max_words: { S: 15, M: 50, L: 96 } }
      ],
      render: renderS24
    },
    {
      id: 'S25',
      slug: 'S25_pheu_chuyen_doi',
      category: 'D5',
      name: 'Ba nấc lọc khán giả từ xem thầm đến nhắn mua',
      legacy: 'Mới bổ sung',
      use_when: 'Minh họa độ thu hẹp tự nhiên qua 3 tầng hình thang kèm tỷ lệ phần trăm: Xem thầm → Lưu & gửi Zalo → Nhắn hỏi mua.',
      avoid_when: 'Trình bày 3 nhóm ngang hàng bằng nhau không có sự thu hẹp tỷ lệ từ rộng xuống hẹp.',
      routing: {
        intent: 'Quy trình',
        so_muc: '3 tầng thu hẹp dần',
        so_tu: 'S / M / L (20–125 từ)',
        co_anh_so: 'Có số liệu % + Hình thang thu hẹp'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề 3 nấc khán giả', max_words: { S: 9, M: 16, L: 22 } },
        { name: 'stages', label: '3 tầng tỷ lệ % và hành động cụ thể', max_words: { S: 15, M: 50, L: 95 } }
      ],
      render: renderS25
    },
    {
      id: 'S26',
      slug: 'S26_cong_thuc_toan_tu',
      category: 'D5',
      name: 'Công thức toán tử cộng nhân ra kết quả',
      legacy: 'Mới bổ sung',
      use_when: 'Đóng gói luận điểm dài thành phương trình trực quan [Thẻ A] + [Thẻ B] × [Thẻ C] = [Thẻ kết quả nổi bật] để học viên nhớ ngay.',
      avoid_when: 'Chỉ có 2 vế đối lập nhau (nên dùng khung Không phải A → Mà là B ở D2 hoặc bảng đối chiếu D4).',
      routing: {
        intent: 'Quy trình',
        so_muc: '3 thành tố + 1 kết quả',
        so_tu: 'S / M / L (22–130 từ)',
        co_anh_so: 'Thuần chữ + Toán tử + × ='
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề phương trình', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'terms', label: '3 thẻ thành tố A, B, C và thẻ kết quả', max_words: { S: 16, M: 48, L: 88 } },
        { name: 'note', label: 'Ghi chú quy luật hệ số nhân', max_words: { S: 10, M: 18, L: 24 } }
      ],
      render: renderS26
    }
  ];

  if (typeof window.registerSlideFrames === 'function') {
    window.registerSlideFrames(D5_FRAMES);
  }
})();
