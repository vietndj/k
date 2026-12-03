// Danh mục D3 (S12..S15) — Giải thích cơ chế & Đọc hiểu (Vừa / Nhiều chữ)
(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function kit(id, cls, stroke) {
    if (typeof window !== 'undefined' && typeof window.getKitSvg === 'function') {
      return window.getKitSvg(id, cls || 'kit-svg', stroke);
    }
    return '';
  }

  function normOpts(opts) {
    var o = opts || {};
    var d = (o.density === 'S' || o.density === 'M' || o.density === 'L') ? o.density : 'M';
    var ind = (o.industry === 'quay_dung' || o.industry === 'xay_kenh' || o.industry === 'kinh_doanh' || o.industry === 'ai')
      ? o.industry
      : 'quay_dung';
    return { density: d, industry: ind };
  }

  function renderTopBar(crumbText, badgeCode) {
    return (
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;margin-bottom:26px;">' +
        '<div style="font-family:var(--f-mono);font-size:20px;line-height:1.2;color:var(--c-muted);letter-spacing:0.03em;display:flex;align-items:center;gap:10px;">' +
          '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--c-accent);"></span>' +
          '<span>' + esc(crumbText) + '</span>' +
        '</div>' +
        '<div style="font-family:var(--f-mono);font-size:20px;line-height:1.2;color:var(--c-muted);padding:6px 14px;border:1px solid var(--c-border);border-radius:999px;background:var(--c-surface);">' +
          esc(badgeCode) +
        '</div>' +
      '</div>'
    );
  }

  function wrapStage(innerHtml) {
    return (
      '<div style="width:100%;height:100%;box-sizing:border-box;padding:58px 96px;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;position:relative;">' +
        innerHtml +
      '</div>'
    );
  }

  // ============================================================================
  // S12 — Bố cục tạp chí trái neo, phải giải nghĩa
  // ============================================================================
  var S12_DATA = {
    quay_dung: {
      crumb: 'II › 2.1 › ÁNH SÁNG',
      title: {
        S: 'Ngồi chếch cửa sổ 45 độ',
        M: 'Ánh sáng cửa sổ xiên 45 độ giúp sáng mặt tự nhiên',
        L: 'Ngồi chếch cửa sổ 45 độ giúp mặt sáng tự nhiên ngay tại bàn làm việc'
      },
      box: {
        S: 'Tắt đèn trần lệch màu.',
        M: 'Kéo rèm voan mỏng và tắt đèn trần huỳnh quang trước khi quay.',
        L: 'Điều kiện là tắt đèn tuýp trên trần để tránh hai nguồn sáng lệch màu làm da bị xỉn khi lên hình.'
      },
      items: [
        { s: 'Gương mặt có chiều sâu', m: 'Một bên má đón sáng, bên kia dịu nhẹ nên mặt không bị bẹt.', l: 'Má hướng cửa sổ sáng rõ, má trong phòng trầm nhẹ một nhịp giúp gương mặt gọn và thật mắt.' },
        { s: 'Giữ đúng màu sản phẩm', m: 'Nắng ban ngày giúp vải vóc, món ăn lên chuẩn màu ngoài đời.', l: 'Ánh sáng trời từ 8 giờ đến 16 giờ giữ nguyên độ tươi của món ăn mà không cần chỉnh màu lâu.' },
        { s: 'Bấm máy trong 2 phút', m: 'Đặt sẵn chân máy cạnh bàn để có ý hay là quay được liền.', l: 'Không tốn 20 phút dựng đèn nối dây điện, nhờ vậy bạn duy trì nhẹ nhàng tuần 3 video đều đặn.' }
      ]
    },
    xay_kenh: {
      crumb: 'II › 2.2 › NGƯỜI XEM THẦM',
      title: {
        S: '90% khách mua chỉ xem thầm',
        M: '90% khách có tiền lặng lẽ xem kênh chứ hiếm khi bấm thích',
        L: 'Đa số khách sẵn sàng chi trả cao thường xem thầm nhiều tuần trước khi nhắn tin đặt hàng'
      },
      box: {
        S: 'Ít tim vẫn có khách thật.',
        M: 'Đừng xóa clip ít lượt thích nếu tin nhắn Zalo hỏi mua vẫn về đều.',
        L: 'Nhiều chủ cơ sở thấy vài trăm lượt xem đã vội nản, dù chính các bài nghề kỹ lưỡng mới mang khách thật về.'
      },
      items: [
        { s: 'Ngại lộ việc riêng tư', m: 'Khách mua đơn lớn ít khi bình luận hỏi giá chỗ đông người.', l: 'Khi tìm dịch vụ làm răng, chăm sóc da hay đặt sỉ, họ giữ kín đáo nên không bình luận công khai.' },
        { s: 'Lưu bài gửi riêng Zalo', m: 'Họ bấm lưu hoặc gửi thẳng link clip cho người nhà bàn trước.', l: 'Thói quen thật của người mua kỹ tính là gửi video vào nhóm riêng gia đình để cùng xem tay nghề bạn.' },
        { s: 'Đủ tin mới nhắn thẳng', m: 'Xem 5–7 bài thấy làm đàng hoàng là chủ động nhắn đặt lịch.', l: 'Lúc họ nhắn tin là đã hiểu cách bạn làm, hỏi thẳng lịch trống đặt cọc chứ không mặc cả từng đồng.' }
      ]
    },
    kinh_doanh: {
      crumb: 'II › 2.3 › GIỮ GIÁ BÁN',
      title: {
        S: 'Khách chê đắt vì thiếu hình thật',
        M: 'Khách so đo giá vì ảnh chụp hàng kỹ quá giống hàng chợ',
        L: 'Chỉ đăng một tấm ảnh thành phẩm khiến khách mặc định hàng của bạn giống nơi bán nửa giá'
      },
      box: {
        S: 'Quay cảnh làm thay lời giải thích.',
        M: 'Một cảnh cận tay chọn nguyên liệu nặng ký hơn mười dòng thanh minh.',
        L: 'Thay vì nhắn đoạn chữ dài giải thích tiền nào của nấy, hãy đưa công đoạn tốn công nhất lên màn hình.'
      },
      items: [
        { s: 'Ảnh tĩnh giấu mất độ bền', m: 'Nhìn qua điện thoại thì đường may kỹ hay ẩu đều phẳng như nhau.', l: 'Chỉ chụp chính diện ngoài quầy thì mắt người mua không thấy được lớp lót trong hay cốt liệu loại một.' },
        { s: 'Cho xem phần hàng loại bỏ', m: 'Quay rõ rổ nguyên liệu bị gạt ra vì chưa đạt chuẩn cửa hàng.', l: 'Cảnh bạn loại bỏ mẻ hàng hơi lỗi nhẹ ngay tại bàn giúp khách hiểu vì sao mức giá đi kèm sự yên tâm.' },
        { s: 'Rõ bảo hành trước khi thu tiền', m: 'Nói thẳng ca nào nhận làm và ca nào từ chối để giữ chữ tín.', l: 'Nói rõ phạm vi cam kết ngay từ đầu giúp khách hết dè chừng và chọn gói làm kỹ thay vì tìm chỗ rẻ.' }
      ]
    },
    ai: {
      crumb: 'II › 2.4 › GIAO VIỆC AI',
      title: {
        S: 'Đưa mẫu thật hơn viết lệnh dài',
        M: 'AI viết đúng giọng ngay khi bạn dán kèm 3 đoạn văn mẫu',
        L: 'Muốn AI soạn nháp sát lời ăn tiếng nói ngoài đời, hãy nạp trước 3 bài cũ do chính bạn viết'
      },
      box: {
        S: 'AI xếp ý, bạn chốt câu kết.',
        M: 'Giao máy lọc ý từ bản thu âm, còn chuyện thật tự tay bạn điền.',
        L: 'Điều kiện là bạn thu âm 3 phút suy nghĩ sau giờ làm, rồi nhờ AI chia mục để không bị lẫn giọng văn máy.'
      },
      items: [
        { s: 'Đưa đoạn mẫu thay tính từ', m: 'Đừng dặn viết thật hay, hãy dán đoạn hội thoại vừa tư vấn khách.', l: 'Chữ gần gũi rất mơ hồ với máy; có đoạn mẫu thật thì AI mới bắt đúng độ dài câu quen thuộc của bạn.' },
        { s: 'Mỗi lượt giao đúng 1 việc', m: 'Lượt một lọc ý, lượt hai đặt tiêu đề, lượt ba gọt câu thừa.', l: 'Gom năm yêu cầu vào một lần bấm làm bài bị loãng; tách từng bước nhỏ giúp kiểm soát chất lượng nhanh.' },
        { s: 'Đọc thành tiếng trước khi đăng', m: 'Câu nào đọc thấy gượng thì xóa ngay, đổi sang lời nói thường ngày.', l: 'Đọc to bản nháp trong một phút: chữ nào ngồi quán nước bạn không bao giờ nói thì gạch bỏ thẳng tay.' }
      ]
    }
  };

  var FRAME_S12 = {
    id: 'S12',
    slug: 'S12_editorial_sticky_trai',
    category: 'D3',
    name: 'Bố cục tạp chí trái neo, phải giải nghĩa',
    legacy: 'Mới bổ sung',
    use_when: 'Giải thích một nhận định chính bằng 3 khía cạnh chi tiết mà vẫn giữ mặt trang thoáng đãng như tạp chí.',
    avoid_when: 'Chỉ có một khẩu hiệu ngắn dưới 20 từ hoặc đang đặt hai phương án đối lập trực diện.',
    routing: {
      intent: 'Giải thích',
      so_muc: '3 nhịp giải nghĩa',
      so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)',
      co_anh_so: 'Thuần chữ'
    },
    fields: [
      { name: 'crumb', label: 'Đường dẫn đầu trang', max_words: { S: 4, M: 4, L: 5 } },
      { name: 'title', label: 'Tiêu đề neo cột trái (50px)', max_words: { S: 6, M: 12, L: 16 } },
      { name: 'takeaway', label: 'Hộp câu chốt nền nhấn dịu', max_words: { S: 5, M: 14, L: 22 } },
      { name: 'item_01', label: 'Mục giải nghĩa 01', max_words: { S: 4, M: 15, L: 26 } },
      { name: 'item_02', label: 'Mục giải nghĩa 02', max_words: { S: 4, M: 15, L: 26 } },
      { name: 'item_03', label: 'Mục giải nghĩa 03', max_words: { S: 4, M: 15, L: 26 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S12_DATA[o.industry];
      var rowsHtml = d.items.map(function (it, idx) {
        var num = '0' + (idx + 1);
        var desc = o.density === 'S' ? '' : (o.density === 'L' ? it.l : it.m);
        var btmBorder = idx === d.items.length - 1 ? 'border-bottom:1.5px solid var(--c-border);' : '';
        return (
          '<div style="display:grid;grid-template-columns:84px 1fr;gap:20px;align-items:start;padding:28px 8px;border-top:1.5px solid var(--c-border);' + btmBorder + '">' +
            '<div style="font-family:var(--f-mono);font-size:32px;font-weight:700;line-height:1.1;color:var(--c-accent);">' + num + '</div>' +
            '<div>' +
              '<div style="font-size:28px;font-weight:700;line-height:1.28;color:var(--c-ink);">' + esc(it.s) + '</div>' +
              (desc ? '<div style="margin-top:10px;font-size:22px;line-height:1.48;color:var(--c-muted);">' + esc(desc) + '</div>' : '') +
            '</div>' +
          '</div>'
        );
      }).join('');

      return wrapStage(
        renderTopBar(d.crumb, 'S12') +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:35fr 65fr;gap:64px;align-items:stretch;">' +
          '<div style="display:flex;flex-direction:column;justify-content:space-between;padding-right:8px;">' +
            '<div>' +
              '<h2 style="margin:0;font-family:var(--f-disp);font-size:50px;font-weight:600;line-height:1.16;color:var(--c-ink);">' + esc(d.title[o.density]) + '</h2>' +
            '</div>' +
            '<div style="background:var(--c-accent-soft);border:1.5px solid var(--c-accent);border-left:6px solid var(--c-accent);border-radius:18px;padding:24px 26px;">' +
              '<div style="display:flex;align-items:center;gap:10px;font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);margin-bottom:10px;">' +
                '<span style="display:inline-flex;width:28px;height:28px;">' + kit('ico_shield') + '</span>' +
                '<span>ĐIỂM NHỚ</span>' +
              '</div>' +
              '<div style="font-size:22px;line-height:1.46;color:var(--c-ink);font-weight:500;">' + esc(d.box[o.density]) + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;justify-content:center;">' +
            rowsHtml +
          '</div>' +
        '</div>'
      );
    }
  };

  var S13_DATA = {
    quay_dung: { crumb: 'II › 2.2 › LƯỚI BENTO PHÂN TÍCH', heroT: 'Đặt máy trước bàn làm việc rèn 3 lớp giá trị cùng lúc', heroB: { S: 'Một góc máy sạch phục vụ cả máy chủ, khách hàng lẫn tay nghề.', M: 'Không cần tách riêng lúc làm việc và lúc quay. Chiếc điện thoại trên chân máy ghi lại đúng thao tác thật mỗi ngày.', L: 'Thay vì nghỉ việc cả buổi để diễn trước ống kính, việc đặt máy cố định cạnh bàn giúp mỗi ca làm việc thật đều trở thành tài liệu sống động, trung thực và bền bỉ.' }, cards: [
      { k: '01 · VỚI HỆ THỐNG PHÂN PHỐI', t: 'Tín hiệu chủ đề đồng nhất', b: { S: 'Giúp máy tìm đúng tệp người cần.', M: 'Khung hình và từ khóa chuyên môn lặp lại đều đặn giúp phân phối trúng người có nhu cầu.', L: 'Tránh đăng xen kẽ chuyện phiếm làm nhiễu tệp; giữ một bối cảnh nghề rõ ràng giúp video tự tìm đúng người quan tâm ngay từ 10 bài đầu.' } },
      { k: '02 · VỚI KHÁCH HÀNG KỸ TÍNH', t: 'Xưởng làm việc vách kính', b: { S: 'Nhìn thấy tận mắt sự tỉ mỉ.', M: 'Khách tự quan sát thao tác chuẩn bị, kiểm tra góc khuất trước khi mở lời hỏi giá.', L: 'Người mua hàng giá trị cao ít tin lời tự khen; họ nhìn cách đôi tay sắp xếp dụng cụ và xử lý chi tiết khó để đánh giá độ tin cậy.' } },
      { k: '03 · VỚI CHÍNH NGƯỜI LÀM NGHỀ', t: 'Rèn tác phong chỉn chu', b: { S: 'Làm kỹ hơn khi có ống kính.', M: 'Ống kính cận cảnh buộc người thợ dọn bàn gọn, chuẩn bị tài liệu kỹ gấp đôi.', L: 'Nhịp đăng bài đều đặn hàng tuần tạo kỷ luật đọc sâu, làm thật và hoàn thiện quy trình phục vụ khách ngày một mạch lạc hơn.' } }
    ] },
    xay_kenh: { crumb: 'II › 2.2 › LƯỚI BENTO PHÂN TÍCH', heroT: 'Ba vai trò của một bài chia sẻ chuyên môn sâu', heroB: { S: 'Vừa lọc đúng người cần, vừa giải đáp sẵn thắc mắc.', M: 'Một video giải thích thấu đáo thay thế hàng chục lần gõ lại cùng một tin nhắn tư vấn.', L: 'Khi đóng gói những câu hỏi lặp đi lặp lại của khách tại quầy thành chuỗi bài ngắn gọn, kênh trở thành thư viện tra cứu mở cửa suốt ngày đêm.' }, cards: [
      { k: '01 · LỌC TỆP NGƯỜI XEM', t: 'Thu hút người có vấn đề thật', b: { S: 'Gọi đúng nỗi băn khoăn cụ thể.', M: 'Tiêu đề nói thẳng tình huống thực tế giúp người đang cần dừng lại xem hết.', L: 'Không câu kéo người xem hiếu kỳ bằng tiêu đề ồn ào; tập trung hoàn toàn vào câu hỏi mà khách mua thật hay hỏi nhất.' } },
      { k: '02 · GỠ RÀO CẢN NGẠI HỎI', t: 'Trả lời trước khi khách mở lời', b: { S: 'Minh bạch cách làm và giới hạn.', M: 'Nói rõ trường hợp nào làm được, trường hợp nào không nên làm để khách yên tâm.', L: 'Sự thẳng thắn chỉ ra ưu nhược điểm của từng phương án giúp khách cảm nhận được sự đàng hoàng ngay từ trước khi gặp mặt.' } },
      { k: '03 · TÍCH LŨY TÀI SẢN SỐ', t: 'Dùng lại trong khâu tư vấn', b: { S: 'Gửi kèm tin nhắn Zalo rất gọn.', M: 'Nhân sự tư vấn có sẵn link video minh họa trực quan gửi cho khách xem cùng người nhà.', L: 'Rút ngắn một nửa thời gian giải thích qua điện thoại vì khách đã xem rõ quy trình thực tế ngay trên màn hình.' } }
    ] }
  };

  var S13 = {
    id: 'S13',
    slug: 'S13_bento_da_o',
    category: 'D3',
    name: 'Lưới Bento bất đối xứng 4 ô',
    legacy: 'Nâng cấp K07',
    use_when: 'Cần trình bày 1 luận điểm trung tâm đi kèm 3 góc nhìn phân tích song song mà không bị đặc chữ như 3 cột đều.',
    avoid_when: 'Các bước có thứ tự trước sau bắt buộc (nên chuyển sang S21 chuỗi bước ngang).',
    routing: { intent: 'giai_thich', so_muc: '4', so_tu: 'L', co_anh_so: 'thuan_chu' },
    fields: [
      { name: 'hero', label: 'Ô chính bên trái', max_words: { S: 14, M: 26, L: 42 } },
      { name: 'cards', label: '3 ô phân tích phải', max_words: { S: 12, M: 24, L: 36 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S13_DATA[o.industry] || S13_DATA.quay_dung;
      var rightHtml = d.cards.map(function (c) {
        return '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:18px;padding:22px 28px;display:flex;flex-direction:column;justify-content:center;">' +
          '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);margin-bottom:6px;">' + esc(c.k) + '</div>' +
          '<div style="font-size:28px;font-weight:700;color:var(--c-ink);margin-bottom:6px;">' + esc(c.t) + '</div>' +
          '<div style="font-size:22px;line-height:1.45;color:var(--c-muted);">' + esc(c.b[o.density]) + '</div>' +
        '</div>';
      }).join('');
      return wrapStage(
        renderTopBar(d.crumb, 'S13') +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:40fr 60fr;gap:32px;align-items:stretch;">' +
          '<div style="background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:22px;padding:42px 38px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);margin-bottom:16px;">TRỌNG TÂM CỐT LÕI</div>' +
            '<h2 style="margin:0;font-family:var(--f-disp);font-size:46px;line-height:1.18;color:var(--c-ink);">' + esc(d.heroT) + '</h2></div>' +
            '<p style="margin:0;font-size:24px;line-height:1.5;color:var(--c-ink);">' + esc(d.heroB[o.density]) + '</p>' +
          '</div>' +
          '<div style="display:grid;grid-template-rows:repeat(3,1fr);gap:20px;">' + rightHtml + '</div>' +
        '</div>'
      );
    }
  };

  var S14 = {
    id: 'S14',
    slug: 'S14_hai_khoi_noi_cung',
    category: 'D3',
    name: 'Hai khối nguyên nhân – hệ quả nối cung',
    legacy: 'K08',
    use_when: 'Giải thích cơ chế vật lý hoặc tâm lý: từ hiện tượng bên trái dẫn sang hệ quả tất yếu bên phải.',
    avoid_when: 'Hai vế đối lập Đúng/Sai không có quan hệ nhân quả (dùng S16).',
    routing: { intent: 'giai_thich', so_muc: '2', so_tu: 'M', co_anh_so: 'thuan_chu' },
    fields: [
      { name: 'left', label: 'Khối nguyên nhân', max_words: { S: 12, M: 28, L: 50 } },
      { name: 'right', label: 'Khối hệ quả', max_words: { S: 12, M: 28, L: 50 } },
      { name: 'coda', label: 'Câu chốt đáy', max_words: { S: 8, M: 16, L: 24 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var leftTxt = o.density === 'S'
        ? 'Góc máy ngang tầm mắt luôn bị vật phía trước che khuất chi tiết nhỏ trên mặt bàn.'
        : (o.density === 'M'
          ? 'Mọi góc quay chéo 30–45 độ đều tạo phối cảnh xa gần và sinh ra điểm khuất khi bàn tay hoặc dụng cụ phía trước che mất chi tiết phía sau.'
          : 'Mọi góc quay chéo 30–45 độ đều tạo ra phối cảnh xa gần, khiến các vật dụng ở tiền cảnh dễ che khuất thao tác tinh tế phía sau. Đồng thời hậu cảnh căn phòng nhiều đồ đạc làm mắt người xem bị phân tán.');
      var rightTxt = o.density === 'S'
        ? 'Đặt máy vuông góc 90 độ từ trên xuống giúp mọi chi tiết hiện rõ bình đẳng.'
        : (o.density === 'M'
          ? 'Khi treo máy chiếu thẳng 90 độ xuống mặt bàn phẳng, toàn bộ rác nền căn phòng biến mất, chỉ còn đôi tay và sản phẩm hiện lên rõ nét.'
          : 'Khi đặt máy vuông góc 90 độ nhìn thẳng xuống mặt bàn, toàn bộ chi tiết gây nhiễu trong phòng được tách bỏ hoàn toàn. Mọi bước phác thảo, đo đạc đều nằm phẳng trên một mặt nét đồng đều.');
      return wrapStage(
        renderTopBar('II › 2.3 › CƠ CHẾ GÓC MÁY PHẲNG', 'S14') +
        '<h2 style="margin:0 0 24px;font-family:var(--f-disp);font-size:48px;line-height:1.18;">Vì sao góc máy 90 độ trên đỉnh đầu xóa sạch bối cảnh rối?</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 120px 1fr;gap:18px;align-items:center;">' +
          '<div style="height:100%;max-height:520px;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:38px;display:flex;flex-direction:column;justify-content:center;gap:18px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">01 · HIỆN TƯỢNG VẬT LÝ</div>' +
            '<div style="font-size:32px;font-weight:700;">Góc chéo dễ vướng hậu cảnh</div>' +
            '<div style="font-size:25px;line-height:1.52;color:var(--c-muted);">' + esc(leftTxt) + '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--c-accent);">' +
            '<div style="width:108px;height:56px;">' + kit('arr_arc') + '</div>' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;">HỆ QUẢ</span>' +
          '</div>' +
          '<div style="height:100%;max-height:520px;background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:20px;padding:38px;display:flex;flex-direction:column;justify-content:center;gap:18px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">02 · GIẢI PHÁP TRIỆT ĐỂ</div>' +
            '<div style="font-size:32px;font-weight:700;">Mặt bàn phẳng giữ trọn điểm nhìn</div>' +
            '<div style="font-size:25px;line-height:1.52;color:var(--c-ink);">' + esc(rightTxt) + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top:24px;text-align:center;font-family:var(--f-disp);font-style:italic;font-size:32px;color:var(--c-ink);">“Tách gọn căn phòng phía sau — chỉ giữ lại đôi bàn tay và việc thật trên bàn.”</div>'
      );
    }
  };

  var S15 = {
    id: 'S15',
    slug: 'S15_bang_spec_loi_thuong_gap',
    category: 'D3',
    name: 'Bảng thông số & Cẩm nang bắt lỗi thường gặp',
    legacy: 'Mới bổ sung',
    use_when: 'Tổng hợp 3–4 thuật ngữ kỹ thuật hoặc các lỗi học viên hay vấp kèm thao tác chỉnh cụ thể.',
    avoid_when: 'Chỉ có 1 câu thông điệp duy nhất (dùng S07 hoặc S08).',
    routing: { intent: 'giai_thich', so_muc: '4', so_tu: 'L', co_anh_so: 'thuan_chu' },
    fields: [
      { name: 'rows', label: '4 hàng Nhãn · Lỗi gặp · Cách chỉnh', max_words: { S: 20, M: 55, L: 110 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var rows = [
        { tag: 'ỐNG KÍNH 0.5X', bad: 'Mép tường cong, mặt người ở rìa bị kéo biến dạng', fix: o.density === 'S' ? 'Bấm sang 1x hoặc 2x rồi lùi chân.' : 'Chuyển về tiêu cự 1x hoặc 2x, chịu khó lùi chân máy ra sau 2 bước để giữ tỷ lệ thật.' },
        { tag: 'ĐÈN TRẦN TRẮNG', bad: 'Bóng đổ hốc mắt, da xám tái thiếu chiều sâu', fix: o.density === 'S' ? 'Tắt đèn trần, đón sáng cửa sổ 45°.' : 'Tắt bóng huỳnh quang trên đỉnh đầu; xoay bàn đón sáng cửa sổ chéo 45 độ hoặc bật đèn ấm 2700K.' },
        { tag: 'PHƠI SÁNG TỰ ĐỘNG', bad: 'Áo trắng bị cháy lóa, nền sáng nhấp nháy', fix: o.density === 'S' ? 'Chạm giữ 2 giây khóa nét, kéo -0.7 EV.' : 'Chạm giữ màn hình 2 giây hiện ô vàng AE/AF Lock, vuốt nhẹ biểu tượng mặt trời xuống -0.7 EV.' },
        { tag: 'LIA MÁY LIÊN TỤC', bad: 'Hình nhòe chuyển động, người xem mỏi mắt sau 3 giây', fix: o.density === 'S' ? 'Đặt máy đứng yên đủ 5 giây mỗi cảnh.' : 'Kê máy cố định trên chân đỡ, để hành động tự diễn ra bên trong khung hình tĩnh tối thiểu 5 giây.' }
      ];
      var htmlRows = rows.map(function (r) {
        return '<div style="display:grid;grid-template-columns:250px 1fr 1.25fr;gap:24px;align-items:center;padding:22px 26px;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:16px;">' +
          '<div><span style="display:inline-block;font-family:var(--f-mono);font-size:20px;font-weight:700;padding:8px 14px;border-radius:10px;background:var(--c-accent-soft);color:var(--c-accent);border:1px solid var(--c-accent);">' + esc(r.tag) + '</span></div>' +
          '<div style="font-size:23px;line-height:1.4;color:var(--c-bad);font-weight:600;">× ' + esc(r.bad) + '</div>' +
          '<div style="font-size:23px;line-height:1.42;color:var(--c-ink);">✓ ' + esc(r.fix) + '</div>' +
        '</div>';
      }).join('');
      return wrapStage(
        renderTopBar('II › 2.4 › BẢNG TRA CỨU LỖI THƯỜNG GẶP', 'S15') +
        '<h2 style="margin:0 0 22px;font-family:var(--f-disp);font-size:46px;line-height:1.18;">Bốn lỗi làm giảm độ tin cậy của khung hình & thao tác chỉnh</h2>' +
        '<div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-between;gap:16px;">' + htmlRows + '</div>'
      );
    }
  };

  window.registerSlideFrames([FRAME_S12, S13, S14, S15]);
})();
