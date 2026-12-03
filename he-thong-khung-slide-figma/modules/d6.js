// Danh mục D6: Bằng chứng Thực tế, Tỷ lệ & Hồ sơ Học viên (4 khung S27..S30)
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
    var crumbText = cfg.raw.crumb || ('D6 · BẰNG CHỨNG & SỐ LIỆU  ›  ' + indLabel.toUpperCase() + '  ›  ' + cfg.id);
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

  // ==================== S27: LƯỚI 100 CHẤM TỶ LỆ 90 - 9 - 1 ====================
  var S27_DATA = {
    quay_dung: {
      title: { S: 'Cơ cấu 90–9–1 trên mỗi 100 người xem video nghề', M: 'Trong 100 người xem hết khung hình của bạn, ai là người đặt dịch vụ?', L: 'Quy luật 90–9–1 giải thích vì sao khung hình rõ sạch mang về khách thật dù dưới bài rất ít bình luận' },
      lead: { M: 'Đừng lấy số bình luận ồn ào để chấm điểm một video ghi hình tay nghề thực tế.', L: 'Chín mươi người đầu tiên quan sát trong im lặng; sự chỉn chu của ánh sáng và cỡ cảnh phục vụ chính nhóm này.' },
      cards: [
        { num: '90%', badge: '90 / 100 CHẤM', name: 'Xem thầm kiểm tra tay nghề qua khung hình', m: 'Không thả tim, không bình luận nhưng nhìn kỹ bàn làm việc và thao tác đôi tay.', l: 'Họ xem hết video trong giờ nghỉ trưa để thẩm định xem người làm có thật sự thạo việc và cẩn thận hay không.' },
        { num: '9%', badge: '09 / 100 CHẤM', name: 'Lưu lại mẫu góc quay hoặc gửi riêng qua Zalo', m: 'Bấm lưu bài để lúc rảnh mở ra xem lại hoặc gửi cho đồng nghiệp cùng coi.', l: 'Đây là nhóm bắt đầu có thiện cảm rõ rệt, chủ động cất video vào thư mục riêng khi chuẩn bị phát sinh nhu cầu.' },
        { num: '1%', badge: '01 / 100 CHẤM', name: 'Nhắn thẳng hỏi lịch quay hoặc đăng ký học', m: 'Bước ra khỏi đám đông im lặng để mở cuộc trò chuyện làm việc thật sự.', l: 'Chỉ 1 chấm cam trên 100 người xem đúng tệp cũng tương đương 10 khách hỏi mua trên mỗi 1.000 lượt xem.' }
      ],
      src: 'Nguồn ghi chú: Quy luật bất đối xứng hành vi mạng xã hội 90–9–1 (Jakob Nielsen) đối chiếu trên nhóm kênh đào tạo nghề.'
    },
    xay_kenh: {
      title: { S: 'Quy luật 90–9–1 của tệp khán giả trưởng thành có tiền', M: 'Vì sao khách mua hàng giá trị cao thường nằm trong nhóm 90% xem thầm?', L: 'Lưới 100 chấm bóc rõ hành vi thật trên kênh chuyên môn: 90 người quan sát ngầm, 9 người lưu gửi, 1 người nhắn mua' },
      lead: { M: 'Người càng bận rộn và có vị trí công việc càng ít để lại bình luận công khai trên mạng.', L: 'Nhìn vào lưới 100 chấm để giữ vững tâm lý làm nội dung đàng hoàng, không chạy theo lượt thích bề nổi.' },
      cards: [
        { num: '90%', badge: '90 / 100 CHẤM', name: 'Khán giả im lặng theo dõi đều đặn nhiều tuần', m: 'Âm thầm xem từ 5 đến 10 bài liên tiếp trước khi đưa ra quyết định mua hàng.', l: 'Họ không bấm theo dõi ngay lần đầu nhưng nhớ mặt bạn và tự tìm lại tên kênh khi gia đình có việc cần.' },
        { num: '9%', badge: '09 / 100 CHẤM', name: 'Tương tác ngầm qua nút Lưu và chia sẻ riêng', m: 'Gửi link video vào nhóm chat gia đình để hỏi ý kiến người thân cùng chốt.', l: 'Mỗi lượt gửi riêng qua Zalo có sức nặng gấp nhiều lần một câu khen xã giao dưới phần bình luận công khai.' },
        { num: '1%', badge: '01 / 100 CHẤM', name: 'Gửi tin nhắn riêng hỏi giá và đặt lịch hẹn', m: 'Chủ động liên hệ với tâm thế đã hiểu rõ cách làm việc của chủ kênh.', l: 'Nhóm 1% này mang về doanh thu nuôi sống cả cơ sở dù bề ngoài kênh nhìn rất bình lặng.' }
      ],
      src: 'Nguồn ghi chú: Thống kê phân bố tương tác người dùng 90–9–1 & dữ liệu đối chiếu tin nhắn Zalo từ kênh chia sẻ nghề.'
    },
    kinh_doanh: {
      title: { S: '100 người ghé xem kênh địa phương tạo ra đơn hàng thế nào?', M: 'Từ 100 người dân quanh khu vực xem video đến 1 đơn đặt cọc tại cửa hàng', L: 'Lưới 100 chấm chứng minh cơ sở địa phương chỉ cần vài nghìn lượt xem đúng khu vực là kín lịch làm việc' },
      lead: { M: 'Bán hàng dịch vụ cần độ tin cậy sâu trên tệp nhỏ hơn là sự tò mò của đám đông xa lạ.', L: 'Một chấm cam đặt lịch mỗi 100 người xem đúng bán kính 10km tạo ra dòng doanh thu cực kỳ vững chắc.' },
      cards: [
        { num: '90%', badge: '90 / 100 CHẤM', name: 'Hàng xóm và khách quanh vùng xem để biết chỗ', m: 'Nhận ra mặt chủ cơ sở và ghi nhớ địa chỉ phòng khi nhà có việc cần sửa sang.', l: 'Dù hôm nay họ chưa cần mua ngay, hình ảnh cửa hàng tươm tất đã nằm sẵn trong trí nhớ của họ.' },
        { num: '9%', badge: '09 / 100 CHẤM', name: 'Lưu lại bảng giá minh bạch để đối chiếu ngân sách', m: 'Chụp màn hình hoặc lưu video báo giá rõ ràng để bàn với người nhà cuối tuần.', l: 'Sự rõ ràng về vật liệu và chế độ bảo hành giúp cửa hàng vượt qua vòng lọc khắt khe nhất trong gia đình khách.' },
        { num: '1%', badge: '01 / 100 CHẤM', name: 'Ghé trực tiếp cơ sở hoặc nhắn Zalo đặt cọc', m: 'Đến tận nơi không cần hỏi dò nhiều vì đã xem kỹ tay nghề trên kênh từ trước.', l: 'Tỷ lệ chốt tại quầy rất cao và hầu như không mặc cả nhờ niềm tin đã được bồi đắp suốt giai đoạn xem thầm.' }
      ],
      src: 'Nguồn ghi chú: Mô hình tỷ lệ 90–9–1 áp dụng cho nhóm cửa hàng dịch vụ kỹ thuật & chăm sóc khách hàng địa phương.'
    },
    ai: {
      title: { S: 'Phân bổ 90–9–1 trong việc kiểm soát chất lượng bài AI', M: 'Trên 100 đơn vị kết quả đầu ra, khâu nào tạo nên khác biệt thật của bài viết?', L: 'Lưới 100 chấm nhìn từ góc độ vận hành AI: 90 phần thô máy xử lý nhanh, 9 phần khung nghề, 1 phần dấu ấn chủ nhà' },
      lead: { M: 'Máy gánh phần khối lượng nặng nhọc, nhưng chấm cuối cùng của con người mới quyết định lòng tin.', L: 'Hiểu đúng tỷ trọng này giúp đội ngũ không thần thánh hóa công cụ mà biết đặt sức người vào đúng điểm quyết định.' },
      cards: [
        { num: '90%', badge: '90 / 100 CHẤM', name: 'Gỡ băng, tóm lược và sắp xếp bố cục thô', m: 'AI làm thay toàn bộ khâu gõ chữ, tách đoạn và dọn lỗi chính tả tốn thời gian.', l: 'Tiết kiệm hàng chục giờ ngồi trước màn hình trắng mỗi tháng để người làm nghề rảnh tay chăm khách thật.' },
        { num: '9%', badge: '09 / 100 CHẤM', name: 'Bộ quy tắc giọng nói và sổ từ tránh dùng', m: 'Hệ thống lọc bỏ tự động các câu chữ sáo rỗng, giữ câu văn gọn dưới 35 từ.', l: 'Đóng vai trò hàng rào kỹ thuật ngăn không cho bản nháp rơi vào kiểu hành văn quảng cáo cường điệu.' },
        { num: '1%', badge: '01 / 100 CHẤM', name: 'Chi tiết đời thực & câu duyệt cuối của chủ nghề', m: 'Một con số thật hoặc một câu nói quen miệng khiến độc giả nhận ra người quen ngay.', l: 'Chỉ chiếm 1 phần thời gian cuối nhưng chính là linh hồn làm cho 99 phần phía trước trở nên đáng tin cậy.' }
      ],
      src: 'Nguồn ghi chú: Thống kê phân bổ thời gian biên tập nội dung thực tế khi kết hợp ghi âm giọng thật và trợ lý AI.'
    }
  };

  function renderS27(opts) {
    var o = normOpts(opts);
    var d = S27_DATA[o.industry];
    var den = o.density;

    var dots = [];
    for (var i = 0; i < 100; i++) {
      var r = Math.floor(i / 10);
      var c = i % 10;
      var cx = 28 + c * 46;
      var cy = 28 + r * 46;
      if (i < 90) {
        dots.push('<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="var(--c-muted)" fill-opacity="0.24" stroke="var(--c-muted)" stroke-width="1.8" stroke-opacity="0.5"/>');
      } else if (i < 99) {
        dots.push('<circle cx="' + cx + '" cy="' + cy + '" r="14.5" fill="var(--c-good)"/>');
      } else {
        dots.push('<circle cx="' + cx + '" cy="' + cy + '" r="20.5" fill="none" stroke="var(--c-accent)" stroke-width="2.6"/>');
        dots.push('<circle cx="' + cx + '" cy="' + cy + '" r="14.5" fill="var(--c-accent)"/>');
      }
    }

    var cardsHtml = d.cards.map(function (cd, idx) {
      var col = idx === 2 ? 'var(--c-accent)' : (idx === 1 ? 'var(--c-good)' : 'var(--c-ink)');
      var desc = den === 'S' ? '' : (den === 'L' ? cd.l : cd.m);
      return (
        '<div style="background:' + (idx === 2 ? 'var(--c-accent-soft)' : 'var(--c-surface)') + ';border:' + (idx === 2 ? '2.5px solid var(--c-accent)' : '1.5px solid var(--c-border)') + ';border-radius:18px;padding:18px 26px;display:flex;align-items:center;gap:24px;">' +
          '<div style="width:148px;flex-shrink:0;font-family:var(--f-anchor);font-size:58px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;color:' + col + ';">' + esc(cd.num) + '</div>' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;color:' + (idx === 0 ? 'var(--c-muted)' : col) + ';margin-bottom:4px;">' + esc(cd.badge) + '</div>' +
            '<h3 style="margin:0;font-size:26px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(cd.name) + '</h3>' +
            (desc ? '<p style="margin:6px 0 0;font-size:21px;line-height:1.38;color:var(--c-muted);">' + esc(desc) + '</p>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');

    var bodyHtml =
      '<div style="display:grid;grid-template-columns:560px 1fr;gap:36px;align-items:stretch;width:100%;">' +
        '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:22px;padding:24px 28px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">' +
          '<div style="width:100%;display:flex;align-items:center;justify-content:space-between;font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">' +
            '<span>LƯỚI 10×10 (100 NGƯỜI XEM)</span>' +
            '<span style="font-variant-numeric:tabular-nums;color:var(--c-ink);">90 · 09 · 01</span>' +
          '</div>' +
          '<svg viewBox="0 0 470 470" style="width:456px;height:456px;display:block;margin:8px 0;">' + dots.join('') + '</svg>' +
          '<div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;font-family:var(--f-mono);font-size:20px;font-variant-numeric:tabular-nums;color:var(--c-muted);">' +
            '<span>● 90 Xem thầm</span>' +
            '<span style="color:var(--c-good);font-weight:700;">● 09 Lưu/Zalo</span>' +
            '<span style="color:var(--c-accent);font-weight:700;">◉ 01 Hỏi mua</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">' +
          '<div style="display:flex;flex-direction:column;gap:16px;">' + cardsHtml + '</div>' +
          '<div style="padding:12px 18px;border-radius:12px;border:1px dashed var(--c-border);font-size:20px;line-height:1.35;color:var(--c-muted);">' + esc(d.src) + '</div>' +
        '</div>' +
      '</div>';

    return renderSlideShell({ id: 'S27', legacy: 'K13', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== S28: THANH TỶ TRỌNG NGANG 20% / 80% & VÒNG DONUT ====================
  var S28_DATA = {
    quay_dung: {
      title: { S: 'Tỷ trọng 20% lộ mặt – 80% cảnh đôi tay làm nghề', M: 'Chia 20% xuất hiện mặt và 80% cảnh chèn giúp người mới hết ngại ống kính', L: 'Công thức chia thời lượng 20% / 80% trong một video 60 giây giúp giữ trọn sự gần gũi mà không cần học thuộc kịch bản' },
      lead: { M: 'Bạn chỉ cần nhìn ống kính đúng 12 giây đầu và cuối; 48 giây còn lại nhường cho sản phẩm thật lên tiếng.', L: 'Cách chia tỷ trọng này vừa giúp khách nhận ra mặt người chịu trách nhiệm, vừa giải tỏa hoàn toàn nỗi sợ quên lời.' },
      left: { pct: '20%', sub: '12 GIÂY / CLIP 60S', head: 'Xuất hiện gương mặt ở câu mở và câu kết', m: '3 giây đầu nói thẳng nhận định chính, 9 giây cuối dặn dò nhẹ nhàng để khách nhớ mặt.', l: 'Quay ngay tại bàn làm việc có ánh sáng cửa sổ; chỉ nói 2 câu ngắn nên ai cũng nói trôi chảy ngay lần đầu bấm máy.' },
      right: { pct: '80%', sub: '48 GIÂY / CLIP 60S', head: 'Cảnh đôi tay thao tác & cận cảnh sản phẩm thật', m: 'Chèn 6–8 cảnh Toàn, Trung, Cận đè lên lời giải thích giúp mắt người xem không bị chán.', l: 'Mỗi cảnh giữ tĩnh 5 giây cho thấy rõ chất liệu, dụng cụ và độ tỉ mỉ; nói vấp chỗ nào cắt ghép dưới lớp hình không ai thấy.' }
    },
    xay_kenh: {
      title: { S: 'Tỷ lệ 20% bài mời mua – 80% bài chia sẻ nghề thật', M: 'Giữ nhịp 80% bài cho đi kiến thức thật để 20% bài giới thiệu dịch vụ ra đơn tự nhiên', L: 'Phân bổ nội dung 20% / 80% trên kênh giúp người xem không có cảm giác bị chào mời dồn dập mỗi ngày' },
      lead: { M: 'Kênh đăng bài bán hàng 100% khiến người lạ lướt qua ngay; kênh chỉ chia sẻ 100% thì khách không biết bạn bán gì.', L: 'Cứ 4 bài gỡ vướng thực tế cho khán giả thì cài 1 bài chỉ rõ quy trình nhận làm việc và cách nhắn Zalo đặt lịch.' },
      left: { pct: '20%', sub: '1 TRÊN 5 BÀI ĐĂNG', head: 'Bài nêu rõ dịch vụ, bảng giá & cách đặt lịch', m: 'Nói thẳng cơ sở nhận làm hạng mục nào, giá bao nhiêu và trường hợp nào từ chối nhận.', l: 'Giúp nhóm người xem thầm đã tin tưởng suốt tuần qua biết chính xác đường liên hệ mà không phải ngại ngần hỏi dò.' },
      right: { pct: '80%', sub: '4 TRÊN 5 BÀI ĐĂNG', head: 'Bài giải thích nghề, sửa hiểu nhầm & ca việc thật', m: 'Hướng dẫn khách cách tự kiểm tra chất lượng bằng mắt thường và cách giữ đồ bền tại nhà.', l: 'Tích lũy uy tín đều đặn từng tuần để khi gia đình khách phát sinh nhu cầu, tên cửa hàng bạn bật ra đầu tiên.' }
    },
    kinh_doanh: {
      title: { S: '20% dòng chủ lực tạo ra 80% lợi nhuận ròng cửa hàng', M: 'Tập trung quay sâu 20% dịch vụ mũi nhọn mang về 80% doanh thu ổn định', L: 'Đừng dàn trải quay đủ 30 mặt hàng lặt vặt: dồn 80% thời lượng kênh cho 20% nhóm dịch vụ cốt lõi của cơ sở' },
      lead: { M: 'Quay quá nhiều món vụn vặt làm khách rối mắt và không nhớ nổi thế mạnh riêng của cửa hàng bạn.', L: 'Chọn đúng 2–3 dịch vụ chủ lực mà bạn làm giỏi nhất vùng để kể sâu dưới nhiều góc độ khác nhau suốt cả quý.' },
      left: { pct: '20%', sub: 'NHÓM MŨI NHỌN', head: '2–3 dịch vụ tay nghề cao nhất của cơ sở', m: 'Nhóm việc khách sẵn sàng trả xứng đáng để đổi lấy sự yên tâm và bảo hành dài hạn.', l: 'Ít đầu mục nhưng biên lợi nhuận khỏe, quy trình kiểm soát chất lượng đã vào khuôn nên thợ làm rất chắc tay.' },
      right: { pct: '80%', sub: 'KẾT QUẢ ĐẦU RA', head: 'Đóng góp phần lớn lợi nhuận & tiếng thơm giữ khách', m: 'Khách hài lòng ở dịch vụ mũi nhọn sẽ tự động mua kèm các sản phẩm phụ trợ khác tại quầy.', l: 'Giúp cửa hàng nổi tiếng rõ một chuyên môn cụ thể trong khu vực thay vì nhạt nhòa giống hàng chục điểm bán đại trà.' }
    },
    ai: {
      title: { S: '20% sức người làm gốc – 80% khối lượng thô giao AI', M: 'Phân vai 20% chất liệu con người và 80% tốc độ xử lý máy trong khâu làm bài', L: 'Tỷ trọng phối hợp 20% / 80% giúp chủ cơ sở tiết kiệm hàng chục giờ mỗi tháng mà bài đăng vẫn ấm tình người' },
      lead: { M: 'Đảo ngược tỷ lệ này là hỏng việc: để máy tự bịa 100% thì nhạt, tự gõ tay 100% thì quá sức không duy trì nổi.', L: 'Giữ chặt 20% ở điểm đầu và điểm cuối quy trình để định hướng cho 80% sức kéo tự động ở khúc giữa.' },
      left: { pct: '20%', sub: 'PHẦN VIỆC CHỦ NHÀ', head: 'Kể 3 phút ca việc thật & đọc to duyệt câu cuối', m: 'Đưa con số thật, đồ nghề thật vào đầu bài và tự miệng đọc lại 1 lượt trước khi bấm đăng.', l: 'Đây là phần trải nghiệm xương thịt ngoài đời mà khách hàng tinh ý nhận ra ngay lập tức sau 3 giây đầu tiên.' },
      right: { pct: '80%', sub: 'PHẦN VIỆC HỆ THỐNG AI', head: 'Gỡ băng giọng nói, chia mục, cắt câu thừa & kiểm từ', m: 'Chuyển đoạn nói miệng lộn xộn thành dàn ý 7 câu gọn gàng và lọc sạch các từ sáo rỗng.', l: 'Xử lý toàn bộ phần việc bàn giấy lặp đi lặp lại trong vài chục giây để bạn dành thời gian đứng quầy tiếp khách.' }
    }
  };

  function renderS28(opts) {
    var o = normOpts(opts);
    var d = S28_DATA[o.industry];
    var den = o.density;
    var lDesc = den === 'S' ? '' : (den === 'L' ? d.left.l : d.left.m);
    var rDesc = den === 'S' ? '' : (den === 'L' ? d.right.l : d.right.m);

    var bodyHtml =
      '<div style="display:flex;flex-direction:column;gap:24px;width:100%;">' +
        '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:22px;padding:24px 34px;display:flex;align-items:center;gap:40px;">' +
          '<div style="width:204px;height:204px;position:relative;flex-shrink:0;">' +
            '<svg viewBox="0 0 204 204" style="width:100%;height:100%;display:block;">' +
              '<circle cx="102" cy="102" r="76" fill="none" stroke="var(--c-border)" stroke-width="24" opacity="0.35"/>' +
              '<circle cx="102" cy="102" r="76" fill="none" stroke="var(--c-good)" stroke-width="24" stroke-dasharray="374 478" stroke-dashoffset="-99" transform="rotate(-90 102 102)"/>' +
              '<circle cx="102" cy="102" r="76" fill="none" stroke="var(--c-accent)" stroke-width="24" stroke-dasharray="91 478" stroke-dashoffset="0" transform="rotate(-90 102 102)"/>' +
            '</svg>' +
            '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">' +
              '<span style="font-family:var(--f-anchor);font-size:32px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--c-ink);">20 : 80</span>' +
              '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);">TỶ TRỌNG</span>' +
            '</div>' +
          '</div>' +
          '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;">' +
            '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:16px;">' +
              '<div style="display:flex;align-items:baseline;gap:12px;">' +
                '<span style="font-family:var(--f-anchor);font-size:54px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;color:var(--c-accent);">20%</span>' +
                '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">' + esc(d.left.sub) + '</span>' +
              '</div>' +
              '<div style="display:flex;align-items:baseline;gap:12px;">' +
                '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">' + esc(d.right.sub) + '</span>' +
                '<span style="font-family:var(--f-anchor);font-size:54px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;color:var(--c-good);">80%</span>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:stretch;gap:10px;height:66px;width:100%;">' +
              '<div style="flex:20;background:var(--c-accent);color:#FFFFFF;border-radius:14px;display:flex;align-items:center;justify-content:center;font-family:var(--f-mono);font-size:21px;font-weight:700;font-variant-numeric:tabular-nums;">20% ĐIỂM NEO</div>' +
              '<div style="flex:80;background:var(--c-good);color:#FFFFFF;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:0 28px;font-family:var(--f-mono);font-size:21px;font-weight:700;font-variant-numeric:tabular-nums;"><span>80% PHẦN THÂN CHỨNG MINH VIỆC THẬT</span><span>80 / 100</span></div>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;font-family:var(--f-mono);font-size:20px;font-variant-numeric:tabular-nums;color:var(--c-muted);">' +
              '<span>0%</span><span>▲ Mốc cắt 20%</span><span>50%</span><span>100%</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1.22fr;gap:26px;width:100%;">' +
          '<div style="background:var(--c-accent-soft);border:1.5px solid var(--c-accent);border-left:7px solid var(--c-accent);border-radius:18px;padding:24px 28px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);margin-bottom:8px;">VẾ 20% · ' + esc(d.left.sub) + '</div>' +
            '<h3 style="margin:0;font-size:28px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(d.left.head) + '</h3>' +
            (lDesc ? '<p style="margin:10px 0 0;font-size:22px;line-height:1.42;color:var(--c-muted);">' + esc(lDesc) + '</p>' : '') +
          '</div>' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-left:7px solid var(--c-good);border-radius:18px;padding:24px 28px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-good);margin-bottom:8px;">VẾ 80% · ' + esc(d.right.sub) + '</div>' +
            '<h3 style="margin:0;font-size:28px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(d.right.head) + '</h3>' +
            (rDesc ? '<p style="margin:10px 0 0;font-size:22px;line-height:1.42;color:var(--c-muted);">' + esc(rDesc) + '</p>' : '') +
          '</div>' +
        '</div>' +
      '</div>';

    return renderSlideShell({ id: 'S28', legacy: 'K14', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== S29: BẢNG 3 CHỈ SỐ KPI THỰC CHỨNG ====================
  var S29_DATA = {
    quay_dung: {
      title: { S: '3 chỉ số thay đổi sau khi giữ khung tĩnh và ánh sáng cửa sổ', M: 'Kết quả đo thực tế sau 4 tuần bỏ thói quen lia máy và quay ngược sáng', L: 'Ba chỉ số đối chiếu trên cùng một kênh trước và sau khi áp dụng ánh sáng góc chéo 90° cùng nhịp cắt 5 giây' },
      lead: { M: 'Không đổi điện thoại mới, chỉ sửa cách đặt chân máy và thu tiếng gần miệng hơn.', L: 'Số liệu trung bình 12 bài mới nhất so với mặt bằng 12 bài cũ ngay trên kênh của người làm nghề.' },
      kpis: [
        { label: 'THỜI LƯỢNG XEM HẾT BÀI', ico: 'ico_clock', val: '64%', delta: '↑ +3.2 lần so với nền cũ', base: 'Nền cũ khi lia máy rối mắt: 20%', s: 'Nhờ giữ yên khung 5 giây/cảnh.', m: 'Giữ tĩnh chân máy 5 giây mỗi cảnh giúp người xem không bị mỏi mắt bỏ dở giữa chừng.' },
        { label: 'THỜI GIAN QUAY 1 CLIP', ico: 'ico_cam', val: '25p', delta: '↑ Nhanh gấp 3.4 lần trước đây', base: 'Nền cũ học thuộc cả bài dài: 85 phút', s: 'Nhờ phủ 80% cảnh đôi tay làm.', m: 'Tách riêng phần thu câu ngắn và phần quay 6 cảnh đôi tay làm việc nên không phải quay lại.' },
        { label: 'LƯỢT LƯU MẪU KHUNG HÌNH', ico: 'ico_save', val: '4.8%', delta: '↑ +2.9 lần so với nền cũ', base: 'Nền cũ quay thiếu sáng trong phòng: 1.6%', s: 'Nhờ ánh sáng cửa sổ rõ sản phẩm.', m: 'Ánh sáng xiên cửa sổ làm nổi rõ bề mặt vật liệu thật khiến khách bấm lưu để đối chiếu.' }
      ],
      foot: 'Ghi chú đối chiếu: So sánh trung bình 12 video mới với mặt bằng 12 video liền trước trên cùng tài khoản.'
    },
    xay_kenh: {
      title: { S: '3 chỉ số thực tế khi đổi sang kể chuyện nghề 3 tầng', M: 'Ba tín hiệu tăng rõ nhất khi bỏ lời chào dạo đầu và nói thẳng việc khách lo', L: 'Bảng đối chiếu 3 chỉ số sức khỏe kênh sau 6 tuần chuyển từ đăng bài quảng cáo sang gỡ vướng cho khách' },
      lead: { M: 'Lượt xem tổng có thể không nổ đột biến nhưng chất lượng người ở lại thay đổi hoàn toàn.', L: 'Ba con số dưới đây phản ánh trực tiếp sức mua của nhóm 90% người xem thầm thay vì lượt thích xã giao.' },
      kpis: [
        { label: 'GIỮ CHÂN QUA 3 GIÂY ĐẦU', ico: 'ico_eye', val: '71%', delta: '↑ +2.4 lần so với nền cũ', base: 'Nền cũ mở đầu bằng câu chào dài: 29%', s: 'Nhờ đặt kết luận ngay câu 1.', m: 'Đặt câu trả lời thẳng ngay giây đầu tiên giúp khách biết ngay video này nói đúng việc họ cần.' },
        { label: 'LƯỢT GỬI RIÊNG QUA ZALO', ico: 'ico_send', val: '6.2%', delta: '↑ +3.5 lần so với nền cũ', base: 'Nền cũ chỉ đăng ảnh kèm giá: 1.8%', s: 'Nhờ ví dụ kiểm tra bằng mắt.', m: 'Bài chia sẻ cách tự phân biệt hàng kỹ – hàng ẩu dễ được người xem gửi cho người nhà cùng coi.' },
        { label: 'TIN NHẮN HỎI DỊCH VỤ', ico: 'ico_chat', val: '38 ca', delta: '↑ +3.2 lần / tháng so với cũ', base: 'Nền cũ trung bình tháng trước: 12 ca', s: 'Nhờ ghim rõ hướng dẫn liên hệ.', m: 'Duy trì đều 3 bài mỗi tuần kèm bình luận ghim lịch sự giúp người xem thầm yên tâm nhắn riêng.' }
      ],
      foot: 'Ghi chú đối chiếu: Đo lường trong chu kỳ 30 ngày giữ nhịp 3 bài/tuần so với mặt bằng 30 ngày trước đó.'
    },
    kinh_doanh: {
      title: { S: '3 chỉ số kinh doanh tại cửa hàng sau khi minh bạch trên kênh', M: 'Tác động thật lên doanh thu quầy khi khách đã xem kỹ quy trình làm trước ở nhà', L: 'Ba chỉ số vận hành tại cơ sở thay đổi rõ rệt khi khách mới tìm đến từ kênh chia sẻ việc thật' },
      lead: { M: 'Khi video đã giải thích cặn kẽ từ trước, cuộc trò chuyện tại quầy nhẹ nhàng và nhanh gọn hơn hẳn.', L: 'Đối chiếu sổ theo dõi khách hàng trong 2 tháng sau khi cửa hàng ghim đủ bộ video báo giá và bảo hành.' },
      kpis: [
        { label: 'TỶ LỆ HẸN LỊCH THÀNH CÔNG', ico: 'bdg_check', val: '52%', delta: '↑ +2.6 lần so với khách vãng lai', base: 'Nền cũ từ tin nhắn hỏi giá dạo: 20%', s: 'Nhờ khách đã xem tay nghề trước.', m: 'Khách nhắn Zalo sau khi xem 4–5 video trên kênh đã hiểu rõ chất lượng nên chốt lịch rất gọn.' },
        { label: 'THỜI GIAN TƯ VẤN 1 CA', ico: 'ico_clock', val: '12p', delta: '↑ Rút gọn 2.8 lần so với cũ', base: 'Nền cũ phải giải thích lại từ đầu: 34 phút', s: 'Nhờ gửi sẵn clip mẫu từng gói.', m: 'Gửi đúng video quay cận cảnh 2 gói dịch vụ giúp khách tự chọn nhanh mà không phải nói đi nói lại.' },
        { label: 'ĐƠN TỪ KHÁCH CŨ GIỚI THIỆU', ico: 'ico_user', val: '41%', delta: '↑ +2.3 lần so với quý trước', base: 'Nền cũ khi chưa nhắn hỏi sau 7 ngày: 18%', s: 'Nhờ thói quen hỏi thăm sau 7 ngày.', m: 'Nhắn hỏi thăm thật lòng sau 1 tuần bàn giao kèm link kênh giúp khách cũ dễ giới thiệu cho bạn bè.' }
      ],
      foot: 'Ghi chú đối chiếu: Tổng hợp từ sổ theo dõi đơn hàng tại quầy trong 60 ngày vận hành đều đặn.'
    },
    ai: {
      title: { S: '3 chỉ số năng suất khi dùng AI từ bản ghi âm giọng thật', M: 'Đo lường thực tế thời gian và độ ổn định khi phối hợp ghi âm 3 phút với AI', L: 'Ba chỉ số đối chiếu trước và sau khi áp dụng quy trình ghi âm chuyện thật kết hợp bộ lọc từ của AI' },
      lead: { M: 'Mục tiêu lớn nhất của hệ thống không phải viết hộ lời sáo rỗng, mà là trả lại thời gian làm nghề cho bạn.', L: 'Số liệu ghi nhận sau 4 tuần chuyển từ tự ngồi gõ bàn phím sang kể miệng 3 phút rồi duyệt lại bản nháp.' },
      kpis: [
        { label: 'THỜI GIAN SOẠN XONG 1 BÀI', ico: 'ico_clock', val: '10p', delta: '↑ Nhanh gấp 4.5 lần tự gõ tay', base: 'Nền cũ ngồi nhìn màn hình trắng: 45 phút', s: 'Nhờ ghi âm 3 phút chuyện thật.', m: 'Chỉ mất 3 phút kể miệng ca việc thật và 2 phút đọc to gọt chữ thay vì ngồi gõ từng dòng.' },
        { label: 'SỐ BÀI ĐỀU ĐẶN MỖI THÁNG', ico: 'ico_script', val: '14 bài', delta: '↑ +3.5 lần so với nền cũ', base: 'Nền cũ bận khách là bỏ bẵng kênh: 4 bài', s: 'Nhờ giảm sức ì lúc bắt đầu viết.', m: 'Làm nhàn nên chủ cơ sở giữ đều nhịp 3–4 bài mỗi tuần ngay cả trong mùa cao điểm đông khách.' },
        { label: 'TỶ LỆ CHỮ PHẢI SỬA LẠI', ico: 'ico_ai', val: '8%', delta: '↑ Giảm 4.2 lần lỗi từ sáo rỗng', base: 'Nền cũ khi chưa khóa sổ từ tránh: 34%', s: 'Nhờ nạp sẵn 15 bài mẫu gốc.', m: 'Khóa sẵn danh sách từ cấm và nạp mẫu giọng thật giúp bản nháp đầu tiên gần khớp ngay lời nói ngoài đời.' }
      ],
      foot: 'Ghi chú đối chiếu: So sánh trung bình tuần thứ 4 sau khi nạp kho mẫu giọng gốc với tuần đầu tự viết thủ công.'
    }
  };

  function renderS29(opts) {
    var o = normOpts(opts);
    var d = S29_DATA[o.industry];
    var den = o.density;

    var cards = d.kpis.map(function (k, idx) {
      var reason = den === 'S' ? k.s : k.m;
      return (
        '<div style="background:var(--c-surface);border:' + (idx === 0 ? '2px solid var(--c-accent)' : '1.5px solid var(--c-border)') + ';border-radius:22px;padding:30px 30px 26px;display:flex;flex-direction:column;justify-content:space-between;gap:20px;box-sizing:border-box;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">' + esc(k.label) + '</span>' +
            '<span style="width:40px;height:40px;color:var(--c-accent);flex-shrink:0;">' + kit(k.ico, '', 2.8) + '</span>' +
          '</div>' +
          '<div style="margin:6px 0;">' +
            '<div style="font-family:var(--f-anchor);font-size:76px;font-weight:700;line-height:1.02;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;color:var(--c-ink);">' + esc(k.val) + '</div>' +
            '<div style="margin-top:16px;display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:rgba(16,185,129,0.14);border:1.5px solid var(--c-good);color:var(--c-good);font-family:var(--f-mono);font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;">' +
              esc(k.delta) +
            '</div>' +
          '</div>' +
          '<div style="padding-top:18px;border-top:1.5px solid var(--c-border);display:flex;flex-direction:column;gap:8px;">' +
            '<p style="margin:0;font-size:22px;line-height:1.42;color:var(--c-ink);font-weight:500;">' + esc(reason) + '</p>' +
            (den === 'L' ? '<div style="font-family:var(--f-mono);font-size:20px;font-variant-numeric:tabular-nums;color:var(--c-muted);">' + esc(k.base) + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');

    var bodyHtml = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:28px;width:100%;align-items:stretch;">' + cards + '</div>';
    var footHtml = den === 'S' ? '' : (
      '<div style="padding:14px 22px;border-radius:14px;border:1px dashed var(--c-border);font-family:var(--f-mono);font-size:20px;color:var(--c-muted);">' +
        esc(d.foot) +
      '</div>'
    );

    return renderSlideShell({ id: 'S29', legacy: 'Mới bổ sung', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml, footHtml: footHtml });
  }

  // ==================== S30: HỒ SƠ CASE STUDY HỌC VIÊN THỰC TẾ ====================
  var S30_DATA = {
    quay_dung: {
      title: { S: 'Hồ sơ thực tế: Chị Lan – Cơ sở rèm vải may đo tại Hà Nội', M: 'Hồ sơ sửa khung hình sau 6 tuần của cơ sở rèm vải may đo gia đình', L: 'Từ quay lia máy tối mặt sang 25 phút mỗi clip sáng rõ: Hồ sơ thực tế sau 6 tuần tại cơ sở rèm vải may đo' },
      lead: { M: 'Giữ nguyên chiếc điện thoại đang dùng, chỉ đổi góc đứng cạnh cửa sổ và cách lấy 3 cỡ cảnh.', L: 'Bằng chứng thực tế cho thấy người làm nghề bận rộn không cần mua máy ảnh phức tạp vẫn ra khung hình thuyết phục.' },
      who: 'Chị Lan · 38 tuổi · Chủ cơ sở rèm vải may đo',
      meta: 'HÀ NỘI · ÁP DỤNG ĐỀU 6 TUẦN · 18 VIDEO',
      handle: '@remvai.chilan.maydo',
      bio: 'May đo rèm vải hai lớp chống nắng · Đo tận nhà & bảo hành đường may 3 năm.',
      pins: [
        { tag: 'GHIM 01', t: 'Cách soi thớ vải cản nắng thật', v: '14.2K xem · 620 lưu' },
        { tag: 'GHIM 02', t: '3 lỗi treo thanh rèm hay xệ', v: '9.8K xem · 410 lưu' },
        { tag: 'GHIM 03', t: 'Bàn giao bộ rèm căn 2 ngủ', v: '7.4K xem · 290 lưu' }
      ],
      beforeNum: '90p / bài',
      beforeTxt: 'Đứng giữa phòng ngược sáng, vừa đi vừa lia máy làm khách xem chóng mặt lướt qua.',
      afterNum: '25p / bài',
      afterDelta: '↑ Thời lượng xem hết tăng 2.8 lần',
      afterTxt: 'Khung sáng rõ từng thớ vải, tuần đều đặn 3 clip nhẹ nhàng không phải quay đi quay lại.',
      habits: [
        { s: 'Đặt cố định chân máy cạnh cửa sổ mẫu vải.', m: 'Để sẵn 1 chân máy cố định ngay bàn mẫu vải cạnh cửa sổ, bật máy là đúng góc sáng ngay.', l: 'Đánh dấu sẵn vị trí đặt chân máy góc chéo 90° cạnh cửa sổ lớn của cửa hàng để mỗi lần quay không mất công chỉnh lại.' },
        { s: 'Quay 6 cảnh đôi tay vuốt vải giữ tĩnh 5 giây.', m: 'Mỗi khi kiểm hàng cho khách thì bấm quay luôn 6 cảnh cận đường kim mũi chỉ, giữ yên 5 giây.', l: 'Tận dụng chính lúc kiểm tra đường may trước khi giao hàng để quay sẵn kho cảnh cận, ghép đè lên lời nói trong 10 phút.' }
      ]
    },
    xay_kenh: {
      title: { S: 'Hồ sơ thực tế: Anh Minh – Dịch vụ sửa đồng hồ cơ lâu năm', M: 'Hồ sơ kênh nghề ít bình luận ồn ào nhưng đều khách gửi đồng hồ về sửa', L: 'Từ đăng ảnh vắng tương tác sang 28 khách nhắn Zalo mỗi tháng: Hồ sơ kênh sửa đồng hồ cơ thực tế' },
      lead: { M: 'Bỏ hẳn nhạc xu hướng ồn ào, chỉ thu tiếng lách cách đồ nghề và trả lời câu hỏi thật của khách.', L: 'Khi kênh nói đúng thứ người chơi đồng hồ đang lo lắng, nhóm 90% xem thầm tự khắc gửi tin nhắn riêng.' },
      who: 'Anh Minh · 44 tuổi · Thợ sửa đồng hồ cơ 15 năm',
      meta: 'HẢI PHÒNG · ÁP DỤNG ĐỀU 8 TUẦN · 24 VIDEO',
      handle: '@minh.donghoco.15nam',
      bio: 'Lau dầu & căn chỉnh đồng hồ cơ · Báo rõ tình trạng máy trước khi mở nắp.',
      pins: [
        { tag: 'GHIM 01', t: 'Khi nào thật sự cần lau dầu?', v: '22.5K xem · 1.1K lưu' },
        { tag: 'GHIM 02', t: 'Soi gioăng chống nước bị lão hóa', v: '16.1K xem · 840 lưu' },
        { tag: 'GHIM 03', t: 'Bảng giá lau dầu niêm yết rõ', v: '11.3K xem · 530 lưu' }
      ],
      beforeNum: '3 khách / tháng',
      beforeTxt: 'Chỉ chụp ảnh mặt đồng hồ đăng kèm số điện thoại, lượt xem lẹt đẹt vài trăm người quen.',
      afterNum: '28 khách / tháng',
      afterDelta: '↑ Tăng +9.3 lần tin nhắn gửi máy thật',
      afterTxt: 'Khách từ tỉnh xa tin tưởng đóng gói gửi đồng hồ về sửa vì thấy rõ quy trình làm cẩn thận.',
      habits: [
        { s: 'Mỗi ngày ghi lại 1 câu khách hỏi vào sổ.', m: 'Khách đến quầy hỏi câu gì hay thì ghi ngay 1 dòng vào sổ tay làm câu mở đầu cho bài hôm sau.', l: 'Đặt cuốn sổ nhỏ ngay cạnh khay đồ nghề; cứ nghe khách lăn tăn chuyện nhiễm từ hay vào nước là ghi lại nguyên câu.' },
        { s: 'Mở bài bằng câu trả lời thẳng trong 3 giây.', m: 'Bỏ toàn bộ lời chào rườm rà, vừa đặt kính lúp lên mắt vừa nói ngay kết luận ở giây đầu tiên.', l: 'Giữ đúng một kiểu mở đầu mộc mạc: cầm chiếc đồng hồ thật chỉ thẳng vào bộ phận hỏng và giải thích như nói với bạn già.' }
      ]
    },
    kinh_doanh: {
      title: { S: 'Hồ sơ thực tế: Vợ chồng anh Tuấn – Cơ sở tủ bếp gỗ công nghiệp', M: 'Hồ sơ thoát cảnh đua giảm giá nhờ quay rõ mặt cắt vật liệu và bảo hành', L: 'Giữ vững biên lợi nhuận và tăng tỷ lệ chốt tại quầy: Hồ sơ thực tế cơ sở thi công tủ bếp gia đình' },
      lead: { M: 'Cho khách thấy phần cốt gỗ chống ẩm và phụ kiện inox bên trong trước khi khách hỏi tới bảng giá.', L: 'Khi sự đàng hoàng được chứng minh trước trên kênh, khách tìm đến quầy đã có sẵn niềm tin rất lớn.' },
      who: 'Anh Tuấn · 41 tuổi · Đơn vị thi công nội thất bếp',
      meta: 'ĐÀ NẴNG · ÁP DỤNG ĐỀU 10 TUẦN · 30 VIDEO',
      handle: '@tubep.anhtuan.thicong',
      bio: 'Thi công tủ bếp căn hộ · Cam kết đúng mã ván chống ẩm ghi trên hợp đồng.',
      pins: [
        { tag: 'GHIM 01', t: 'Đặt 2 tấm cốt gỗ ngâm nước thật', v: '31.0K xem · 1.9K lưu' },
        { tag: 'GHIM 02', t: 'Cách tính mét dài không phát sinh', v: '19.4K xem · 1.2K lưu' },
        { tag: 'GHIM 03', t: 'Kiểm tra khoang chậu rửa sau 2 năm', v: '12.7K xem · 670 lưu' }
      ],
      beforeNum: '18% chốt hẹn',
      beforeTxt: 'Nhận nhiều tin nhắn dò giá từng mét rồi im lặng vì khách đánh đồng với hàng gia công ẩu.',
      afterNum: '54% chốt hẹn',
      afterDelta: '↑ Tăng gấp 3.0 lần tỷ lệ ký hợp đồng',
      afterTxt: 'Khách gửi sẵn mặt bằng căn hộ qua Zalo nhờ lên phương án, không còn kỳ kèo bớt xén từng đồng.',
      habits: [
        { s: 'Gửi trước 2 clip báo giá & mặt cắt vật liệu.', m: 'Trước ngày đi khảo sát nhà khách, gửi qua Zalo 2 video quay rõ mẫu ván và cách tính chi phí.', l: 'Giúp cả hai vợ chồng khách xem cùng ở nhà và thống nhất ngân sách trước nên buổi gặp trực tiếp chốt rất êm.' },
        { s: 'Nhắn hỏi thăm độ êm cánh tủ sau 7 ngày lắp.', m: 'Đúng 1 tuần sau khi bàn giao bếp, chủ động nhắn hỏi khách dùng có cần chỉnh lại khe cánh nào không.', l: 'Thói quen nhỏ mất 2 phút mỗi tuần này mang về gần một nửa lượng hợp đồng mới từ lời giới thiệu hàng xóm cùng tòa.' }
      ]
    },
    ai: {
      title: { S: 'Hồ sơ thực tế: Chị Hạnh – Phòng khám nha khoa gia đình', M: 'Hồ sơ giảm 75% giờ ngồi viết bài nhờ quy trình ghi âm 3 phút kết hợp AI', L: 'Bận lịch khám từ sáng đến tối vẫn đều 3 bài chất lượng mỗi tuần: Hồ sơ ứng dụng AI tại phòng khám' },
      lead: { M: 'Bác sĩ không còn phải thức khuya gõ bài mà vẫn giữ nguyên giọng dặn dò ân cần của người làm nghề.', L: 'Kết hợp 3 phút ghi âm giữa giờ nghỉ trưa với bộ khung lọc từ giúp nội dung vừa chuẩn chuyên môn vừa dễ hiểu.' },
      who: 'Bác sĩ Hạnh · 39 tuổi · Nha khoa chăm sóc gia đình',
      meta: 'TP.HCM · ÁP DỤNG ĐỀU 6 TUẦN · 19 VIDEO',
      handle: '@bs.hanh.nhakhoagiadinh',
      bio: 'Chăm sóc răng trẻ em & người lớn tuổi · Giải thích dễ hiểu, giữ răng thật tối đa.',
      pins: [
        { tag: 'GHIM 01', t: 'Đau ê khi uống nước lạnh báo gì?', v: '26.4K xem · 1.4K lưu' },
        { tag: 'GHIM 02', t: 'Có nên bọc sứ khi răng đang khỏe?', v: '34.8K xem · 2.1K lưu' },
        { tag: 'GHIM 03', t: 'Cách tập cho bé 5 tuổi hết sợ khám', v: '15.2K xem · 780 lưu' }
      ],
      beforeNum: '3 bài / tháng',
      beforeTxt: 'Thuê người ngoài viết hộ thì sai chất giọng y khoa, tự ngồi viết thì bận bệnh nhân nên bỏ dở.',
      afterNum: '13 bài / tháng',
      afterDelta: '↑ Đều gấp 4.3 lần, tiết kiệm 12 giờ/tháng',
      afterTxt: 'Bệnh nhân cũ đọc bài nhận ra ngay cách dặn dò quen thuộc của bác sĩ và gửi cho người nhà.',
      habits: [
        { s: 'Nghỉ trưa bấm ghi âm 3 phút ca tư vấn sáng.', m: 'Cuối ca sáng dành đúng 3 phút ghi âm lại câu hỏi bệnh nhân vừa thắc mắc bằng ngôn ngữ đời thường.', l: 'Không dùng thuật ngữ y khoa khó nhớ, bác sĩ kể lại bằng ví dụ sinh hoạt hằng ngày để trợ lý đưa vào khung AI.' },
        { s: 'Đọc thành tiếng 2 phút trước giờ về chiều.', m: 'Cuối giờ chiều cầm tờ nháp 7 câu đọc to một lượt, sửa lại vài chữ cho đúng giọng rồi bấm quay 10 phút.', l: 'Khâu tự miệng đọc duyệt 2 phút đảm bảo không bao giờ lọt câu chữ sáo rỗng hay lời hù dọa gây lo lắng cho người xem.' }
      ]
    }
  };

  function renderS30(opts) {
    var o = normOpts(opts);
    var d = S30_DATA[o.industry];
    var den = o.density;

    var pinCards = d.pins.map(function (p) {
      return (
        '<div style="background:var(--c-bg);border:1.5px solid var(--c-border);border-radius:14px;padding:14px 12px;display:flex;flex-direction:column;justify-content:space-between;min-height:178px;box-sizing:border-box;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">' + esc(p.tag) + '</span>' +
            '<span style="width:22px;height:28px;color:var(--c-muted);">' + kit('frm_916', '', 2.6) + '</span>' +
          '</div>' +
          '<div style="font-size:20px;font-weight:700;line-height:1.3;color:var(--c-ink);margin:10px 0;">' + esc(p.t) + '</div>' +
          '<div style="font-family:var(--f-mono);font-size:20px;font-variant-numeric:tabular-nums;color:var(--c-good);font-weight:600;">' + esc(p.v) + '</div>' +
        '</div>'
      );
    }).join('');

    var habitCards = d.habits.map(function (hb, idx) {
      var hText = den === 'S' ? hb.s : (den === 'L' ? hb.l : hb.m);
      return (
        '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:16px;padding:18px 22px;display:flex;align-items:flex-start;gap:16px;">' +
          '<span style="width:36px;height:36px;color:var(--c-good);flex-shrink:0;margin-top:2px;">' + kit('bdg_check', '', 3) + '</span>' +
          '<div style="min-width:0;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);margin-bottom:4px;">VIỆC DUY TRÌ 0' + (idx + 1) + '</div>' +
            '<p style="margin:0;font-size:21px;line-height:1.4;color:var(--c-ink);">' + esc(hText) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var bodyHtml =
      '<div style="display:grid;grid-template-columns:656px 1fr;gap:32px;align-items:stretch;width:100%;">' +
        '<div style="display:flex;flex-direction:column;justify-content:space-between;gap:18px;">' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:20px 24px;display:flex;align-items:center;gap:18px;">' +
            '<div style="width:60px;height:60px;border-radius:50%;background:var(--c-accent-soft);border:2px solid var(--c-accent);display:flex;align-items:center;justify-content:center;color:var(--c-accent);padding:10px;box-sizing:border-box;flex-shrink:0;">' + kit('ico_user', '', 2.8) + '</div>' +
            '<div style="min-width:0;">' +
              '<h3 style="margin:0;font-size:26px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(d.who) + '</h3>' +
              '<div style="margin-top:6px;font-family:var(--f-mono);font-size:20px;color:var(--c-muted);font-variant-numeric:tabular-nums;">' + esc(d.meta) + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="flex:1;background:var(--c-surface);border:2px solid var(--c-border);border-radius:22px;padding:20px 22px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1.5px solid var(--c-border);">' +
              '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-ink);">' + esc(d.handle) + '</span>' +
              '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);">MÔ PHỎNG KÊNH THỰC TẾ</span>' +
            '</div>' +
            (den === 'S' ? '' : '<p style="margin:0;font-size:21px;line-height:1.38;color:var(--c-muted);">' + esc(d.bio) + '</p>') +
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">' + pinCards + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;justify-content:space-between;gap:18px;">' +
          '<div style="display:flex;align-items:stretch;gap:14px;">' +
            '<div style="flex:1;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:20px 22px;display:flex;flex-direction:column;justify-content:space-between;">' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">TRƯỚC KHI SỬA (NỀN CŨ)</div>' +
              '<div style="margin:10px 0;font-family:var(--f-anchor);font-size:42px;font-weight:700;line-height:1.05;font-variant-numeric:tabular-nums;color:var(--c-muted);">' + esc(d.beforeNum) + '</div>' +
              (den === 'S' ? '' : '<p style="margin:0;font-size:20px;line-height:1.38;color:var(--c-muted);">' + esc(d.beforeTxt) + '</p>') +
            '</div>' +
            '<div style="width:72px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:var(--c-accent);">' + kit('bdg_bridge', '', 2.8) + '</div>' +
            '<div style="flex:1.18;background:var(--c-accent-soft);border:2.5px solid var(--c-good);border-radius:20px;padding:20px 22px;display:flex;flex-direction:column;justify-content:space-between;">' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-good);">SAU KHI LÀM ĐỀU</div>' +
              '<div style="margin:8px 0 6px;font-family:var(--f-anchor);font-size:46px;font-weight:700;line-height:1.05;font-variant-numeric:tabular-nums;color:var(--c-ink);">' + esc(d.afterNum) + '</div>' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--c-good);margin-bottom:6px;">' + esc(d.afterDelta) + '</div>' +
              (den === 'S' ? '' : '<p style="margin:0;font-size:20px;line-height:1.38;color:var(--c-ink);">' + esc(d.afterTxt) + '</p>') +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">2 VIỆC LÀM CỤ THỂ GIỮ ĐƯỢC LÂU DÀI</div>' +
            habitCards +
          '</div>' +
        '</div>' +
      '</div>';

    return renderSlideShell({ id: 'S30', legacy: 'Mới bổ sung', density: den, industry: o.industry, raw: o.raw, title: d.title, lead: d.lead, bodyHtml: bodyHtml });
  }

  // ==================== ĐĂNG KÝ 4 KHUNG D6 (S27..S30) ====================
  var D6_FRAMES = [
    {
      id: 'S27',
      slug: 'S27_luoi_100_cham',
      category: 'D6',
      name: 'Lưới 100 chấm tỷ lệ 90–9–1 người xem',
      legacy: 'K13',
      use_when: 'Chứng minh trực quan cơ cấu bất đối xứng trong 100 người xem (90 xem thầm · 9 lưu/gửi Zalo · 1 nhắn mua) kèm nguồn đối chiếu.',
      avoid_when: 'Số liệu không quy được về tổng 100% hoặc đang so sánh hơn kém giữa 2 gói dịch vụ.',
      routing: {
        intent: 'Bằng chứng',
        so_muc: '3 nhóm tỷ lệ (90–9–1)',
        so_tu: 'S / M / L (20–125 từ)',
        co_anh_so: 'Có số liệu % + Lưới 10×10 chấm SVG'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề lưới tỷ lệ', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'cards', label: '3 thẻ số liệu 90% – 9% – 1%', max_words: { S: 15, M: 48, L: 90 } },
        { name: 'src', label: 'Dòng nguồn ghi chú nhỏ', max_words: { S: 16, M: 20, L: 24 } }
      ],
      render: renderS27
    },
    {
      id: 'S28',
      slug: 'S28_thanh_ty_trong',
      category: 'D6',
      name: 'Thanh tỷ trọng ngang 20/80 và vòng tròn đối chiếu',
      legacy: 'K14',
      use_when: 'Đối chiếu tỷ trọng bất đối xứng 20% / 80% (như 20% xuất hiện mặt – 80% cảnh làm nghề) bằng cả vòng Donut lẫn thanh ngang.',
      avoid_when: 'Có từ 4 nhóm tỷ trọng nhỏ lẻ trở lên gây vụn thanh ngang và khó đọc từ cuối hội trường.',
      routing: {
        intent: 'Bằng chứng',
        so_muc: '2 vế tỷ trọng (20/80)',
        so_tu: 'S / M / L (20–125 từ)',
        co_anh_so: 'Có số liệu % + Thanh 20/80 & Donut SVG'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề tỷ trọng 20/80', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'pair', label: '2 thẻ giải nghĩa đối trọng 20% và 80%', max_words: { S: 14, M: 46, L: 88 } }
      ],
      render: renderS28
    },
    {
      id: 'S29',
      slug: 'S29_bang_kpi_tang_truong',
      category: 'D6',
      name: 'Bảng 3 chỉ số KPI thực chứng so với nền cũ',
      legacy: 'Mới bổ sung',
      use_when: 'Đặt 3 con số kết quả lớn 76px kèm nhãn tăng so với mặt bằng cũ và 1 dòng giải thích nguyên nhân trực tiếp.',
      avoid_when: 'Chỉ có 1 con số duy nhất (nên dùng khung Số neo khổng lồ ở D2) hoặc chưa có số mặt bằng cũ để đối chiếu.',
      routing: {
        intent: 'Bằng chứng',
        so_muc: '3 chỉ số kết quả',
        so_tu: 'S / M / L (20–128 từ)',
        co_anh_so: 'Có số liệu % + Nhãn tăng so với nền cũ'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề bảng 3 chỉ số', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'kpis', label: '3 thẻ KPI (số 76px, mức tăng, nguyên nhân)', max_words: { S: 16, M: 52, L: 96 } }
      ],
      render: renderS29
    },
    {
      id: 'S30',
      slug: 'S30_case_study_hoc_vien',
      category: 'D6',
      name: 'Hồ sơ học viên thực tế trước và sau khi sửa kênh',
      legacy: 'Mới bổ sung',
      use_when: 'Kể 1 câu chuyện người thật việc thật gồm thông tin nghề, mô phỏng kênh, số Trước → Sau so với nền cũ và 2 việc duy trì lâu dài.',
      avoid_when: 'Ví dụ giả định chung chung không có nghề nghiệp cụ thể hoặc thổi phồng kết quả thiếu nền đối chiếu.',
      routing: {
        intent: 'Bằng chứng',
        so_muc: '1 hồ sơ Trước → Sau + 2 việc duy trì',
        so_tu: 'S / M / L (24–132 từ)',
        co_anh_so: 'Có số liệu + Khung mô phỏng kênh 9:16'
      },
      fields: [
        { name: 'heading', label: 'Tiêu đề hồ sơ thực tế', max_words: { S: 10, M: 16, L: 22 } },
        { name: 'profile', label: 'Thông tin nghề & 3 bài ghim mô phỏng kênh', max_words: { S: 16, M: 32, L: 44 } },
        { name: 'compare', label: 'Đối chiếu Trước → Sau & 2 việc duy trì', max_words: { S: 16, M: 46, L: 72 } }
      ],
      render: renderS30
    }
  ];

  if (typeof window.registerSlideFrames === 'function') {
    window.registerSlideFrames(D6_FRAMES);
  }
})();
