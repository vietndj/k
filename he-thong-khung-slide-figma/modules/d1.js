// Danh mục D1 (S01..S06): Điều hướng & Phân cấp Danh mục (Cấp 1 → Cấp 2 → Cấp 3)
(function () {
  'use strict';

  function norm(opts) {
    var o = opts || {};
    return {
      density: o.density || 'M',
      theme: o.theme || 'light',
      industry: o.industry || 'quay_dung',
      state: o.state || 'normal'
    };
  }

  function kit(id, w, h, color) {
    var raw = window.getKitSvg ? window.getKitSvg(id, 'kit-svg') : '';
    if (!raw) return '';
    var st = 'width:' + w + 'px;height:' + (h || w) + 'px;display:block;flex-shrink:0;' + (color ? 'color:' + color + ';' : '');
    return raw.replace('<svg ', '<svg width="' + w + '" height="' + (h || w) + '" style="' + st + '" ');
  }

  function pick(map, ind) {
    return map[ind] || map.quay_dung;
  }

  var S01_DATA = {
    quay_dung: {
      num: '06', unit: 'QUY TẮC KHUNG', tag: 'ĐÀO TẠO QUAY DỰNG TẠI BÀN',
      v1: 'Quay bằng điện thoại,', v2: 'Giữ người xem ở khung đầu',
      subS: 'Bố cục sạch ngay tại bàn làm việc.',
      subM: 'Sáu nguyên tắc đặt máy, đón sáng cửa sổ và giữ nhịp cảnh tĩnh để người xem nhìn rõ tay nghề ngay từ ba giây đầu.',
      subL: 'Sáu nguyên tắc đặt máy, đón sáng tự nhiên và giữ nhịp cảnh tĩnh giúp chủ cơ sở tự quay tại chỗ làm mà hình vẫn sạch, rõ mặt và đáng tin.',
      goals: ['Đặt máy ngang tầm mắt không méo góc', 'Đón ánh sáng cửa sổ chéo 45 độ dịu mắt', 'Cắt gọn cảnh thừa giữ nhịp xem liền mạch'],
      foot: 'Nguyễn Việt · Học phần Quay dựng thực tế'
    },
    xay_kenh: {
      num: '90', unit: 'PHẦN TRĂM XEM THẦM', tag: 'XÂY KÊNH CHO NGƯỜI LÀM NGHỀ',
      v1: 'Khách có tiền luôn xem thầm,', v2: 'Làm kênh cho người mua thật',
      subS: 'Nói chuyện nghề thật để khách tự tìm đến.',
      subM: 'Cách xây dựng nội dung đều đặn từ những ca làm việc hàng ngày để nhóm khách kỹ tính âm thầm theo dõi rồi nhắn Zalo đặt lịch.',
      subL: 'Cách ghi lại công việc hàng ngày bằng giọng kể bình tĩnh, không chạy theo trào lưu ồn ào, giúp người xem thầm đủ tin tưởng trước khi nhắn hỏi mua.',
      goals: ['Hiểu thói quen quan sát của khách mua thật', 'Chọn chủ đề từ câu hỏi khách hay thắc mắc', 'Duy trì nhịp đăng đều hai đến ba bài mỗi tuần'],
      foot: 'Nguyễn Việt · Học phần Xây kênh người thật việc thật'
    },
    kinh_doanh: {
      num: '03', unit: 'BƯỚC GÂY DỰNG LÒNG TIN', tag: 'BÁN HÀNG MINH BẠCH',
      v1: 'Trước khi báo giá dịch vụ,', v2: 'Cho khách thấy rõ việc làm',
      subS: 'Minh bạch từng hạng mục từ câu đầu.',
      subM: 'Ba bước trình bày hạng mục công việc, giới hạn gói và kết quả thật để khách yên tâm gật đầu.',
      subL: 'Ba bước giải thích rõ nguyên vật liệu, thời gian hoàn thiện và phạm vi bảo hành giúp cuộc trò chuyện tư vấn nhẹ nhàng, giữ thể diện cho cả đôi bên.',
      goals: ['Nói rõ phạm vi làm và phần không nhận làm', 'Cho xem bằng chứng việc thật đã bàn giao', 'Báo giá gãy gọn kèm mốc thời gian cụ thể'],
      foot: 'Nguyễn Việt · Học phần Tư vấn & Chăm sóc khách hàng'
    },
    ai: {
      num: '15', unit: 'PHÚT SOẠN BÀI MỖI NGÀY', tag: 'ỨNG DỤNG TRỢ LÝ MÁY VÀO VIỆC THẬT',
      v1: 'Ghi âm lời nói tự nhiên,', v2: 'Để máy nháp sẵn dàn bài',
      subS: 'Giữ nguyên giọng thật, bớt nửa giờ ngồi gõ.',
      subM: 'Cách thu âm năm phút kể chuyện nghề sau ca làm rồi giao trợ lý máy lọc ý, chia đoạn để có ngay bài viết đúng giọng của mình.',
      subL: 'Cách kết hợp ghi âm giọng nói tự nhiên với bộ câu lệnh lọc ý rõ ràng để máy làm phần việc nháp thô, còn người làm nghề giữ trọn chất liệu đời thực.',
      goals: ['Ghi âm thô câu chuyện vừa gặp trong ngày', 'Giao máy tách ý chính và giữ từ ngữ quen miệng', 'Đọc soát lại năm phút trước khi đăng bài'],
      foot: 'Nguyễn Việt · Học phần Ứng dụng AI gọn nhẹ'
    }
  };

  var S01 = {
    id: 'S01',
    slug: 'S01_bia_so_neo',
    category: 'D1',
    name: 'Bìa chính số neo tràn viền',
    legacy: 'K01 · Slide 85',
    use_when: 'Mở đầu buổi học hoặc tài liệu chính cần một con số chủ đạo neo ngay vào trí nhớ.',
    avoid_when: 'Chủ đề mở đầu không gắn với con số cụ thể hoặc dùng để chia mục nhỏ bên trong bài.',
    routing: { intent: 'Điều hướng', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Có số liệu %' },
    fields: [
      { name: 'anchor_num', label: 'Số neo tràn viền trái', max_words: { S: 2, M: 3, L: 4 } },
      { name: 'duet_title', label: 'Tiêu đề song tấu 2 vế', max_words: { S: 12, M: 14, L: 16 } },
      { name: 'subtitle', label: 'Phụ đề & mục tiêu đầu ra', max_words: { S: 8, M: 35, L: 75 } },
      { name: 'speaker_footer', label: 'Chân trang diễn giả', max_words: { S: 4, M: 10, L: 14 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S01_DATA, o.industry);
      var sub = o.density === 'S' ? d.subS : (o.density === 'L' ? d.subL : d.subM);
      var goalsHtml = '';
      if (o.density === 'L') {
        goalsHtml = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:34px;">' +
          d.goals.map(function (g, i) {
            return '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:16px;padding:20px 22px;">' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-accent);margin-bottom:8px;">MỤC TIÊU 0' + (i + 1) + '</div>' +
              '<div style="font-size:22px;line-height:1.4;color:var(--c-ink);font-weight:500;">' + g + '</div></div>';
          }).join('') + '</div>';
      }
      var topBadge = o.density === 'S' ? '' :
        '<div style="display:inline-flex;align-items:center;gap:12px;padding:10px 20px;border-radius:999px;background:var(--c-accent-soft);color:var(--c-accent);font-family:var(--f-mono);font-size:21px;font-weight:600;letter-spacing:0.06em;align-self:flex-start;">' +
        '<span style="width:10px;height:10px;border-radius:50%;background:var(--c-accent);"></span>' + d.tag + '</div>';

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;align-items:stretch;">' +
        '<div style="width:650px;flex-shrink:0;position:relative;display:flex;flex-direction:column;justify-content:center;padding:72px 28px 72px 0;overflow:hidden;">' +
          (o.density === 'S' ? '' : '<div style="padding-left:88px;font-family:var(--f-mono);font-size:22px;font-weight:600;letter-spacing:0.12em;color:var(--c-muted);margin-bottom:18px;">' + d.unit + '</div>') +
          '<div style="font-family:var(--f-anchor);font-size:480px;font-weight:800;line-height:0.82;letter-spacing:-0.04em;color:var(--c-accent);margin-left:-34px;user-select:none;">' + d.num + '</div>' +
        '</div>' +
        '<div style="width:2px;margin:84px 0;background:var(--c-border);position:relative;flex-shrink:0;">' +
          '<div style="position:absolute;top:0;left:-1px;width:4px;height:120px;background:var(--c-accent);border-radius:4px;"></div>' +
        '</div>' +
        '<div style="flex:1;padding:84px 112px 76px 76px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
          '<div>' + topBadge + '</div>' +
          '<div style="margin:auto 0;">' +
            '<div style="font-family:var(--f-disp);font-style:italic;font-weight:600;font-size:64px;line-height:1.15;color:var(--c-muted);">' + d.v1 + '</div>' +
            '<div style="font-family:var(--f-body);font-weight:800;font-size:74px;line-height:1.12;color:var(--c-ink);margin-top:10px;letter-spacing:-0.02em;">' + d.v2 + '</div>' +
            '<div style="font-size:26px;line-height:1.5;color:var(--c-muted);margin-top:28px;max-width:980px;">' + sub + '</div>' +
            goalsHtml +
          '</div>' +
          '<div style="padding-top:24px;border-top:1.5px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;font-size:22px;color:var(--c-muted);">' +
            '<span style="font-weight:600;color:var(--c-ink);">' + (o.density === 'S' ? 'Nguyễn Việt' : d.foot) + '</span>' +
            (o.density === 'S' ? '' : '<span style="font-family:var(--f-mono);font-size:20px;">KHUNG BÌA S01 · 1920×1080</span>') +
          '</div>' +
        '</div>' +
      '</div>';
    }
  };

  var S02_DATA = {
    quay_dung: {
      num: '01', badge: 'BUỔI MỞ ĐẦU', leftFoot: 'Thực hành ngay tại bàn',
      l1: 'Đặt máy vững vàng', l2: 'Ánh sáng sạch ngay chỗ ngồi',
      subS: 'Làm gọn góc quay trong mười phút.',
      subM: 'Chuẩn bị chỗ ngồi cạnh cửa sổ, khóa nét điện thoại và dọn gọn hậu cảnh trước khi bấm nút ghi hình.',
      subL: 'Chuẩn bị góc ngồi cạnh cửa sổ, cố định chân máy ngang tầm mắt và dọn sạch đồ thừa phía sau để bấm máy lên là dùng được ngay.',
      items: ['Chân máy ngang tầm mắt', 'Ánh sáng chéo góc 45°', 'Thu âm sát cổ áo 15cm']
    },
    xay_kenh: {
      num: '01', badge: 'NỀN TẢNG KÊNH', leftFoot: 'Dành cho chủ cơ sở',
      l1: 'Nói chuyện nghề thật', l2: 'Khách tự nhắn không cần chèo kéo',
      subS: 'Ghi lại việc làm hàng ngày tại cơ sở.',
      subM: 'Biến những câu trả lời khách hàng mỗi sáng thành chuỗi bài chia sẻ ngắn gọn, đúng người, đúng việc.',
      subL: 'Biến những câu giải đáp thắc mắc tại cửa hàng thành chuỗi bài chia sẻ đều đặn giúp người xem mới hiểu rõ tay nghề và cách làm ăn đàng hoàng.',
      items: ['Ghi lại câu khách hay hỏi', 'Quay cảnh tay làm thực tế', 'Nhắn thẳng Zalo khi cần']
    },
    kinh_doanh: {
      num: '01', badge: 'TƯ VẤN RÕ RÀNG', leftFoot: 'Giữ uy tín đường dài',
      l1: 'Báo giá minh bạch', l2: 'Giữ trọn lòng tin từ lần đầu',
      subS: 'Nói rõ phần làm được và phần giới hạn.',
      subM: 'Cách gửi bảng hạng mục rõ ràng kèm mốc bàn giao để khách an tâm đặt lịch mà không phải dò hỏi nhiều vòng.',
      subL: 'Cách trình bày bảng hạng mục cụ thể, nói trước cả ưu điểm lẫn giới hạn thực tế của dịch vụ để khách hàng tin tưởng đồng hành lâu dài.',
      items: ['Hạng mục tách bạch rõ chữ', 'Mốc bàn giao đúng ngày hẹn', 'Chăm sóc sau khi nhận việc']
    },
    ai: {
      num: '01', badge: 'LÀM CÙNG MÁY', leftFoot: 'Đỡ một nửa giờ gõ chữ',
      l1: 'Giao việc đúng chỗ', l2: 'Rút ngắn giờ soạn bài mỗi tuần',
      subS: 'Người đưa ý thật, máy gom thành bài.',
      subM: 'Phân vai rạch ròi giữa người làm nghề và trợ lý máy để bài viết vừa nhanh gọn vừa giữ nguyên hơi thở đời thường.',
      subL: 'Phân vai rõ ràng: người làm nghề cung cấp câu chuyện thật và số liệu ca làm, trợ lý máy sắp xếp bố cục và rà soát lỗi câu chữ trong vài phút.',
      items: ['Nạp dữ liệu ca làm thật', 'Giữ nguyên từ ngữ quen dùng', 'Kiểm tra lại trước khi đăng']
    }
  };

  var S02 = {
    id: 'S02',
    slug: 'S02_bia_mang_cheo',
    category: 'D1',
    name: 'Bìa chính mảng chéo tương phản',
    legacy: 'K17',
    use_when: 'Mở đầu học phần thực hành hoặc buổi rèn nghề cần nhịp thị giác mạnh, phân tách hai mảng.',
    avoid_when: 'Bài chia sẻ trầm lắng nhiều chất thơ hoặc slide nối tiếp ngay sau một bìa màu đậm khác.',
    routing: { intent: 'Điều hướng', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'hero_index', label: 'Số thứ tự trong mảng chéo', max_words: { S: 2, M: 4, L: 5 } },
      { name: 'two_line_title', label: 'Tiêu đề lớn hai dòng', max_words: { S: 11, M: 13, L: 15 } },
      { name: 'subtitle', label: 'Phụ đề & kết quả cầm về', max_words: { S: 8, M: 35, L: 75 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S02_DATA, o.industry);
      var sub = o.density === 'S' ? d.subS : (o.density === 'L' ? d.subL : d.subM);
      var chips = o.density === 'L'
        ? '<div style="display:flex;flex-direction:column;gap:14px;margin-top:34px;">' + d.items.map(function (it, idx) {
            return '<div style="display:flex;align-items:center;gap:16px;padding:16px 22px;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:14px;font-size:23px;font-weight:500;color:var(--c-ink);">' +
              '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:#C84B31;background:var(--c-accent-soft);padding:6px 12px;border-radius:8px;">0' + (idx + 1) + '</span>' + it + '</div>';
          }).join('') + '</div>'
        : (o.density === 'M'
          ? '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;">' + d.items.map(function (it) {
              return '<span style="padding:10px 20px;border-radius:999px;background:var(--c-surface);border:1.5px solid var(--c-border);font-size:21px;color:var(--c-ink);font-weight:500;">' + it + '</span>';
            }).join('') + '</div>'
          : '');

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);">' +
        '<div style="position:absolute;left:0;top:0;bottom:0;width:800px;background:linear-gradient(155deg,#C84B31 0%,var(--c-accent) 100%);clip-path:polygon(0 0,100% 0,76% 100%,0 100%);padding:80px 180px 80px 88px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;color:#FFFFFF;">' +
          '<div style="font-family:var(--f-mono);font-size:22px;font-weight:600;letter-spacing:0.12em;opacity:0.92;">' + d.badge + '</div>' +
          '<div style="font-family:var(--f-anchor);font-size:340px;font-weight:800;line-height:0.86;letter-spacing:-0.04em;color:#FFFFFF;">' + d.num + '</div>' +
          '<div style="font-size:22px;font-weight:500;opacity:0.9;">' + (o.density === 'S' ? '' : d.leftFoot) + '</div>' +
        '</div>' +
        '<div style="position:absolute;left:820px;top:0;right:112px;bottom:0;display:flex;flex-direction:column;justify-content:center;padding:76px 0;box-sizing:border-box;">' +
          (o.density === 'S' ? '' : '<div style="font-family:var(--f-mono);font-size:21px;color:#C84B31;font-weight:600;letter-spacing:0.08em;margin-bottom:18px;">CHƯƠNG TRÌNH THỰC HÀNH · NGUYỄN VIỆT</div>') +
          '<div style="font-family:var(--f-disp);font-style:italic;font-size:66px;line-height:1.15;color:var(--c-ink);font-weight:600;">' + d.l1 + '</div>' +
          '<div style="font-family:var(--f-body);font-size:70px;line-height:1.13;color:var(--c-ink);font-weight:800;margin-top:8px;letter-spacing:-0.02em;">' + d.l2 + '</div>' +
          '<div style="width:96px;height:5px;background:#C84B31;border-radius:4px;margin:28px 0 24px 0;"></div>' +
          '<div style="font-size:26px;line-height:1.5;color:var(--c-muted);max-width:920px;">' + sub + '</div>' +
          chips +
        '</div>' +
      '</div>';
    }
  };

  var S03_DATA = {
    quay_dung: {
      title: 'Lộ trình 4 phần quay dựng tại bàn',
      parts: [
        { r: 'I', s: 'Khung tĩnh', m: 'Đặt máy vững & dọn bàn gọn', l: 'Cố định chân máy ngang mắt, dọn sạch vật thừa phía sau.' },
        { r: 'II', s: 'Đón sáng', m: 'Xoay góc 45° đón sáng cửa sổ', l: 'Tận dụng nguồn sáng tự nhiên bên hông để mặt rõ nét.' },
        { r: 'III', s: 'Thoại mộc', m: 'Nói câu ngắn như tiếp khách', l: 'Chia ý thành câu ngắn dễ nhớ, giữ nhịp nghỉ tự nhiên.' },
        { r: 'IV', s: 'Cắt gọn', m: 'Bỏ đoạn ậm ừ & chèn cảnh nghề', l: 'Cắt khoảng lấy hơi thừa và phủ cảnh tay làm lên lời kể.' }
      ]
    },
    xay_kenh: {
      title: 'Lộ trình 4 phần xây kênh bền vững',
      parts: [
        { r: 'I', s: 'Người xem', m: 'Hiểu tệp khách xem thầm mua thật', l: 'Nhận diện thói quen xem kỹ mười bài trước khi nhắn của khách.' },
        { r: 'II', s: 'Chất liệu', m: 'Gom câu hỏi thật tại cửa hàng', l: 'Ghi lại đúng băn khoăn khách vừa hỏi sáng nay làm đề tài.' },
        { r: 'III', s: 'Cách kể', m: 'Trả lời rõ gọn trong 90 giây', l: 'Vào thẳng câu trả lời ở giây đầu kèm ví dụ tại chỗ làm.' },
        { r: 'IV', s: 'Đều đặn', m: 'Giữ nhịp hai bài mỗi tuần', l: 'Gom quay một buổi chiều cho cả tuần đỡ bận việc chính.' }
      ]
    },
    kinh_doanh: {
      title: 'Lộ trình 4 phần tư vấn minh bạch',
      parts: [
        { r: 'I', s: 'Lắng nghe', m: 'Hỏi đúng nhu cầu và ngân sách', l: 'Hiểu rõ việc khách đang vướng trước khi giới thiệu gói làm.' },
        { r: 'II', s: 'Chỉ rõ', m: 'Cho xem mẫu thật & hạng mục', l: 'Đưa kết quả từng làm cho ca tương tự kèm phạm vi cụ thể.' },
        { r: 'III', s: 'Báo giá', m: 'Gửi chi phí trọn gói rõ chữ', l: 'Tách bạch từng khoản mục, mốc bàn giao và điều kiện bảo hành.' },
        { r: 'IV', s: 'Đồng hành', m: 'Hỏi thăm sau ngày bàn giao', l: 'Nhắn kiểm tra sau bảy ngày để khách yên tâm giới thiệu bạn bè.' }
      ]
    },
    ai: {
      title: 'Lộ trình 4 phần làm việc cùng máy',
      parts: [
        { r: 'I', s: 'Thu thô', m: 'Ghi âm 5 phút ca làm vừa xong', l: 'Dùng điện thoại thu lại lời kể tự nhiên ngay sau ca làm.' },
        { r: 'II', s: 'Đưa mẫu', m: 'Kèm bài mẫu đúng giọng mình', l: 'Đưa sẵn hai bài cũ ưng ý để máy học xưng hô và nhịp câu.' },
        { r: 'III', s: 'Lọc ý', m: 'Nhờ máy chia đoạn bỏ chữ lặp', l: 'Dùng câu lệnh ngắn nhờ máy sắp lại ý mà không thêm từ sáo.' },
        { r: 'IV', s: 'Kiểm duyệt', m: 'Đọc lại và giữ chi tiết riêng', l: 'Tự tay kiểm tra số liệu, giữ nét riêng đời thực trước khi đăng.' }
      ]
    }
  };

  var S03 = {
    id: 'S03',
    slug: 'S03_ban_do_lo_trinh',
    category: 'D1',
    name: 'Bản đồ lộ trình tổng 4 phần',
    legacy: 'Mới bổ sung',
    use_when: 'Đặt ngay sau trang bìa chính hoặc cuối buổi để học viên nắm toàn cảnh 4 chặng I–IV.',
    avoid_when: 'Chỉ chuyển giữa các mục nhỏ trong cùng một chương (nên dùng S05 hoặc S06).',
    routing: { intent: 'Điều hướng', so_muc: '4 ô tuần tự', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'roadmap_title', label: 'Tiêu đề lộ trình tổng', max_words: { S: 5, M: 8, L: 10 } },
      { name: 'four_parts', label: 'Nội dung 4 phần I · II · III · IV', max_words: { S: 16, M: 52, L: 95 } },
      { name: 'recap_note', label: 'Dòng ghi chú trạng thái / tổng kết', max_words: { S: 0, M: 8, L: 14 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S03_DATA, o.industry);
      var isRecap = o.state === 'recap';

      var cards = d.parts.map(function (p, idx) {
        var done = isRecap || idx === 0;
        var active = !isRecap && idx === 1;
        var border = active ? '3px solid var(--c-accent)' : (done ? '2px solid var(--c-good)' : '1.5px dashed var(--c-border)');
        var bg = active ? 'var(--c-accent-soft)' : 'var(--c-surface)';
        var opac = (!done && !active) ? '0.74' : '1';
        var stText = done ? 'ĐÃ XONG ✓' : (active ? 'ĐANG HỌC' : 'SẮP TỚI');
        var stStyle = active
          ? 'background:var(--c-accent);color:#FFFFFF;'
          : (done ? 'background:rgba(4,120,87,0.12);color:var(--c-good);' : 'background:var(--c-bg);color:var(--c-muted);');

        var bodyTxt = o.density === 'S' ? p.s : (o.density === 'L' ? p.l : p.m);
        var headTxt = o.density === 'S' ? '' : '<div style="font-size:28px;font-weight:700;color:var(--c-ink);margin-bottom:10px;">' + p.s + '</div>';

        return '<div style="flex:1;background:' + bg + ';border:' + border + ';border-radius:22px;padding:34px 28px;display:flex;flex-direction:column;justify-content:space-between;opacity:' + opac + ';box-sizing:border-box;">' +
          '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">' +
              '<span style="font-family:var(--f-anchor);font-size:58px;font-weight:800;line-height:1;color:' + (active ? 'var(--c-accent)' : 'var(--c-ink)') + ';">' + p.r + '</span>' +
              (done ? kit('bdg_check', 36, 36, 'var(--c-good)') : '<span style="font-family:var(--f-mono);font-size:20px;font-weight:600;padding:6px 14px;border-radius:999px;' + stStyle + '">' + (o.density === 'S' ? (active ? 'ĐANG HỌC' : '•') : stText) + '</span>') +
            '</div>' +
            headTxt +
            '<div style="font-size:' + (o.density === 'S' ? '28px' : '23px') + ';font-weight:' + (o.density === 'S' ? '700' : '400') + ';line-height:1.46;color:' + (o.density === 'S' ? 'var(--c-ink)' : 'var(--c-muted)') + ';">' + bodyTxt + '</div>' +
          '</div>' +
          (o.density === 'L' ? '<div style="margin-top:26px;padding-top:16px;border-top:1px solid var(--c-border);font-family:var(--f-mono);font-size:20px;font-weight:600;color:' + (active ? 'var(--c-accent)' : (done ? 'var(--c-good)' : 'var(--c-muted)')) + ';">' + stText + '</div>' : '') +
        '</div>';
      }).join('');

      var bottomBar = (o.density !== 'L' && !isRecap) ? '' :
        '<div style="display:flex;align-items:center;justify-content:space-between;padding:20px 28px;border-radius:16px;background:var(--c-surface);border:1.5px solid var(--c-border);font-size:22px;color:var(--c-muted);">' +
          '<span>' + (isRecap ? '✓ Đã đi trọn 4 phần cốt lõi — áp dụng ngay tại chỗ làm.' : 'Đang mở Phần II · Bước trước làm nền cho bước sau.') + '</span>' +
          '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-accent);font-weight:600;">I → II → III → IV</span>' +
        '</div>';

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:76px 112px;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div>' +
          (o.density === 'S' ? '' : '<div style="font-family:var(--f-mono);font-size:21px;font-weight:600;color:var(--c-accent);letter-spacing:0.1em;margin-bottom:12px;">' + (isRecap ? 'TỔNG KẾT LỘ TRÌNH 4 PHẦN' : 'BẢN ĐỒ LỘ TRÌNH BUỔI HỌC') + '</div>') +
          '<div style="font-family:var(--f-disp);font-size:56px;font-weight:700;line-height:1.16;color:var(--c-ink);">' + (o.density === 'S' ? 'Lộ trình 4 phần' : d.title) + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:26px;align-items:stretch;margin:28px 0;flex:1;max-height:560px;">' + cards + '</div>' +
        bottomBar +
      '</div>';
    }
  };

  var S04_DATA = {
    quay_dung: {
      title: 'MỖI CẢNH TĨNH ĐỀU CẦN ĐIỂM TỰA VỮNG',
      leadM: 'Khi khung hình đứng yên không rung lắc, mắt người xem tự khắc tập trung vào đôi tay làm việc và lời bạn đang nói.',
      leadL: 'Khi điện thoại được khóa chặt trên chân đỡ và đường chân trời thẳng thớm, người xem thấy dễ chịu ngay lập tức mà không cần kỹ xảo cầu kỳ.',
      pts: ['Khóa nét & khóa sáng cố định', 'Đường gióng ngang dọc thẳng thớm', 'Chừa khoảng thở phía hướng mắt nhìn'],
      bars: ['I · Khung tĩnh', 'II · Điểm tựa & Sáng', 'III · Thoại mộc', 'IV · Cắt gọn']
    },
    xay_kenh: {
      title: 'NGƯỜI XEM THẦM LUÔN CẦN LỜI NÓI THẬT',
      leadM: 'Chín trên mười khách có tiền không để lại bình luận công khai, nhưng họ nghe rất kỹ từng câu chuyện nghề của bạn.',
      leadL: 'Nhóm khách sẵn sàng chi trả thường lặng lẽ xem từ năm đến mười bài liên tiếp để kiểm chứng xem lời nói và việc làm có khớp nhau không.',
      pts: ['Kể lại đúng ca làm vừa xong', 'Giữ nguyên giọng nói đời thường', 'Không phóng đại kết quả quá đà'],
      bars: ['I · Người xem', 'II · Chất liệu thật', 'III · Cách kể', 'IV · Đều đặn']
    },
    kinh_doanh: {
      title: 'GIÁ TRỊ THẬT PHẢI NHÌN THẤY TẬN MẮT',
      leadM: 'Đừng bắt khách hàng tưởng tượng qua lời khen suông, hãy mở cho họ xem quy trình chuẩn bị và thành phẩm thực tế.',
      leadL: 'Một tấm ảnh chụp cận tay nghề hoặc biên bản kiểm tra từng khâu có sức thuyết phục lớn hơn mười lời hứa hẹn chung chung khi tư vấn.',
      pts: ['Cho xem nguyên liệu & khâu chuẩn bị', 'Giải thích lý do của từng khoản mục', 'Nói rõ mốc thời gian bàn giao'],
      bars: ['I · Lắng nghe', 'II · Nhìn tận mắt', 'III · Báo giá', 'IV · Đồng hành']
    },
    ai: {
      title: 'MÁY LÀM NHÁP ĐỂ NGƯỜI GIỮ HỒN NGHỀ',
      leadM: 'Giao cho công cụ phần sắp xếp câu chữ tốn sức, còn chi tiết va vấp thực tế bắt buộc phải đi ra từ chính tay bạn.',
      leadL: 'Nếu phó mặc hoàn toàn cho máy viết từ con số không, bài đăng sẽ trơn tuột và giống hệt hàng ngàn trang khác trên mạng.',
      pts: ['Thu âm trải nghiệm thật trước tiên', 'Máy chỉ gọt bỏ câu chữ rườm rà', 'Người làm nghề duyệt câu kết cuối'],
      bars: ['I · Thu thô', 'II · Giữ hồn nghề', 'III · Lọc ý', 'IV · Kiểm duyệt']
    }
  };

  var S04 = {
    id: 'S04',
    slug: 'S04_bia_phan_cap1',
    category: 'D1',
    name: 'Bìa phần cấp 1 nền tối điện ảnh',
    legacy: 'Nâng cấp K03',
    use_when: 'Chuyển sang Phần lớn mới (Cấp 1: Phần I, II, III, IV) tạo điểm ngắt nhịp trang trọng toàn hội trường.',
    avoid_when: 'Chia chương con hoặc mục nhỏ liên tiếp gây lặp nhiều slide nền tối nặng nề.',
    routing: { intent: 'Điều hướng', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'part_code', label: 'Nhãn Phần La Mã & số chìm', max_words: { S: 3, M: 5, L: 6 } },
      { name: 'hero_title', label: 'Tiêu đề lớn IN HOA 96–108px', max_words: { S: 10, M: 10, L: 12 } },
      { name: 'part_lead', label: 'Lời dẫn & trọng tâm phần', max_words: { S: 0, M: 30, L: 75 } },
      { name: 'bottom_map', label: 'Thanh bản đồ 4 phần đáy trang', max_words: { S: 8, M: 14, L: 16 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S04_DATA, o.industry);
      var lead = o.density === 'S' ? '' :
        '<div style="font-size:26px;line-height:1.5;color:rgba(248,250,252,0.78);max-width:1180px;margin-top:28px;">' +
        (o.density === 'L' ? d.leadL : d.leadM) + '</div>';
      var ptsHtml = o.density === 'L'
        ? '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:32px;max-width:1360px;">' +
            d.pts.map(function (pt, idx) {
              return '<div style="background:rgba(255,255,255,0.05);border:1px solid rgba(245,158,11,0.32);border-radius:14px;padding:18px 22px;font-size:22px;color:#F8FAFC;">' +
                '<span style="font-family:var(--f-mono);font-size:20px;color:#F59E0B;margin-right:10px;">0' + (idx + 1) + '</span>' + pt + '</div>';
            }).join('') + '</div>'
        : '';

      var mapSegs = d.bars.map(function (label, idx) {
        var isCur = idx === 1;
        var isPast = idx === 0;
        var barBg = isCur ? 'linear-gradient(90deg,#F59E0B,#D97706)' : (isPast ? 'rgba(245,158,11,0.38)' : 'rgba(255,255,255,0.14)');
        var txtCol = isCur ? '#FBBF24' : (isPast ? 'rgba(248,250,252,0.7)' : 'rgba(248,250,252,0.42)');
        var shortRom = ['I', 'II', 'III', 'IV'][idx];
        return '<div style="flex:1;">' +
          '<div style="height:' + (isCur ? '8px' : '5px') + ';border-radius:999px;background:' + barBg + ';margin-bottom:12px;"></div>' +
          '<div style="font-family:var(--f-mono);font-size:20px;font-weight:' + (isCur ? '700' : '500') + ';color:' + txtCol + ';letter-spacing:0.06em;">' +
            (o.density === 'S' ? ('PHẦN ' + shortRom) : label) + '</div>' +
        '</div>';
      }).join('');

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:#141519;color:#F8FAFC;font-family:var(--f-body);padding:78px 112px 68px 112px;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div style="position:absolute;right:56px;top:40px;font-family:var(--f-anchor);font-size:460px;font-weight:800;line-height:0.85;color:rgba(255,255,255,0.055);pointer-events:none;user-select:none;">02</div>' +
        '<div style="position:absolute;right:120px;bottom:180px;font-family:var(--f-disp);font-style:italic;font-size:150px;font-weight:700;color:rgba(245,158,11,0.07);pointer-events:none;user-select:none;">PHẦN II</div>' +
        '<div style="position:relative;z-index:2;display:flex;align-items:center;gap:16px;">' +
          '<span style="padding:8px 18px;border-radius:999px;background:rgba(245,158,11,0.16);border:1px solid rgba(245,158,11,0.45);font-family:var(--f-mono);font-size:21px;font-weight:700;color:#FBBF24;letter-spacing:0.12em;">PHẦN II</span>' +
          (o.density === 'S' ? '' : '<span style="font-family:var(--f-mono);font-size:20px;color:rgba(248,250,252,0.58);letter-spacing:0.08em;">CẤP 1 · CHUYỂN PHẦN TRỌNG TÂM</span>') +
        '</div>' +
        '<div style="position:relative;z-index:2;margin:auto 0;">' +
          '<div style="font-family:var(--f-body);font-weight:800;font-size:98px;line-height:1.15;letter-spacing:-0.015em;color:#F8FAFC;max-width:1580px;">' + d.title + '</div>' +
          lead + ptsHtml +
        '</div>' +
        '<div style="position:relative;z-index:2;display:flex;gap:24px;align-items:flex-end;padding-top:24px;border-top:1px solid rgba(255,255,255,0.1);">' + mapSegs + '</div>' +
      '</div>';
    }
  };

  var S05_DATA = {
    quay_dung: {
      chap: '2.3', parent: 'PHẦN II · ĐIỂM TỰA & SÁNG',
      title: 'Xoay bàn đón ánh sáng cửa sổ góc 45 độ',
      titleS: 'Đón ánh sáng cửa sổ 45 độ',
      descS: 'Mặt sáng tự nhiên, không chói mắt.',
      descM: 'Xoay nhẹ ghế chếch 45 độ so với cửa sổ giúp khuôn mặt sáng tự nhiên ngay tại bàn.',
      descL: 'Chỉ cần xoay nhẹ hướng ghế chếch 45 độ so với khung cửa sổ và kéo lớp rèm mỏng tán nắng gắt, khuôn mặt sáng dịu, rõ nét mặt tự nhiên suốt buổi ghi hình.',
      bullets: ['Tránh ngồi quay lưng thẳng vào cửa sổ gây tối mặt', 'Tắt bóng tuýp trần nếu ánh sáng bị ám xanh lạnh', 'Khóa phơi sáng trên màn hình điện thoại trước khi nói'],
      steps: ['2.1 Chân đỡ', '2.2 Khung mắt', '2.3 Sáng 45°', '2.4 Hậu cảnh']
    },
    xay_kenh: {
      chap: '2.3', parent: 'PHẦN II · CHẤT LIỆU THẬT',
      title: 'Ghi lại đúng câu khách vừa hỏi sáng nay',
      titleS: 'Lấy đề tài từ câu khách hỏi',
      descS: 'Khách hỏi gì, quay trả lời đúng việc đó.',
      descM: 'Mỗi thắc mắc lặp lại tại quầy đều là chủ đề sát sườn giúp khách mới thấy bạn thạo việc.',
      descL: 'Mỗi thắc mắc lặp lại nhiều lần tại cửa hàng là chất liệu quý giá nhất: bạn không phải vắt óc nghĩ chủ đề xa xôi mà người xem lại thấy đúng việc họ đang lo.',
      bullets: ['Mở sổ tay ghi nguyên văn câu hỏi của khách', 'Trả lời gọn một vấn đề trong một video ngắn', 'Dẫn chứng bằng ca làm thực tế vừa bàn giao'],
      steps: ['2.1 Quan sát', '2.2 Sổ câu hỏi', '2.3 Việc sát sườn', '2.4 Dàn ý']
    },
    kinh_doanh: {
      chap: '2.3', parent: 'PHẦN II · NHÌN TẬN MẮT',
      title: 'Tách bạch hạng mục làm và giới hạn gói',
      titleS: 'Nói rõ hạng mục & giới hạn gói',
      descS: 'Báo rõ phần nhận làm và phần giới hạn.',
      descM: 'Sự thẳng thắn trước khi nhận cọc giúp khách hàng tin cậy hơn mọi lời hứa làm nhanh giá rẻ.',
      descL: 'Khi chủ cơ sở chủ động chỉ rõ gói dịch vụ bao gồm những khâu nào và trường hợp nào không phù hợp, khách hàng cảm thấy an tâm vì được tôn trọng.',
      bullets: ['Liệt kê rõ vật tư và số lần chỉnh sửa đi kèm', 'Nêu trước điều kiện phát sinh nếu đổi yêu cầu', 'Gửi văn bản tóm tắt ngắn gọn qua tin nhắn Zalo'],
      steps: ['2.1 Mẫu thật', '2.2 Các khâu', '2.3 Giới hạn gói', '2.4 Bàn giao']
    },
    ai: {
      chap: '2.3', parent: 'PHẦN II · GIỮ HỒN NGHỀ',
      title: 'Đưa hai bài mẫu cũ trước khi nhờ máy viết',
      titleS: 'Nạp bài mẫu giữ đúng giọng quen',
      descS: 'Cho máy đọc trước hai bài của bạn.',
      descM: 'Dán kèm hai bài viết cũ ưng ý nhất để trợ lý máy bắt đúng nhịp câu và cách xưng hô.',
      descL: 'Trợ lý máy chỉ viết tự nhiên khi có khuôn mẫu thật: hãy dán hai bài bạn từng tự viết kèm danh sách từ ngữ không dùng tại cửa hàng để bản nháp sạch ngay lần đầu.',
      bullets: ['Chọn hai bài tự viết có nhịp câu tự nhiên nhất', 'Dặn rõ xưng hô mình - bạn hoặc em - anh chị', 'Yêu cầu giữ nguyên các con số và tên đồ nghề thật'],
      steps: ['2.1 Thu âm thô', '2.2 Tách ý chính', '2.3 Nạp bài mẫu', '2.4 Soát câu cuối']
    }
  };

  var S05 = {
    id: 'S05',
    slug: 'S05_bia_chuong_cap2',
    category: 'D1',
    name: 'Bìa chương cấp 2 khối màu một phần ba',
    legacy: 'Mới bổ sung',
    use_when: 'Mở đầu Chương con bên trong một Phần lớn (VD Chương 2.1, 2.2, 2.3) trên nền sáng thoáng mắt.',
    avoid_when: 'Chuyển Phần lớn Cấp 1 (dùng S04) hoặc chuyển từng quy tắc nhỏ dày đặc (dùng S06).',
    routing: { intent: 'Điều hướng', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'chapter_num', label: 'Số chương 2.3 trên khối 1/3 trái', max_words: { S: 3, M: 6, L: 8 } },
      { name: 'chapter_title', label: 'Tiêu đề chương 72px bên phải', max_words: { S: 7, M: 12, L: 14 } },
      { name: 'chapter_desc', label: 'Mô tả chương & ý chính', max_words: { S: 7, M: 34, L: 75 } },
      { name: 'chapter_ticks', label: 'Dãy vạch tiến độ chương trong Phần', max_words: { S: 4, M: 12, L: 14 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S05_DATA, o.industry);
      var ttl = o.density === 'S' ? d.titleS : d.title;
      var desc = o.density === 'S' ? d.descS : (o.density === 'L' ? d.descL : d.descM);
      var extraL = o.density === 'L'
        ? '<div style="display:flex;flex-direction:column;gap:12px;margin-top:28px;">' + d.bullets.map(function (b) {
            return '<div style="display:flex;align-items:center;gap:14px;font-size:22px;color:var(--c-ink);background:var(--c-surface);padding:14px 20px;border-radius:12px;border:1px solid var(--c-border);">' +
              '<span style="width:8px;height:8px;border-radius:50%;background:var(--c-accent);flex-shrink:0;"></span>' + b + '</div>';
          }).join('') + '</div>'
        : '';

      var ticks = d.steps.map(function (st, idx) {
        var cur = idx === 2;
        var past = idx < 2;
        var code = '2.' + (idx + 1);
        return '<div style="flex:1;">' +
          '<div style="height:' + (cur ? '8px' : '5px') + ';border-radius:999px;background:' + (cur ? 'var(--c-accent)' : (past ? 'var(--c-ink)' : 'var(--c-border)')) + ';opacity:' + (past ? '0.45' : '1') + ';margin-bottom:10px;"></div>' +
          '<div style="font-family:var(--f-mono);font-size:20px;font-weight:' + (cur ? '700' : '500') + ';color:' + (cur ? 'var(--c-accent)' : 'var(--c-muted)') + ';">' + (o.density === 'S' ? code : st) + '</div>' +
        '</div>';
      }).join('');

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;align-items:stretch;">' +
        '<div style="width:33.3333%;flex-shrink:0;background:var(--c-accent);color:#FFFFFF;padding:80px 64px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<div style="font-family:var(--f-mono);font-size:21px;font-weight:600;letter-spacing:0.1em;opacity:0.9;">' + (o.density === 'S' ? 'PHẦN II' : d.parent) + '</div>' +
          '<div>' +
            '<div style="font-family:var(--f-mono);font-size:20px;opacity:0.82;margin-bottom:10px;letter-spacing:0.12em;">CHƯƠNG</div>' +
            '<div style="font-family:var(--f-anchor);font-size:156px;font-weight:800;line-height:0.92;letter-spacing:-0.03em;color:#FFFFFF;">' + d.chap + '</div>' +
          '</div>' +
          '<div style="font-family:var(--f-mono);font-size:20px;opacity:0.86;">' + (o.density === 'S' ? '' : 'CHƯƠNG 3 TRONG 4 · CẤP 2') + '</div>' +
        '</div>' +
        '<div style="width:66.6667%;flex-shrink:0;padding:80px 112px 72px 88px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;background:var(--c-bg);">' +
          (o.density === 'S' ? '<div></div>' : '<div style="display:flex;align-items:center;gap:14px;color:var(--c-accent);">' + kit('nav_crumb', 132, 28, 'var(--c-accent)') + '<span style="font-family:var(--f-mono);font-size:20px;font-weight:600;">II › 2.3</span></div>') +
          '<div style="margin:auto 0;">' +
            '<div style="font-family:var(--f-disp);font-size:72px;font-weight:700;line-height:1.15;color:var(--c-ink);letter-spacing:-0.015em;">' + ttl + '</div>' +
            '<div style="font-size:26px;line-height:1.5;color:var(--c-muted);margin-top:24px;max-width:980px;">' + desc + '</div>' +
            extraL +
          '</div>' +
          '<div style="display:flex;gap:20px;align-items:flex-end;padding-top:22px;border-top:1.5px solid var(--c-border);">' + ticks + '</div>' +
        '</div>' +
      '</div>';
    }
  };

  var S06_DATA = {
    quay_dung: {
      seal: '02', key: 'ĐỘNG', keyFull: 'ĐỘNG · Cử động thật trong khung',
      tracker: ['ĐƯỜNG', 'ĐỘNG', 'SÁNG', 'GIỜ', 'TĨNH', 'VÀO'],
      icon: 'ico_cam',
      leadS: 'Giữ cử động tay tự nhiên trong khung.',
      leadM: 'Máy quay đứng yên nhưng đôi tay pha trà, lật sổ hoặc cầm đồ nghề phải có nhịp hoạt động thật để giữ mắt người xem.',
      leadL: 'Máy quay khóa cố định trên chân đỡ, còn bên trong khung hình cần một hành động quen tay như rót nước, ghi sổ hoặc kiểm tra sản phẩm để cảnh quay có sức sống tự nhiên.',
      specTitle: 'Cảnh thao tác thật',
      specs: ['Máy đứng yên 100% trên chân đỡ', 'Tay thao tác vừa tầm ngực đến mặt bàn', 'Giữ 3 giây đầu có chuyển động rõ ràng']
    },
    xay_kenh: {
      seal: '02', key: 'THẬT', keyFull: 'THẬT · Cảnh làm việc hàng ngày',
      tracker: ['ĐÚNG', 'THẬT', 'GẦN', 'ĐỀU', 'SÂU', 'BỀN'],
      icon: 'ico_eye',
      leadS: 'Quay đúng việc đang làm tại cửa hàng.',
      leadM: 'Không dựng bối cảnh xa lạ, hãy bật máy ngay lúc bạn đang chuẩn bị hàng hoặc giải thích trực tiếp cho khách tại quầy.',
      leadL: 'Người xem nhận ra rất nhanh đâu là cảnh dàn dựng cầu kỳ và đâu là công việc quen tay hàng ngày; chính góc bàn làm việc thật tạo ra sự tin cậy bền nhất.',
      specTitle: 'Bối cảnh cửa hàng thật',
      specs: ['Giữ nguyên âm thanh làm việc vừa phải', 'Quay rõ sản phẩm trên tay đang kiểm tra', 'Nói ngắn gọn đúng một ý mỗi lần bấm máy']
    },
    kinh_doanh: {
      seal: '02', key: 'RÕ', keyFull: 'RÕ · Nói thẳng phạm vi nhận làm',
      tracker: ['NGHE', 'RÕ', 'THỬ', 'BÁO', 'CHĂM', 'GIỮ'],
      icon: 'ico_shield',
      leadS: 'Chỉ rõ từng khâu trước khi nhận việc.',
      leadM: 'Đưa khách xem danh mục công việc bằng chữ giản dị, dễ hiểu để hai bên thống nhất kỳ vọng ngay từ buổi đầu tiên.',
      leadL: 'Thay vì dùng thuật ngữ chuyên môn khó hiểu, hãy đổi toàn bộ sang kết quả cụ thể khách cầm về tay vào ngày bàn giao kèm lịch hẹn kiểm tra lại.',
      specTitle: 'Phiếu tóm tắt hạng mục',
      specs: ['Viết bằng từ ngữ đời thường dễ đọc', 'Ghi rõ ngày bắt đầu và ngày hoàn tất', 'Nêu rõ đầu mối nhắn Zalo khi cần hỗ trợ']
    },
    ai: {
      seal: '02', key: 'MẪU', keyFull: 'MẪU · Kèm hai bài tự viết chuẩn',
      tracker: ['VIỆC', 'MẪU', 'NHÁP', 'LỌC', 'SỬA', 'LƯU'],
      icon: 'ico_ai',
      leadS: 'Luôn đính kèm bài mẫu trước khi giao máy.',
      leadM: 'Hai đoạn văn mẫu do chính bạn viết giúp trợ lý máy bắt đúng độ dài câu, cách ngắt nhịp và xưng hô quen thuộc.',
      leadL: 'Mỗi chủ cơ sở có một cách trò chuyện riêng với khách quen; việc gắn sẵn hai bài mẫu vào câu lệnh giúp bản nháp giữ được tám phần giọng thật ngay lần đầu.',
      specTitle: 'Khung nạp mẫu câu lệnh',
      specs: ['Mẫu 1: Bài trả lời thắc mắc khách quen', 'Mẫu 2: Bài kể lại một ca làm đáng nhớ', 'Dặn máy không tự thêm tính từ tán dương']
    }
  };

  var S06 = {
    id: 'S06',
    slug: 'S06_dai_muc_cap3',
    category: 'D1',
    name: 'Mở mục quy tắc cấp 3 kèm khẩu quyết',
    legacy: 'Mới bổ sung · Xóa lặp thanh đen',
    use_when: 'Đi qua chuỗi 5–7 quy tắc con ngang hàng (Cấp 3) mà không lặp lại slide bìa đen gây mỏi mắt.',
    avoid_when: 'Mở Phần lớn Cấp 1 hoặc chỉ có 1 luận điểm đơn lẻ không nằm trong chuỗi khẩu quyết.',
    routing: { intent: 'Điều hướng', so_muc: '5–7 mục chuỗi', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'seal_keyword', label: 'Con dấu số & từ khóa 54px', max_words: { S: 2, M: 6, L: 7 } },
      { name: 'mnemonic_bar', label: 'Dải khẩu quyết Tracker 6 chữ', max_words: { S: 6, M: 6, L: 6 } },
      { name: 'rule_content', label: 'Nội dung quy tắc & khung minh họa', max_words: { S: 13, M: 45, L: 88 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S06_DATA, o.industry);
      var lead = o.density === 'S' ? d.leadS : (o.density === 'L' ? d.leadL : d.leadM);
      var trackerHtml = d.tracker.map(function (w, idx) {
        var on = idx === 1;
        return '<span style="padding:10px 18px;border-radius:10px;font-family:var(--f-mono);font-size:21px;font-weight:700;letter-spacing:0.05em;' +
          (on ? 'background:var(--c-accent);color:#FFFFFF;' : 'background:transparent;color:var(--c-muted);border:1.5px solid var(--c-border);opacity:0.55;') +
          '">' + w + '</span>';
      }).join('<span style="color:var(--c-muted);opacity:0.4;font-size:20px;">·</span>');

      var specItems = o.density !== 'L' ? '' :
        '<div style="display:flex;flex-direction:column;gap:14px;margin-top:24px;">' +
          d.specs.map(function (sp) {
            return '<div style="display:flex;align-items:center;gap:12px;font-size:22px;color:var(--c-ink);">' +
              kit('bdg_check', 28, 28, 'var(--c-good)') + '<span>' + sp + '</span></div>';
          }).join('') +
        '</div>';

      var progSegs = [0, 1, 2, 3, 4, 5].map(function (idx) {
        var filled = idx <= 1;
        return '<div style="flex:1;height:6px;border-radius:999px;background:' + (filled ? 'var(--c-accent)' : 'var(--c-border)') + ';opacity:' + (idx === 0 ? '0.45' : '1') + ';"></div>';
      }).join('');

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:64px 112px 56px 112px;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:28px;padding-bottom:28px;border-bottom:2px solid var(--c-border);">' +
          '<div style="display:flex;align-items:center;gap:20px;">' +
            '<div style="width:68px;height:68px;border-radius:16px;border:3px solid var(--c-accent);background:var(--c-accent-soft);display:flex;align-items:center;justify-content:center;font-family:var(--f-mono);font-size:28px;font-weight:800;color:var(--c-accent);flex-shrink:0;">' + d.seal + '</div>' +
            '<div style="font-family:var(--f-body);font-size:54px;font-weight:800;line-height:1.12;color:var(--c-ink);letter-spacing:-0.015em;">' + (o.density === 'S' ? d.key : d.keyFull) + '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' + trackerHtml + '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:48px;align-items:center;margin:auto 0;padding:24px 0;">' +
          '<div>' +
            (o.density === 'S' ? '' : '<div style="font-family:var(--f-mono);font-size:20px;font-weight:600;color:var(--c-accent);margin-bottom:14px;letter-spacing:0.08em;">QUY TẮC 02 TRONG CHUỖI 06 KHẨU QUYẾT</div>') +
            '<div style="font-size:' + (o.density === 'S' ? '40px' : '32px') + ';font-weight:' + (o.density === 'S' ? '700' : '600') + ';line-height:1.42;color:var(--c-ink);">' + lead + '</div>' +
            specItems +
          '</div>' +
          '<div style="background:var(--c-surface);border:2px solid var(--c-border);border-radius:24px;padding:40px 36px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:340px;box-sizing:border-box;">' +
            '<div style="width:96px;height:96px;border-radius:24px;background:var(--c-accent-soft);display:flex;align-items:center;justify-content:center;margin-bottom:22px;">' +
              kit(d.icon, 56, 56, 'var(--c-accent)') +
            '</div>' +
            '<div style="font-size:28px;font-weight:700;color:var(--c-ink);">' + d.specTitle + '</div>' +
            (o.density === 'S' ? '' : '<div style="margin-top:12px;display:flex;align-items:center;gap:10px;color:var(--c-muted);font-family:var(--f-mono);font-size:20px;">' + kit('frm_rec', 44, 30, 'var(--c-accent)') + '<span>KHUNG MINH HỌA TRỰC QUAN</span></div>') +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-family:var(--f-mono);font-size:20px;color:var(--c-muted);">' +
            '<span>' + (o.density === 'S' ? '02/06' : 'TIẾN ĐỘ KHẨU QUYẾT · MỤC 02 / 06') + '</span>' +
            (o.density === 'S' ? '' : '<span style="color:var(--c-accent);font-weight:600;">ĐANG MỞ: ' + d.key + '</span>') +
          '</div>' +
          '<div style="display:flex;gap:12px;">' + progSegs + '</div>' +
        '</div>' +
      '</div>';
    }
  };

  window.registerSlideFrames([S01, S02, S03, S04, S05, S06]);
})();
