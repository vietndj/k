// Danh mục D2 (S07..S11): Tuyên bố, Điểm neo & Nhịp thở Ít chữ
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

  var S07_DATA = {
    quay_dung: {
      v1: 'Khung sạch chưa chắc đẹp,', v2: 'nhưng khung rối mất người xem.',
      subS: 'Cất bớt đồ thừa trên mặt bàn.',
      subM: 'Trước khi chỉnh màu hay chọn góc cầu kỳ, hãy dọn gọn giấy tờ và dây sạc lộn xộn lọt vào sau lưng ghế ngồi.',
      subL: 'Trước khi lo chuyện sắm máy mới hay chỉnh màu phức tạp, việc cất bớt chai nước, túi nilon và dây điện rối phía sau lưng giúp khung hình sáng sủa tức thì.',
      noteL: 'Mắt người xem trên điện thoại rất dễ mỏi; bớt một món đồ thừa trong cảnh là thêm một phần tập trung vào lời bạn nói.',
      qS: 'Bàn bạn đang vướng gì?',
      qM: 'Nhìn quanh bàn làm việc hiện tại, món đồ nào bạn có thể cất ngay trước khi bấm máy?'
    },
    xay_kenh: {
      v1: 'Lượt xem cao cho tiếng vỗ tay,', v2: 'tin cậy mang khách về.',
      subS: 'Làm đều cho người cần thật.',
      subM: 'Một video vài trăm người xem nhưng đúng tệp khách quanh khu vực vẫn nuôi sống cửa hàng tốt hơn clip triệu lượt xem giải trí.',
      subL: 'Một video ba trăm lượt xem từ đúng những người đang cần sửa nhà, chăm da hay đặt hàng quanh khu vực có giá trị thực tế hơn vạn lượt xem tò mò rồi lướt qua.',
      noteL: 'Đừng buồn khi bài chuyên môn ít bình luận sôi nổi; khách mua thật thường lưu bài lại và nhắn riêng qua Zalo.',
      qS: 'Ai đang nhắn mua?',
      qM: 'Bài đăng gần nhất mang lại tin nhắn hỏi giá cho bạn có bao nhiêu lượt xem?'
    },
    kinh_doanh: {
      v1: 'Khách hiếm khi ngại giá cao,', v2: 'họ ngừng vì chưa rõ việc.',
      subS: 'Nói rõ việc trước khi báo số.',
      subM: 'Khi khách hiểu rõ nguyên liệu sử dụng, công sức từng khâu và chế độ bảo hành, con số báo ra trở nên hợp lý tự nhiên.',
      subL: 'Phần lớn sự đắn đo xảy ra vì khách chưa hình dung hết các bước bạn làm phía sau hậu trường; chỉ cần mở quy trình thật ra, việc trao đổi chi phí nhẹ nhàng hơn hẳn.',
      noteL: 'Sự minh bạch ngay từ đầu giúp lọc đúng nhóm khách trân trọng tay nghề và gắn bó lâu năm.',
      qS: 'Khách còn lo khâu nào?',
      qM: 'Khâu làm việc thầm lặng nào tại cơ sở mà khách hàng của bạn chưa từng được nhìn thấy?'
    },
    ai: {
      v1: 'Máy viết mười trang rất lẹ,', v2: 'chuyện nghề phải tự ghi.',
      subS: 'Giữ chi tiết từ ca làm thật.',
      subM: 'Công cụ giúp rút ngắn thời gian sắp chữ, còn tên món đồ nghề và câu nói thật của khách thì không máy nào nghĩ thay được.',
      subL: 'Trợ lý máy rất giỏi gom ý dài thành đoạn gọn gàng, nhưng chi tiết đắt giá làm người đọc gật gù luôn nằm ở trải nghiệm thật bạn vừa va chạm tại cửa hàng.',
      noteL: 'Chỉ cần ba gạch đầu dòng việc thật cộng với năm phút ghi âm, bạn vừa nhanh vừa giữ trọn chất riêng.',
      qS: 'Điều gì chỉ bạn biết?',
      qM: 'Trong ca làm việc hôm qua, có chi tiết nhỏ nào mà không công cụ máy móc nào tự đoán ra được?'
    }
  };

  var S07 = {
    id: 'S07',
    slug: 'S07_tuyen_ngon_song_tau',
    category: 'D2',
    name: 'Tuyên ngôn song tấu căn giữa',
    legacy: 'K02',
    use_when: 'Chốt một nhận định quan trọng gồm hai vế đối xứng tạo độ lắng giữa buổi giảng.',
    avoid_when: 'Cần liệt kê nhiều bước thao tác hoặc giải thích số liệu chi tiết nhiều cột.',
    routing: { intent: 'Tuyên bố', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'duet_statement', label: 'Tuyên ngôn song tấu 68–76px', max_words: { S: 12, M: 14, L: 16 } },
      { name: 'short_sub', label: 'Phụ đề giải nghĩa ngắn', max_words: { S: 7, M: 30, L: 68 } },
      { name: 'prompt_footer', label: 'Câu hỏi gợi mở đáy trang', max_words: { S: 5, M: 18, L: 22 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S07_DATA, o.industry);
      var sub = o.density === 'S' ? d.subS : (o.density === 'L' ? d.subL : d.subM);
      var qTxt = o.density === 'S' ? d.qS : d.qM;

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:80px 140px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">' +
        (o.density === 'S' ? '<div></div>' : '<div style="font-family:var(--f-mono);font-size:21px;font-weight:600;color:var(--c-accent);letter-spacing:0.12em;">ĐIỂM NEO NHẬN THỨC</div>') +
        '<div style="max-width:1540px;margin:auto 0;">' +
          '<div style="font-size:70px;line-height:1.22;letter-spacing:-0.015em;">' +
            '<span style="font-family:var(--f-disp);font-style:italic;font-weight:500;color:var(--c-ink);">' + d.v1 + ' </span>' +
            '<span style="font-family:var(--f-body);font-weight:800;color:var(--c-accent);">' + d.v2 + '</span>' +
          '</div>' +
          '<div style="width:88px;height:4px;background:var(--c-border);border-radius:4px;margin:36px auto 28px auto;"></div>' +
          '<div style="font-size:27px;line-height:1.52;color:var(--c-muted);max-width:1160px;margin:0 auto;">' + sub + '</div>' +
          (o.density === 'L' ? '<div style="margin:24px auto 0 auto;max-width:1080px;padding:18px 28px;border-radius:16px;background:var(--c-surface);border:1px solid var(--c-border);font-size:23px;line-height:1.48;color:var(--c-ink);">' + d.noteL + '</div>' : '') +
        '</div>' +
        '<div style="display:inline-flex;align-items:center;gap:14px;padding:14px 28px;border-radius:999px;background:var(--c-surface);border:1.5px solid var(--c-border);font-size:22px;color:var(--c-ink);font-weight:500;">' +
          kit('bdg_q', 30, 30, 'var(--c-accent)') + '<span>' + qTxt + '</span>' +
        '</div>' +
      '</div>';
    }
  };

  var S08_DATA = {
    quay_dung: {
      wrongS: 'mua máy đắt tiền mới có cảnh sáng rõ',
      wrongM: 'phải sắm máy ảnh đắt tiền và nhiều thiết bị cầu kỳ mới quay được khung hình sáng sạch',
      rightS: 'xoay bàn đón ánh sáng cửa sổ góc 45 độ',
      rightM: 'xoay nhẹ bàn làm việc đón ánh sáng cửa sổ chéo góc 45 độ trước khi bấm quay',
      detailM: 'Nguồn sáng tự nhiên bên hông giúp khuôn mặt có chiều sâu dịu mắt ngay trên chiếc điện thoại sẵn có.',
      detailL: 'Nguồn sáng tự nhiên chiếu chéo từ cửa sổ giúp khuôn mặt sáng rõ, không bị bóng gắt dưới hốc mắt; bạn chỉ cần khóa nét trên màn hình điện thoại là quay được ngay.',
      tipL: 'Áp dụng ngay: Mở rèm cửa sổ, tắt bớt đèn trần bị lệch màu và đặt chân máy ngang tầm mắt.'
    },
    xay_kenh: {
      wrongS: 'nói trơn tru như đọc bản tin truyền hình',
      wrongM: 'phải học thuộc lòng từng chữ để nói nhanh, trơn tru như người dẫn chương trình chuyên nghiệp',
      rightS: 'kể lại câu khách hỏi bằng giọng thường ngày',
      rightM: 'trả lời đúng câu khách vừa hỏi sáng nay bằng giọng trò chuyện bình thường tại quầy',
      detailM: 'Nhịp ngập ngừng tự nhiên vừa phải khiến người xem cảm nhận rõ bạn đang nói thật từ kinh nghiệm nghề.',
      detailL: 'Khách hàng trên mạng đã nghe quá nhiều lời quảng cáo bóng bẩy; cách nói chuyện điềm đạm như đang tư vấn trực tiếp tại cửa hàng mới giữ họ ở lại lâu nhất.',
      tipL: 'Áp dụng ngay: Đặt một tờ giấy ghi ba gạch đầu dòng cạnh ống kính thay vì đọc chữ chạy trên màn hình.'
    },
    kinh_doanh: {
      wrongS: 'hạ giá liên tục để giữ chân khách hàng',
      wrongM: 'phải giảm giá sâu hoặc tặng kèm tràn lan mới mong khách quay lại đặt hàng lần hai',
      rightS: 'báo rõ cả ưu điểm lẫn giới hạn gói làm',
      rightM: 'nói thẳng những việc gói dịch vụ làm tốt và trường hợp nào khách chưa cần dùng tới',
      detailM: 'Lời khuyên trung thực giúp khách tiết kiệm đúng chỗ sẽ mang họ quay lại cùng bạn bè người thân.',
      detailL: 'Khi bạn dám khuyên khách khoan mua gói đắt nếu nhu cầu thực tế chưa tới, lòng tin được xác lập ngay lập tức mà không cần bất kỳ lời quảng cáo hoa mỹ nào.',
      tipL: 'Áp dụng ngay: Bổ sung mục "Phù hợp nhất với ai" và "Chưa cần thiết khi nào" vào tờ báo giá.'
    },
    ai: {
      wrongS: 'giao trắng chủ đề để máy tự nghĩ bài',
      wrongM: 'gõ một dòng chủ đề ngắn rồi phó mặc công cụ tự bịa cả câu chuyện',
      rightS: 'nạp ghi chép ca làm thật rồi nhờ xếp ý',
      rightM: 'đưa ghi chép ca làm thật vào trước rồi nhờ máy sắp lại đoạn văn',
      detailM: 'Đầu vào có số liệu và việc thật thì bản nháp mới giữ được sức thuyết phục.',
      detailL: 'Máy móc không có ký ức đứng quầy hay sửa hàng như bạn; khi được cung cấp đúng bối cảnh, lời thoại khách hàng và kết quả thật, công cụ sẽ biên tập cực kỳ gọn gàng.',
      tipL: 'Áp dụng ngay: Ghi âm 3 phút kể lại ca làm vừa xong rồi dán bản gỡ chữ kèm hai bài mẫu cũ.'
    }
  };

  var S08 = {
    id: 'S08',
    slug: 'S08_lat_ban_chat',
    category: 'D2',
    name: 'Định nghĩa lật bản chất hai tầng',
    legacy: 'Mới bổ sung',
    use_when: 'Tháo gỡ một cách nghĩ nhầm phổ biến bằng cấu trúc Không phải A → Mà là B rõ nét.',
    avoid_when: 'Hai vế A và B đều đúng như nhau (đảo vị trí vẫn có nghĩa tương đương).',
    routing: { intent: 'Tuyên bố', so_muc: '2 vế đối lập', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'not_clause', label: 'Khối trên mờ gạch ngang × Không phải (36px)', max_words: { S: 10, M: 20, L: 22 } },
      { name: 'but_clause', label: 'Khối chính bật sáng ✓ Mà là (60px)', max_words: { S: 11, M: 20, L: 24 } },
      { name: 'real_note', label: 'Giải thích thực tế đi kèm', max_words: { S: 0, M: 24, L: 65 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S08_DATA, o.industry);
      var wTxt = o.density === 'S' ? d.wrongS : d.wrongM;
      var rTxt = o.density === 'S' ? d.rightS : d.rightM;
      var det = o.density === 'S' ? '' :
        '<div style="margin-top:24px;padding-top:22px;border-top:1.5px solid var(--c-border);font-size:25px;line-height:1.48;color:var(--c-muted);">' +
          (o.density === 'L' ? d.detailL : d.detailM) +
        '</div>';

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:78px 128px;display:flex;flex-direction:column;justify-content:center;">' +
        (o.density === 'S' ? '' : '<div style="font-family:var(--f-mono);font-size:21px;font-weight:600;color:var(--c-accent);letter-spacing:0.1em;margin-bottom:28px;">LẬT LẠI CÁCH HIỂU ĐÚNG</div>') +
        '<div style="display:flex;align-items:center;gap:20px;padding:24px 34px;border-radius:18px;background:var(--c-surface);border:1.5px dashed var(--c-border);opacity:0.78;max-width:1420px;">' +
          kit('bdg_cross', 40, 40, 'var(--c-bad)') +
          '<div style="font-size:36px;line-height:1.35;color:var(--c-muted);">' +
            '<strong style="color:var(--c-bad);font-weight:700;">× Không phải </strong>' +
            '<span style="text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:rgba(190,18,60,0.45);">' + wTxt + '</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:16px;padding:18px 0 18px 44px;color:var(--c-accent);">' +
          kit('arr_elbow', 64, 48, 'var(--c-accent)') +
          '<span style="font-family:var(--f-mono);font-size:26px;font-weight:700;">↳</span>' +
        '</div>' +
        '<div style="background:var(--c-surface);border:2px solid var(--c-accent);border-left:10px solid var(--c-accent);border-radius:24px;padding:42px 52px;box-sizing:border-box;">' +
          '<div style="display:flex;align-items:flex-start;gap:22px;">' +
            '<div style="margin-top:8px;">' + kit('bdg_check', 48, 48, 'var(--c-good)') + '</div>' +
            '<div style="font-size:60px;font-weight:800;line-height:1.18;color:var(--c-ink);letter-spacing:-0.015em;">' +
              '<span style="color:var(--c-good);">✓ Mà là </span>' + rTxt +
            '</div>' +
          '</div>' +
          det +
        '</div>' +
        (o.density === 'L' ? '<div style="margin-top:22px;padding:18px 28px;border-radius:14px;background:var(--c-accent-soft);font-size:22px;font-weight:600;color:var(--c-ink);">' + d.tipL + '</div>' : '') +
      '</div>';
    }
  };

  var S09_DATA = {
    quay_dung: {
      num: '30°', unit: 'GÓC LỆCH TỐI THIỂU KHI CẮT CẢNH', icon: 'angle_30',
      l1S: 'Đổi góc máy ít nhất 30 độ.',
      l2S: 'Tránh giật hình khi nối hai cảnh liền kề.',
      l1M: 'Mỗi lần chuyển sang cỡ cảnh mới, hãy dời chân máy lệch tối thiểu 30 độ.',
      l2M: 'Đổi đồng thời cả góc đứng lẫn khoảng cách giúp mối cắt mượt mắt, không bị giật cục như lỗi nhảy hình.',
      extraL: 'Ví dụ tại bàn: Cảnh 1 đặt máy chính diện nói mở đầu; Cảnh 2 dời máy sang chéo 45 độ quay cận đôi tay đang thao tác trên sản phẩm.'
    },
    xay_kenh: {
      num: '90%', unit: 'TỶ LỆ KHÁCH MUA THẬT XEM THẦM', icon: 'ico_eye',
      l1S: 'Khách có tiền chỉ lặng lẽ xem bài.',
      l2S: 'Họ hiếm bấm thích nhưng nhắn thẳng Zalo.',
      l1M: 'Chín mươi phần trăm người thực sự trả tiền mua dịch vụ không bình luận công khai dưới bài.',
      l2M: 'Họ âm thầm xem kỹ tay nghề qua nhiều tuần, lưu bài lại rồi gửi riêng cho người nhà trước khi nhắn đặt lịch.',
      extraL: 'Ví dụ thực tế: Đừng xóa bài chia sẻ chuyên môn chỉ vì ít lượt thả tim; hãy kiểm tra số lượt lưu bài và tin nhắn hỏi trực tiếp tại quầy.'
    },
    kinh_doanh: {
      num: '3 giây', unit: 'NHỊP MỞ ĐẦU TIN NHẮN PHẢN HỒI', icon: 'ico_clock',
      l1S: 'Trả lời thẳng câu khách hỏi ở dòng đầu.',
      l2S: 'Đừng gửi văn mẫu chào hỏi dài dòng.',
      l1M: 'Ba giây đầu khi mở tin nhắn quyết định khách đọc tiếp hay đóng cuộc trò chuyện lại.',
      l2M: 'Hãy báo thẳng tình trạng còn lịch và mức phí dự kiến ngay câu mở đầu thay vì bắt khách trả lời vòng vo.',
      extraL: 'Ví dụ tại cơ sở: Khách hỏi giá làm gói cơ bản — nhắn rõ mức phí trọn gói và thời gian làm mất 45 phút trước khi hỏi thêm thông tin phụ.'
    },
    ai: {
      num: '80%', unit: 'THỜI GIAN NHÁP THÔ ĐƯỢC RÚT GỌN', icon: 'ico_ai',
      l1S: 'Bớt tám phần công ngồi gõ bản nháp.',
      l2S: 'Dành sức kiểm tra số liệu và câu chuyện thật.',
      l1M: 'Tám mươi phần trăm thời gian ngồi trước trang giấy trắng được gỡ bỏ nhờ bản ghi âm giọng nói.',
      l2M: 'Bạn chỉ tốn ba phút kể miệng sau ca làm, trợ lý máy xếp thành khung bài sạch sẽ để bạn đọc duyệt lần cuối.',
      extraL: 'Ví dụ thực hành: Thay vì mất một tiếng buổi tối gõ từng dòng, hãy thu âm lúc dọn quầy chiều rồi sáng hôm sau dành mười phút chỉnh câu chữ.'
    }
  };

  var S09 = {
    id: 'S09',
    slug: 'S09_so_neo_don',
    category: 'D2',
    name: 'Một con số neo khổng lồ',
    legacy: 'Mới bổ sung',
    use_when: 'Nhấn mạnh duy nhất một mốc số học quan trọng (3 giây, 30°, 90%) để người học nhớ ngay.',
    avoid_when: 'Cần so sánh bảng nhiều chỉ số hoặc phân tích cơ cấu nhiều phần trăm cùng lúc.',
    routing: { intent: 'Tuyên bố', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Có số liệu %' },
    fields: [
      { name: 'giant_number', label: 'Con số neo 190px bên trái', max_words: { S: 2, M: 6, L: 7 } },
      { name: 'line_one', label: 'Dòng giải nghĩa chính bên phải', max_words: { S: 9, M: 18, L: 20 } },
      { name: 'line_two', label: 'Dòng ứng dụng thực tế bên phải', max_words: { S: 10, M: 26, L: 72 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S09_DATA, o.industry);
      var l1 = o.density === 'S' ? d.l1S : d.l1M;
      var l2 = o.density === 'S' ? d.l2S : d.l2M;

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:84px 120px;display:flex;align-items:center;justify-content:space-between;gap:64px;">' +
        '<div style="width:42%;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;">' +
          (o.density === 'S' ? '' : '<div style="display:inline-flex;align-items:center;gap:12px;margin-bottom:22px;color:var(--c-accent);">' + kit(d.icon, 44, 40, 'var(--c-accent)') + '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;letter-spacing:0.08em;">' + d.unit + '</span></div>') +
          '<div style="font-family:var(--f-anchor);font-size:190px;font-weight:800;line-height:0.94;letter-spacing:-0.03em;color:var(--c-accent);">' + d.num + '</div>' +
        '</div>' +
        '<div style="width:3px;height:400px;background:var(--c-border);position:relative;flex-shrink:0;">' +
          '<div style="position:absolute;top:0;left:-1.5px;width:6px;height:110px;border-radius:6px;background:var(--c-accent);"></div>' +
        '</div>' +
        '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;">' +
          '<div style="font-family:var(--f-disp);font-size:46px;font-weight:700;line-height:1.24;color:var(--c-ink);">' + l1 + '</div>' +
          '<div style="font-size:28px;line-height:1.5;color:var(--c-muted);margin-top:22px;">' + l2 + '</div>' +
          (o.density === 'L' ? '<div style="margin-top:32px;padding:22px 28px;border-radius:18px;background:var(--c-surface);border:1.5px solid var(--c-border);font-size:23px;line-height:1.48;color:var(--c-ink);">' + d.extraL + '</div>' : '') +
        '</div>' +
      '</div>';
    }
  };

  var S10_DATA = {
    quay_dung: {
      qS: 'Điều gì làm bạn ngại bấm nút quay nhất lúc này?',
      qM: 'Khi đặt điện thoại trước mặt tại bàn làm việc, điều gì thường làm bạn chần chừ chưa bấm nút ghi hình?',
      c1S: 'A · Sợ quên lời đang nói', c2S: 'B · Thấy góc ngồi còn bừa',
      c1M: 'Góc nhìn A · Sợ đang nói giữa chừng bị vấp chữ phải quay lại từ đầu',
      c2M: 'Góc nhìn B · Thấy ánh sáng và bàn làm việc chưa gọn nên ngại lên hình',
      guideL: 'Gợi ý thảo luận 2 phút: Hãy quay sang người ngồi cạnh và chia sẻ đúng một tình huống gần nhất khiến bạn tắt máy cất đi.'
    },
    xay_kenh: {
      qS: 'Khách gần nhất biết đến cửa hàng bạn từ đâu?',
      qM: 'Ba vị khách gần nhất nhắn Zalo đặt lịch đã xem bài viết nào của bạn trước khi quyết định liên hệ?',
      c1S: 'A · Xem bài hướng dẫn nghề', c2S: 'B · Nhờ người quen gửi bài',
      c1M: 'Góc nhìn A · Xem chuỗi bài giải đáp thắc mắc thực tế trên trang cá nhân',
      c2M: 'Góc nhìn B · Được bạn bè từng làm dịch vụ gửi đường dẫn video qua tin nhắn riêng',
      guideL: 'Gợi ý thảo luận 2 phút: Thử mở lại tin nhắn của vị khách tuần trước xem câu đầu tiên họ hỏi bạn là về giá hay về cách làm.'
    },
    kinh_doanh: {
      qS: 'Khi báo giá xong khách im lặng, bạn thường làm gì?',
      qM: 'Sau khi gửi bảng báo giá chi tiết mà khách xem tin nhắn chưa trả lời ngay, bước tiếp theo bạn thường xử lý thế nào?',
      c1S: 'A · Nhắn hỏi dồn ngay tối đó', c2S: 'B · Gửi thêm mẫu ca tương tự',
      c1M: 'Góc nhìn A · Nhắn giục hỏi xem khách có ưng mức giá vừa báo hay không',
      c2M: 'Góc nhìn B · Để khách thong thả một ngày rồi gửi thêm một ca làm thật tương đồng',
      guideL: 'Gợi ý thảo luận 2 phút: Đặt mình vào vị trí người đi mua hàng gia đình, kiểu tin nhắn hỏi thăm nào khiến bạn thấy dễ chịu và tôn trọng?'
    },
    ai: {
      qS: 'Khâu nào đang ngốn nhiều thời gian viết bài nhất của bạn?',
      qM: 'Mỗi lần ngồi viết bài chia sẻ cuối ngày, công đoạn nào đang lấy mất của bạn nhiều thời gian và sức lực nhất?',
      c1S: 'A · Nghĩ câu mở đầu bài', c2S: 'B · Gom ý rời thành đoạn',
      c1M: 'Góc nhìn A · Ngồi mãi chưa viết xong câu mở đầu sao cho tự nhiên không sáo rỗng',
      c2M: 'Góc nhìn B · Có sẵn nhiều ý trong đầu nhưng xếp thành bài hoàn chỉnh mất cả tiếng',
      guideL: 'Gợi ý thảo luận 2 phút: Chọn đúng một khâu tốn sức nhất trên đây để lát nữa giao thử cho trợ lý máy xử lý tại lớp.'
    }
  };

  var S10 = {
    id: 'S10',
    slug: 'S10_cau_hoi_mo',
    category: 'D2',
    name: 'Câu hỏi mở thảo luận hội trường',
    legacy: 'K16',
    use_when: 'Tạm dừng mạch giảng sau 5–6 slide để học viên suy ngẫm và giơ tay chia sẻ góc nhìn.',
    avoid_when: 'Câu hỏi đóng chỉ trả lời Có/Không hoặc đặt liên tiếp hai câu hỏi gây loãng nhịp.',
    routing: { intent: 'Tuyên bố', so_muc: '2 vế đối lập', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'open_question', label: 'Câu hỏi lớn 54px giữa khoảng trắng', max_words: { S: 12, M: 26, L: 28 } },
      { name: 'viewpoint_chips', label: 'Hai chip gợi ý góc nhìn A / B', max_words: { S: 12, M: 32, L: 36 } },
      { name: 'discussion_guide', label: 'Hướng dẫn thảo luận hội trường', max_words: { S: 0, M: 4, L: 36 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S10_DATA, o.industry);
      var q = o.density === 'S' ? d.qS : d.qM;
      var c1 = o.density === 'S' ? d.c1S : d.c1M;
      var c2 = o.density === 'S' ? d.c2S : d.c2M;

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:80px 136px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">' +
        '<div style="display:flex;flex-direction:column;align-items:center;gap:14px;">' +
          '<div style="width:84px;height:84px;border-radius:50%;background:var(--c-accent-soft);display:flex;align-items:center;justify-content:center;">' +
            kit('bdg_q', 50, 50, 'var(--c-accent)') +
          '</div>' +
          (o.density === 'S' ? '' : '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);letter-spacing:0.12em;">CÂU HỎI MỞ HỘI TRƯỜNG</div>') +
        '</div>' +
        '<div style="font-family:var(--f-disp);font-size:54px;font-weight:600;line-height:1.28;color:var(--c-ink);max-width:1420px;margin:auto 0;">' + q + '</div>' +
        '<div style="width:100%;max-width:1440px;display:flex;flex-direction:column;gap:20px;align-items:center;">' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;width:100%;">' +
            '<div style="padding:22px 30px;border-radius:999px;background:var(--c-surface);border:1.5px solid var(--c-border);font-size:23px;font-weight:500;color:var(--c-ink);display:flex;align-items:center;justify-content:center;gap:12px;">' +
              '<span style="width:12px;height:12px;border-radius:50%;background:var(--c-accent);flex-shrink:0;"></span><span>' + c1 + '</span></div>' +
            '<div style="padding:22px 30px;border-radius:999px;background:var(--c-surface);border:1.5px solid var(--c-border);font-size:23px;font-weight:500;color:var(--c-ink);display:flex;align-items:center;justify-content:center;gap:12px;">' +
              '<span style="width:12px;height:12px;border-radius:50%;background:var(--c-good);flex-shrink:0;"></span><span>' + c2 + '</span></div>' +
          '</div>' +
          (o.density === 'L' ? '<div style="font-size:22px;color:var(--c-muted);line-height:1.45;max-width:1160px;padding-top:6px;">' + d.guideL + '</div>' : '') +
        '</div>' +
      '</div>';
    }
  };

  var LEAF_SVG = '<svg width="136" height="54" viewBox="0 0 136 54" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;color:var(--c-accent);">' +
    '<path d="M18 40 C 48 38, 86 26, 118 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M44 35 C 38 22, 48 13, 58 20 C 55 30, 49 34, 44 35 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M68 29 C 64 16, 75 9, 84 16 C 80 25, 73 28, 68 29 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M92 22 C 90 11, 100 6, 108 12 C 104 19, 97 21, 92 22 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M56 33 C 63 43, 76 45, 82 36 C 73 32, 63 32, 56 33 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" opacity="0.75"/>' +
    '<path d="M82 25 C 89 34, 101 35, 106 27 C 98 24, 89 24, 82 25 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" opacity="0.75"/>' +
  '</svg>';

  var S11_DATA = {
    quay_dung: {
      lines: [
        'Món ngon ăn quá cũng đầy',
        'Giảng dư khách rối xin thầy xem sau',
        'Giữ phần cốt lõi nhớ lâu',
        'Việc làm sáng tỏ từ câu mở đầu'
      ],
      footM: 'Cắt bớt cảnh thừa, giữ đúng một ý sáng rõ ngay từ giây đầu tiên.',
      footL: 'Mỗi video ngắn chỉ nên gói trọn một thao tác làm nghề rõ ràng; khi bỏ hết lời rào đón rườm rà, người xem tự khắc nhớ lâu và làm theo được ngay. Hãy kiểm tra lại ba giây đầu của cảnh quay xem đã vào thẳng việc chính hay chưa.'
    },
    xay_kenh: {
      lines: [
        'Người xem lặng lẽ đi qua',
        'Thấy người làm thật bên nhà bấy lâu',
        'Chẳng cần lời lẽ cao sâu',
        'Mỗi câu chuyện mộc bắc cầu mến thương'
      ],
      footM: 'Sự đều đặn và chân thật giữ chân khách lâu hơn mọi lời quảng cáo ồn ào.',
      footL: 'Khách hàng ghé qua trang của bạn nhiều lần trong im lặng; chính những buổi làm việc bình dị không tô vẽ là sợi dây gắn kết bền chặt nhất. Cứ giữ nhịp đăng bài đều đặn mỗi tuần như mở cửa đón khách quen.'
    },
    kinh_doanh: {
      lines: [
        'Mua hàng đâu chỉ vì tiền',
        'Khách cần rõ việc mới yên tấm lòng',
        'Báo nhau thẳng thắn đôi dòng',
        'Thuận mua vừa bán ấm trong cửa nhà'
      ],
      footM: 'Rõ ràng trước sau giúp cả người bán lẫn người mua đều nhẹ lòng.',
      footL: 'Làm ăn đường dài quý nhất ở sự thẳng thắn trước khi nhận tiền; hai bên hiểu rõ phần việc của nhau thì sau ngày bàn giao vẫn còn quý mến. Một tin nhắn báo trước giới hạn gói làm luôn đáng giá hơn vạn lời hứa suông.'
    },
    ai: {
      lines: [
        'Máy nhanh đỡ việc đôi phần',
        'Chuyện đời vẫn đợi tự thân kể cùng',
        'Ghi âm giữ giọng ung dung',
        'Ý thô máy xếp ta dùng thảnh thơi'
      ],
      footM: 'Để máy gánh phần sắp chữ, còn hơi ấm câu chuyện giữ lại cho người làm nghề.',
      footL: 'Công cụ sinh ra để bạn đỡ mỏi lưng cuối ngày chứ không phải để thay thế tiếng nói riêng; cứ thong thả kể chuyện thật rồi nhờ máy dọn gọn. Giữ lại vài cách gọi thân thuộc tại cửa hàng để khách đọc lên nhận ra bạn ngay.'
    }
  };

  var S11 = {
    id: 'S11',
    slug: 'S11_tho_luc_bat',
    category: 'D2',
    name: 'Khoảng lặng bốn câu thơ lục bát',
    legacy: 'K15',
    use_when: 'Khép lại một phần dài hoặc tạo nhịp nghỉ lắng đọng bằng bốn câu lục bát đúc kết nghề.',
    avoid_when: 'Đang ở giữa chuỗi số liệu kỹ thuật gấp gáp hoặc lạm dụng nhiều lần trong cùng một buổi.',
    routing: { intent: 'Tuyên bố', so_muc: '1 tâm điểm', so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–120 từ)', co_anh_so: 'Thuần chữ' },
    fields: [
      { name: 'leaf_sketch', label: 'Ký họa nhánh lá mảnh phía trên', max_words: { S: 0, M: 3, L: 4 } },
      { name: 'luc_bat_poem', label: 'Bốn câu thơ lục bát chuẩn vần 44px', max_words: { S: 28, M: 28, L: 28 } },
      { name: 'quiet_reflection', label: 'Lời lắng đọng cuối trang', max_words: { S: 0, M: 18, L: 52 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d = pick(S11_DATA, o.industry);
      var poemHtml = d.lines.map(function (ln, idx) {
        var isSix = idx % 2 === 0;
        return '<div style="font-family:var(--f-poem);font-size:44px;font-weight:700;line-height:1.62;color:var(--c-ink);' +
          (isSix ? 'padding-left:42px;' : 'padding-left:0;') + '">' + ln + '</div>';
      }).join('');

      var foot = o.density === 'S' ? '' :
        '<div style="max-width:1060px;margin-top:34px;padding-top:24px;border-top:1px solid var(--c-border);font-size:24px;line-height:1.52;color:var(--c-muted);font-style:italic;">' +
          (o.density === 'L' ? d.footL : d.footM) +
        '</div>';

      return '<div style="width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);padding:68px 112px;display:flex;align-items:center;justify-content:center;">' +
        '<div style="width:100%;height:100%;border:1.5px solid var(--c-border);border-radius:28px;padding:56px 96px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">' +
          '<div style="margin-bottom:28px;display:flex;flex-direction:column;align-items:center;gap:10px;">' +
            LEAF_SVG +
            (o.density === 'S' ? '' : '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);letter-spacing:0.14em;">KHOẢNG LẶNG NHỚ LÂU</span>') +
          '</div>' +
          '<div style="text-align:left;display:inline-block;">' + poemHtml + '</div>' +
          foot +
        '</div>' +
      '</div>';
    }
  };

  window.registerSlideFrames([S07, S08, S09, S10, S11]);
})();
