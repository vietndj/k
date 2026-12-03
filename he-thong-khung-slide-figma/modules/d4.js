// Danh mục D4 (S16..S20) — So sánh, Chuyển hóa & Đối chiếu Đa chiều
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
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;margin-bottom:24px;">' +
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
      '<div style="width:100%;height:100%;box-sizing:border-box;padding:56px 96px;background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;position:relative;">' +
        innerHtml +
      '</div>'
    );
  }

  // ============================================================================
  // S16 — Đối chiếu 2 cột sai × và đúng ✓ (K05 & K06)
  // ============================================================================
  var S16_DATA = {
    quay_dung: {
      crumb: 'III › 3.1 › ĐỐI CHIẾU THAO TÁC MÁY',
      heading: { S: 'Cầm tay rung lắc và đặt máy tĩnh ngang mắt', M: 'Khác biệt giữa thói quen cầm điện thoại đi quanh phòng và khóa khung tĩnh', L: 'Đối chiếu trực diện thói quen vừa đi vừa lia máy làm nhòe hình với cách đặt chân máy tĩnh chuẩn chỉn chu' },
      badTitle: 'Cầm tay lia máy liên tục',
      goodTitle: 'Đặt chân máy tĩnh ngang mắt',
      bad: {
        S: ['Vừa nói vừa lia ngang dọc', 'Ống kính 0.5x sát mặt', 'Thu tiếng xa không cài mic'],
        M: ['Vừa nói vừa đảo tay lia máy làm người xem chóng mặt.', 'Mở góc 0.5x dí gần khiến gương mặt và rìa bàn bị cong.', 'Đứng cách điện thoại 2 mét làm giọng nói mỏng và vang.'],
        L: ['Vừa giải thích vừa quơ điện thoại qua lại khiến hình bị nhòe nét ngay đoạn quan trọng.', 'Dùng ống kính góc rộng 0.5x đặt sát dưới 50cm làm tỷ lệ khuôn mặt biến dạng thiếu tự nhiên.', 'Thu âm trực tiếp bằng loa máy từ khoảng cách xa khiến tiếng quạt trần át cả lời tư vấn.'],
        resS: 'Lướt bỏ trong 3 giây đầu',
        resM: 'Hệ quả: Mỏi mắt, người lạ lướt qua ngay ở 3 giây đầu.',
        resL: 'Hệ quả thực tế: Người xem mỏi mắt và mất thiện cảm dù món hàng bên ngoài làm rất kỹ.'
      },
      good: {
        S: ['Giữ tĩnh khung ít nhất 5 giây', 'Chọn 1x hoặc 2x lùi 1 mét', 'Kẹp mic áo cách cổ 15cm'],
        M: ['Cố định chân máy, mỗi cảnh giữ yên tối thiểu 5 giây.', 'Chọn tiêu cự 1x hoặc 2x đặt cách người một sải tay.', 'Gắn mic thu âm lên cổ áo để giọng ấm và rõ từng chữ.'],
        L: ['Khóa chặt điện thoại trên chân máy, mỗi góc cảnh giữ tĩnh trọn 5 giây rồi mới dời chân đổi góc.', 'Chuyển về tiêu cự 1x hoặc 2x cách người 90cm giúp gương mặt gọn gàng và sản phẩm đúng tỷ lệ thật.', 'Cài mic không dây cách miệng một gang tay để lời nói dày ấm như đang trò chuyện đối diện.'],
        resS: 'Xem trọn bài, nhớ rõ mặt',
        resM: 'Kết quả: Hình êm mắt, khách nghe trọn lời giải thích.',
        resL: 'Kết quả thực tế: Khung hình đàng hoàng tạo sự tin cậy ngay từ cái nhìn đầu tiên.'
      }
    },
    xay_kenh: {
      crumb: 'III › 3.2 › ĐỐI CHIẾU ĐỀ TÀI KÊNH',
      heading: { S: 'Chạy theo xu hướng lạ và kể việc nghề hằng ngày', M: 'Hai hướng làm kênh: chạy theo trào lưu vui nhộn hay giải đáp việc thật?', L: 'Đối chiếu kết quả sau 3 tháng giữa kênh chạy theo trào lưu giải trí và kênh đều đặn trả lời câu hỏi người mua' },
      badTitle: 'Chạy theo trào lưu giải trí',
      goodTitle: 'Giải đáp việc thật tại cửa hàng',
      bad: {
        S: ['Đóng tình huống hài lệch nghề', 'Đếm lượt xem nhưng vắng tin nhắn', 'Nhanh đuối sức sau 2 tuần'],
        M: ['Quay video vui nhộn theo nhạc hot không liên quan sản phẩm.', 'Có hàng vạn lượt xem từ học sinh nhưng không ai hỏi mua.', 'Mỗi tuần lại loay hoay săn nhạc mới rất tốn thời gian.'],
        L: ['Bỏ cả buổi chiều tập diễn lại các đoạn thoại hài hước trên mạng nhưng khách xem xong không biết bạn bán gì.', 'Thu hút đám đông vào bình luận trêu đùa rôm rả nhưng hộp tin nhắn hỏi đặt lịch vẫn trống trơn.', 'Phải gồng mình đóng vai khác hẳn tính cách thật nên chỉ sau vài tuần đã nản lòng bỏ dở kênh.'],
        resS: 'Đông lượt xem, 0 khách mua',
        resM: 'Hệ quả: Đông người xem cho vui nhưng không ra đơn hàng.',
        resL: 'Hệ quả thực tế: Tốn nhiều công sức ghi hình nhưng tệp người theo dõi lệch hẳn nhóm khách có tiền.'
      },
      good: {
        S: ['Quay cận cảnh kiểm hàng thật', 'Trả lời đúng câu khách hay lo', 'Nhẹ nhàng làm đều cả năm'],
        M: ['Ghi lại chính thao tác chọn nguyên liệu và tư vấn tại quầy.', 'Mỗi clip tháo gỡ gọn một thắc mắc khách vừa nhắn chiều nay.', 'Nói đúng việc quen tay nên 15 phút là xong một bài đăng.'],
        L: ['Bật máy ghi lại đúng công đoạn pha chế, đóng gói hoặc sửa hàng đang diễn ra thật mỗi sáng tại cơ sở.', 'Lấy nguyên văn câu băn khoăn của khách trong Zalo làm chủ đề nên người đang cần mua dừng lại xem ngay.', 'Không cần diễn xuất cầu kỳ, cứ làm nghề đến đâu kể thật đến đấy nên giữ được nhịp đều suốt cả năm.'],
        resS: 'Ít ồn ào, đều khách thật',
        resM: 'Kết quả: Lượt xem vừa phải nhưng tin nhắn đặt hàng về đều.',
        resL: 'Kết quả thực tế: Thu hút đúng nhóm khách nghiêm túc âm thầm xem kỹ rồi nhắn thẳng đặt cọc.'
      }
    },
    kinh_doanh: {
      crumb: 'III › 3.3 › ĐỐI CHIẾU CÁCH BÁO GIÁ',
      heading: { S: 'Giảm giá đua theo chợ và chứng minh công làm kỹ', M: 'Hai phản xạ trước câu chê đắt: tự hạ giá bán hay cho xem quy chuẩn?', L: 'Đối chiếu cách xử lý khi khách so bì giá rẻ: cắt xén lợi nhuận để chiều khách hay minh bạch chất lượng cốt liệu' },
      badTitle: 'Tự hạ giá để giữ khách bằng mọi cách',
      goodTitle: 'Giữ nguyên giá, mở rõ quy chuẩn làm',
      bad: {
        S: ['Vội bớt tiền ngay khi khách chê', 'Cắt giảm nguyên liệu bù chi phí', 'Toàn khách săn rẻ quay lại đòi thêm'],
        M: ['Khách vừa bảo bên kia rẻ hơn đã vội vàng tự giảm giá theo.', 'Lãi mỏng buộc phải đổi sang phụ liệu loại hai kém bền hơn.', 'Khách quen thói mặc cả, giới thiệu thêm bạn bè cũng đòi bớt.'],
        L: ['Vừa nghe khách nhắn chỗ khác bán nửa tiền đã cuống cuồng giảm giá ngay mà chưa kịp hỏi rõ quy cách bên kia.', 'Biên lợi nhuận bị bào mòn khiến cơ sở không còn kinh phí bảo hành chu đáo và nâng cấp tay nghề thợ.', 'Thu hút toàn nhóm khách chỉ nhìn giá thấp nhất, sẵn sàng rời bỏ cửa hàng ngay khi nơi khác giảm thêm vài chục nghìn.'],
        resS: 'Làm vất vả, mất uy tín lâu dài',
        resM: 'Hệ quả: Càng làm nhiều càng đuối sức, khó giữ chất lượng.',
        resL: 'Hệ quả thực tế: Bận rộn từ sáng tới khuya nhưng cuối tháng cộng sổ không dư được bao nhiêu.'
      },
      good: {
        S: ['Đặt hai mẫu tốt – thường cạnh nhau', 'Nói rõ thời gian và độ bền thật', 'Giữ vững khung giá niêm yết'],
        M: ['Quay video đặt mẫu cốt liệu loại một cạnh hàng phổ thông.', 'Giải thích rõ khoản chênh lệch nằm ở độ bền và khâu bảo hành.', 'Báo giá nhất quán với mọi khách để giữ sự công bằng đàng hoàng.'],
        L: ['Cầm trực tiếp hai mẫu hàng cắt ngang lớp ruột bên trong dưới ánh sáng thật để khách tự thấy độ dày mỏng khác nhau.', 'Chỉ rõ từng công đoạn kiểm tra thủ công và cam kết sửa miễn phí nếu phát sinh lỗi trong quá trình sử dụng.', 'Giữ đúng bảng giá niêm yết cho mọi người mua, tặng kèm hướng dẫn bảo quản kỹ lưỡng thay vì bớt tiền mặt.'],
        resS: 'Lọc đúng khách trân trọng nghề',
        resM: 'Kết quả: Khách hiểu giá trị, yên tâm chuyển khoản đặt làm.',
        resL: 'Kết quả thực tế: Đón đúng tệp khách lịch sự, tin tưởng tay nghề và gắn bó lâu dài nhiều năm.'
      }
    },
    ai: {
      crumb: 'III › 3.4 › ĐỐI CHIẾU CÁCH DÙNG AI',
      heading: { S: 'Ra lệnh một dòng chung chung và nạp sẵn dữ liệu thật', M: 'Khác biệt giữa người phó mặc cho AI bịa chữ và người dùng AI gỡ băng', L: 'Đối chiếu hai cách ứng dụng trợ lý AI viết bài: gõ lệnh ngắn nhờ máy nghĩ hộ với quy trình nạp ghi âm thực tế' },
      badTitle: 'Nhờ AI tự nghĩ ý và viết trọn bài',
      goodTitle: 'Thu âm chuyện thật rồi nhờ AI xếp ý',
      bad: {
        S: ['Gõ 1 câu lệnh ngắn ngủi mơ hồ', 'Máy tự bịa ví dụ không có thật', 'Mất nhiều giờ ngồi sửa lại từ đầu'],
        M: ['Chỉ gõ yêu cầu viết bài bán hàng hấp dẫn mà không đưa chất liệu.', 'Văn bản sinh ra đầy khẩu hiệu sáo rỗng và chi tiết xa lạ.', 'Đọc lên thấy sượng nên cuối cùng lại xóa hết tự gõ tay.'],
        L: ['Giao trắng cho máy tính với một dòng lệnh cụt lủn khiến AI phải lấy các mẫu quảng cáo chung chung trên mạng đắp vào.', 'Xuất hiện những tình huống hư cấu và con số thống kê lạ hoắc không hề khớp với thực tế vận hành tại cửa hàng.', 'Tốn 45 phút đọc đi sửa lại từng câu văn dịch máy cứng nhắc, mệt hơn cả lúc tự ngồi viết như cũ.'],
        resS: 'Bài nhạt nhòa, tốn công sửa lại',
        resM: 'Hệ quả: Văn phong xa lạ, người quen đọc biết ngay bài chép.',
        resL: 'Hệ quả thực tế: Càng đăng nhiều bài tự động càng làm giảm sự gần gũi vốn có của chủ cơ sở.'
      },
      good: {
        S: ['Ghi âm 3 phút chuyện vừa gặp', 'Dán kèm 2 bài cũ làm mẫu giọng', 'Tự tay chốt lại câu kết cuối bài'],
        M: ['Nói tự nhiên vào điện thoại 3 phút về ca khách vừa tư vấn xong.', 'Yêu cầu AI giữ nguyên từ vựng gốc, chỉ chia lại thành 3 đoạn rõ.', 'Đọc to thành tiếng lần cuối và thêm chi tiết thật tại quầy.'],
        L: ['Ngay lúc vừa đóng cửa hàng, bật ghi âm kể lại câu chuyện khách vừa hỏi chiều nay bằng đúng lời ăn tiếng nói tự nhiên.', 'Đưa bản gỡ băng kèm 2 bài viết cũ tâm đắc nhất để AI chỉ làm nhiệm vụ lọc bỏ từ thừa và sắp xếp bố cục.', 'Tự tay gọt lại câu mở đầu và câu kết để giữ trọn hơi ấm cá nhân, hoàn thành bài đăng chỉ trong 10 phút.'],
        resS: 'Nhanh gọn, giữ nguyên giọng thật',
        resM: 'Kết quả: Xong bài trong 10 phút mà vẫn chuẩn giọng mình.',
        resL: 'Kết quả thực tế: Nhẹ đầu óc mỗi tối mà bài đăng vẫn mộc mạc, sắc nét đúng chất người làm nghề.'
      }
    }
  };

  var FRAME_S16 = {
    id: 'S16',
    slug: 'S16_dung_sai_2_cot',
    category: 'D4',
    name: 'Đối chiếu 2 cột sai × và đúng ✓',
    legacy: 'K05 & K06',
    use_when: 'Đặt cạnh nhau thói quen cũ dễ hỏng việc và thao tác làm đúng để người học nhận ra và sửa ngay tại bàn.',
    avoid_when: 'Cả hai phương án đều hợp lý tùy hoàn cảnh (khi đó nên chuyển sang S18 hoặc S20).',
    routing: {
      intent: 'So sánh',
      so_muc: '2 vế đối lập (Sai × / Đúng ✓)',
      so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)',
      co_anh_so: 'Thuần chữ'
    },
    fields: [
      { name: 'crumb', label: 'Đường dẫn đầu trang', max_words: { S: 4, M: 5, L: 6 } },
      { name: 'heading', label: 'Tiêu đề đối chiếu', max_words: { S: 8, M: 15, L: 22 } },
      { name: 'bad_points', label: 'Cột trái: 3 gạch đầu dòng Sai ×', max_words: { S: 10, M: 26, L: 46 } },
      { name: 'bad_result', label: 'Hộp kết quả đáy cột Sai', max_words: { S: 5, M: 12, L: 20 } },
      { name: 'good_points', label: 'Cột phải: 3 gạch đầu dòng Đúng ✓', max_words: { S: 10, M: 26, L: 46 } },
      { name: 'good_result', label: 'Hộp kết quả đáy cột Đúng', max_words: { S: 5, M: 12, L: 20 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S16_DATA[o.industry];
      var resKey = 'res' + o.density;

      function buildCol(isGood) {
        var tone = isGood ? 'var(--c-good)' : 'var(--c-bad)';
        var bdg = isGood ? 'bdg_check' : 'bdg_cross';
        var tag = isGood ? 'THAO TÁC ĐÚNG ✓' : 'THÓI QUEN CŨ ×';
        var title = isGood ? d.goodTitle : d.badTitle;
        var src = isGood ? d.good : d.bad;
        var mark = isGood ? '✓' : '×';
        var listHtml = src[o.density].map(function (line) {
          return (
            '<div style="display:flex;align-items:flex-start;gap:14px;font-size:23px;line-height:1.44;color:var(--c-ink);">' +
              '<span style="font-family:var(--f-mono);font-size:23px;font-weight:700;color:' + tone + ';flex-shrink:0;margin-top:1px;">' + mark + '</span>' +
              '<span>' + esc(line) + '</span>' +
            '</div>'
          );
        }).join('');

        return (
          '<div style="background:var(--c-surface);border:2.5px solid ' + tone + ';border-radius:24px;padding:32px 36px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;">' +
                '<div>' +
                  '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:' + tone + ';letter-spacing:0.05em;margin-bottom:6px;">' + tag + '</div>' +
                  '<div style="font-size:29px;font-weight:700;line-height:1.25;color:var(--c-ink);">' + esc(title) + '</div>' +
                '</div>' +
                '<div style="width:48px;height:48px;color:' + tone + ';flex-shrink:0;">' + kit(bdg) + '</div>' +
              '</div>' +
              '<div style="height:0;border-bottom:1.5px solid var(--c-border);margin:20px 0;"></div>' +
              '<div style="display:flex;flex-direction:column;gap:18px;">' + listHtml + '</div>' +
            '</div>' +
            '<div style="margin-top:22px;padding:16px 22px;border-radius:14px;background:var(--c-bg);border:1.5px ' + (isGood ? 'solid ' : 'dashed ') + tone + ';font-size:21px;font-weight:600;line-height:1.38;color:' + tone + ';">' +
              esc(src[resKey]) +
            '</div>' +
          '</div>'
        );
      }

      return wrapStage(
        renderTopBar(d.crumb, 'S16 · D4 WRONG VS RIGHT') +
        '<h2 style="margin:0 0 22px 0;font-family:var(--f-disp);font-size:40px;font-weight:600;line-height:1.18;color:var(--c-ink);flex-shrink:0;">' + esc(d.heading[o.density]) + '</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:stretch;">' +
          buildCol(false) +
          buildCol(true) +
        '</div>'
      );
    }
  };

  // ============================================================================
  // S17 — Chuyển hóa trước → sau có cầu nối thao tác
  // ============================================================================
  var S17_DATA = {
    quay_dung: {
      crumb: 'III › 3.2 › CHUYỂN HÓA GÓC MÁY',
      heading: { S: 'Dời chân lệch 30 độ xóa sạch vết cắt giật', M: 'Chỉ một bước dời chân máy giúp đoạn cắt ghép mượt mà tự nhiên', L: 'Cách xóa hẳn hiện tượng hình bị giật cục khi cắt bỏ câu nói vấp chỉ bằng một thao tác dời góc 30 độ' },
      before: {
        title: 'Giữ nguyên một góc thẳng mặt lúc cắt câu vấp',
        S: 'Cắt bỏ tiếng ờ à làm đầu người nói bị giật cục.',
        M: 'Khi cắt bỏ những khoảng ngập ngừng trên cùng một góc máy cố định, phần đầu và vai người nói bị nhảy khựng liên tục.',
        L: 'Quay độc một góc máy thẳng mặt từ đầu tới cuối khiến mỗi nhát cắt bỏ đoạn nghỉ lấy hơi đều để lại vết giật hình rất lộ trên màn hình.',
        foot: 'Trạng thái cũ: Lộ vết cắt ghép'
      },
      bridge: {
        S: 'Dời chân máy sang bên 30 độ',
        M: 'Dời chân máy lệch sang 30 độ và bấm gần hơn một nấc 2x',
        L: 'Giữ nguyên ghế ngồi, chỉ nhấc chân máy sang ngang một bước 30 độ hoặc chèn 4 giây cận tay cầm sản phẩm'
      },
      after: {
        title: 'Chuyển cảnh êm ái như có hai máy quay cùng lúc',
        S: 'Mạch hình liền lạc, mắt người xem theo dõi rất êm.',
        M: 'Mỗi lần sang ý mới khung hình chuyển nhẹ từ góc vừa sang góc cận, che kín toàn bộ vết cắt câu vấp bên dưới.',
        L: 'Mắt người xem đón nhận góc nhìn mới rất tự nhiên như chương trình quay hai máy, vừa che sạch vết cắt âm thanh vừa thấy rõ chi tiết món hàng.',
        foot: 'Kết quả mới: Liền mạch, sang và rõ nghề'
      }
    },
    xay_kenh: {
      crumb: 'III › 3.3 › CHUYỂN HÓA CÂU MỞ ĐẦU',
      heading: { S: 'Đổi câu tự giới thiệu sang câu gọi đúng việc', M: 'Thay đổi 3 giây đầu tiên giúp giữ chân người lạ xem hết video', L: 'Sự khác biệt rõ rệt về lượng người xem trọn bài khi đảo câu kết luận thực tế lên trước lời giới thiệu' },
      before: {
        title: 'Mở đầu bằng lời chào và tự giới thiệu cơ sở',
        S: 'Người lạ không thấy liên quan nên lướt qua ngay.',
        M: 'Dành 7 giây đầu nói xin chào mình là chủ cửa hàng A khiến người lạ chưa quen mặt lướt tay đi mất.',
        L: 'Mở máy lên theo thói quen chào cả nhà rồi kể dài dòng lịch sử cửa hàng làm 80% người xem mới rời đi trước khi nghe tới nội dung chính.',
        foot: 'Trước khi chỉnh: Rơi 80% người xem ở giây thứ 3'
      },
      bridge: {
        S: 'Đưa câu trả lời thẳng lên giây số 1',
        M: 'Cắt bỏ đoạn chào, đọc ngay câu thắc mắc lớn nhất của khách',
        L: 'Xóa thẳng 6 giây dạo đầu lúc cắt ghép, đẩy câu nói chạm đúng việc người mua đang phân vân lên giây đầu tiên'
      },
      after: {
        title: 'Khách khựng ngón tay lại nghe trọn lời giải thích',
        S: 'Nghe trúng việc mình cần nên dừng lại xem hết.',
        M: 'Người đang tìm mua nghe đúng tình huống của mình liền dừng lại xem hết 60 giây và bấm vào kênh xem tiếp.',
        L: 'Ngay giây đầu tiên người xem nhận ra video này tháo gỡ đúng chỗ họ đang vướng, nhờ vậy tỷ lệ xem trọn bài tăng gấp đôi mà không cần kỹ xảo.',
        foot: 'Sau khi chỉnh: Giữ đúng khách đang cần mua'
      }
    },
    kinh_doanh: {
      crumb: 'III › 3.4 › CHUYỂN HÓA TIN NHẮN TƯ VẤN',
      heading: { S: 'Đổi đoạn chữ thanh minh sang clip quay cận 15 giây', M: 'Thay tin nhắn giải thích dài bằng một đoạn video thực tế tại quầy', L: 'Cách tháo gỡ tâm lý chê đắt trong hộp tin nhắn chỉ bằng một thao tác gửi kèm đoạn quay cận 15 giây' },
      before: {
        title: 'Nhắn mười dòng chữ giải thích hàng bên mình tốt hơn',
        S: 'Khách đọc thấy dài dòng rồi im lặng không hồi âm.',
        M: 'Soạn cả đoạn văn dài thanh minh nguyên liệu nhập xịn khiến khách cảm giác người bán đang cố biện hộ cho giá cao.',
        L: 'Khi khách hỏi sao cao hơn chỗ khác, việc gửi một đoạn chữ dài toàn lời tự khen chỉ làm khách thêm nghi ngờ và ngừng trả lời tin nhắn.',
        foot: 'Trước khi chỉnh: Khách đọc xong rồi để trôi'
      },
      bridge: {
        S: 'Gửi 1 clip 15 giây đặt 2 mẫu cạnh nhau',
        M: 'Quay sẵn clip 15 giây dưới nắng thật đặt mẫu kỹ cạnh mẫu thường',
        L: 'Thay lời giải thích bằng 1 video cam thường 15 giây bẻ thử hoặc soi cận lớp cốt liệu của hai loại hàng ngay trên bàn'
      },
      after: {
        title: 'Mắt khách tự thấy độ chênh và yên tâm đặt cọc',
        S: 'Khách tự hiểu lý do chênh giá, chủ động chốt đơn.',
        M: 'Nhìn tận mắt độ dày dặn khác hẳn, khách gật đầu hiểu ngay tiền nào của nấy và hỏi lịch giao hàng.',
        L: 'Hình ảnh trung thực giúp khách tự đưa ra kết luận mà không thấy bị ép mua, giữ trọn thể diện cho cả người mua lẫn người làm nghề.',
        foot: 'Sau khi chỉnh: Chốt lịch nhẹ nhàng, không mặc cả'
      }
    },
    ai: {
      crumb: 'III › 3.5 › CHUYỂN HÓA BẢN NHÁP AI',
      heading: { S: 'Thêm 1 đoạn ghi âm thật biến bài máy thành bài mình', M: 'Đổi thao tác gõ phím ngắn sang đọc ghi âm 2 phút trước khi dùng AI', L: 'Chuyển hóa bản nháp khô cứng thành bài chia sẻ giàu sức nặng nhờ đổi đầu vào từ dòng lệnh sang lời kể thật' },
      before: {
        title: 'Gõ chủ đề ngắn ngủi bảo AI tự viết từ con số không',
        S: 'Bài viết tròn trịa nhưng rỗng, đọc giống hệt trăm nơi khác.',
        M: 'Chỉ nhập tiêu đề chung chung làm máy tự lắp ghép những câu sáo rỗng không có chút hơi thở công việc thật.',
        L: 'Bản nháp trả về toàn những lời khuyên sách vở ai cũng biết, thiếu hẳn câu chuyện thực tế tại cửa hàng nên đăng lên không ai tương tác.',
        foot: 'Trước khi chỉnh: Nhạt nhòa, thiếu dấu ấn riêng'
      },
      bridge: {
        S: 'Đọc 2 phút chuyện thật vào máy thu âm',
        M: 'Bật ghi âm kể lại đúng 1 ca khách vừa ghé rồi mới nhờ AI lọc ý',
        L: 'Dành đúng 120 giây nói tự nhiên vào điện thoại về tình huống vừa xử lý chiều nay, sau đó dán bản chữ thô cho AI gom đoạn'
      },
      after: {
        title: 'Bài đăng gọn gàng sắc nét mà vẫn ấm giọng người thật',
        S: 'Mạch ý sáng rõ, giữ nguyên từ ngữ đời thường của bạn.',
        M: 'Bài viết vừa có bố cục 3 phần gãy gọn dễ đọc, vừa giữ nguyên những chi tiết sống động chỉ bạn mới có.',
        L: 'Khách quen đọc tới đâu hình dung ngay giọng nói của bạn tới đó, còn bạn rút thời gian viết bài mỗi tối từ một tiếng xuống còn mười phút.',
        foot: 'Sau khi chỉnh: Nhanh gấp 4 lần, giữ trọn chất riêng'
      }
    }
  };

  var FRAME_S17 = {
    id: 'S17',
    slug: 'S17_truoc_sau_cau_noi',
    category: 'D4',
    name: 'Chuyển hóa trước → sau có cầu nối thao tác',
    legacy: 'Mới bổ sung',
    use_when: 'Chứng minh chỉ cần đổi đúng 1 thao tác cụ thể ở khâu giữa là trạng thái đầu ra thay đổi hẳn.',
    avoid_when: 'Quá trình thay đổi đòi hỏi một chuỗi dài 5–7 bước nối tiếp nhau.',
    routing: {
      intent: 'So sánh',
      so_muc: 'Trước (36%) → Cầu nối (18%) → Sau (46%)',
      so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)',
      co_anh_so: 'Thuần chữ'
    },
    fields: [
      { name: 'crumb', label: 'Đường dẫn đầu trang', max_words: { S: 4, M: 5, L: 6 } },
      { name: 'heading', label: 'Tiêu đề chuyển hóa', max_words: { S: 8, M: 15, L: 22 } },
      { name: 'before_state', label: 'Bên trái (36%): Trước khi chỉnh', max_words: { S: 8, M: 22, L: 38 } },
      { name: 'bridge_action', label: 'Cầu nối giữa: Đổi 1 thao tác cụ thể', max_words: { S: 6, M: 14, L: 24 } },
      { name: 'after_state', label: 'Bên phải (46%): Kết quả sau khi chỉnh', max_words: { S: 8, M: 24, L: 42 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S17_DATA[o.industry];

      return wrapStage(
        renderTopBar(d.crumb, 'S17 · D4 BEFORE → BRIDGE → AFTER') +
        '<h2 style="margin:0 0 22px 0;font-family:var(--f-disp);font-size:40px;font-weight:600;line-height:1.18;color:var(--c-ink);flex-shrink:0;">' + esc(d.heading[o.density]) + '</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:36fr 18fr 46fr;gap:22px;align-items:stretch;">' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:24px;padding:34px 32px;display:flex;flex-direction:column;justify-content:space-between;opacity:0.94;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);letter-spacing:0.05em;">TRƯỚC KHI CHỈNH</div>' +
            '<div>' +
              '<div style="font-size:28px;font-weight:700;line-height:1.28;color:var(--c-ink);">' + esc(d.before.title) + '</div>' +
              '<div style="margin-top:14px;font-size:22px;line-height:1.46;color:var(--c-muted);">' + esc(d.before[o.density]) + '</div>' +
            '</div>' +
            '<div style="padding-top:16px;border-top:1.5px dashed var(--c-border);font-family:var(--f-mono);font-size:20px;color:var(--c-muted);">' + esc(d.before.foot) + '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:8px 0;">' +
            '<div style="width:124px;height:58px;color:var(--c-accent);">' + kit('arr_arc') + '</div>' +
            '<div style="width:100%;box-sizing:border-box;background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:20px;padding:22px 18px;text-align:center;">' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);letter-spacing:0.04em;margin-bottom:10px;">ĐỔI 1 THAO TÁC</div>' +
              '<div style="font-size:21px;font-weight:700;line-height:1.38;color:var(--c-ink);">' + esc(d.bridge[o.density]) + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="background:var(--c-bg);border:3px solid var(--c-accent);border-radius:24px;padding:34px 36px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:inset 0 0 0 6px var(--c-accent-soft);">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;">' +
              '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);letter-spacing:0.05em;">KẾT QUẢ SAU KHI CHỈNH</span>' +
              '<span style="width:40px;height:40px;color:var(--c-good);">' + kit('bdg_check') + '</span>' +
            '</div>' +
            '<div>' +
              '<div style="font-size:31px;font-weight:700;line-height:1.26;color:var(--c-ink);">' + esc(d.after.title) + '</div>' +
              '<div style="margin-top:14px;font-size:23px;line-height:1.48;color:var(--c-ink);">' + esc(d.after[o.density]) + '</div>' +
            '</div>' +
            '<div style="padding-top:16px;border-top:1.5px solid var(--c-accent);font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">' + esc(d.after.foot) + '</div>' +
          '</div>' +
        '</div>'
      );
    }
  };

  // ============================================================================
  // S18 — Bảng đối chiếu đa tiêu chí ngang (K04)
  // ============================================================================
  var S18_DATA = {
    quay_dung: {
      crumb: 'III › 3.3 › CHỌN CÁCH THU ÂM',
      heading: { S: 'Nói trực tiếp lúc quay hay quay trước lồng tiếng sau?', M: 'Đặt lên bàn cân 2 cách ghi hình phổ biến nhất cho người mới bắt đầu', L: 'Bảng đối chiếu 4 tiêu chí thực tế giữa nói trực tiếp trước ống kính và quay cảnh làm việc rồi thu âm sau' },
      optA: 'Nói trực tiếp trước máy',
      optB: 'Quay cảnh trước, thu giọng sau',
      rows: [
        { c: 'Áp lực nhớ lời', aS: 'Dễ quên ý khi nhìn ống kính', bS: 'Đọc giấy thoải mái ở nhà', aM: 'Phải nhớ ý liên tục trong lúc giữ nét mặt tươi tỉnh.', bM: 'Cầm sườn bài trên tay đọc tự nhiên nên không sợ vấp.', aL: 'Vừa canh khung hình vừa nhớ câu tiếp theo khiến người mới dễ căng thẳng.', bL: 'Ghi hình tay làm việc bình thường, tối về ngồi phòng yên tĩnh đọc lại lời dẫn.' },
        { c: 'Yêu cầu môi trường', aS: 'Cần phòng thật yên tĩnh', bS: 'Quay nơi đông khách vẫn được', aM: 'Cửa hàng đang ồn tiếng xe cộ là phải ngừng chờ.', bM: 'Quay thoải mái giữa lúc đông khách vì chỉ lấy phần hình.', aL: 'Phụ thuộc nhiều vào độ yên tĩnh tại quầy và bắt buộc kẹp mic thu âm ngay lúc quay.', bL: 'Tận dụng được mọi cảnh nhộn nhịp ban ngày, phần tiếng thu riêng trong 3 phút buổi tối.' },
        { c: 'Độ gắn kết gương mặt', aS: 'Khách nhớ mặt chủ rất nhanh', bS: 'Cần chèn 3 giây mặt ở đầu bài', aM: 'Thấy trực tiếp khẩu hình và ánh mắt tạo thiện cảm nhanh.', bM: 'Nên có 3 giây đầu ngẩng lên chào rồi mới sang cảnh tay nghề.', aL: 'Rất hợp các bài chia sẻ quan điểm nghề sâu sắc cần nhìn thẳng vào mắt người nghe.', bL: 'Rất hợp các bài hướng dẫn thao tác, kiểm hàng, nấu nướng hoặc biến đổi trước – sau.' },
        { c: 'Tốc độ hoàn thành', aS: 'Quay đạt là cắt ghép xong ngay', bS: 'Thêm 5 phút khớp tiếng với hình', aM: 'Nói trôi chảy thì lúc cắt ghép gần như không phải sửa gì.', bM: 'Cần thêm vài phút đặt đoạn thu âm khớp đúng cảnh minh họa.', aL: 'Khi đã quen ống kính thì chỉ 10 phút bấm máy là có ngay thành phẩm đăng kênh.', bL: 'An toàn cho tuần đầu tiên làm kênh để ra sản phẩm đều đặn mà không bị nản.' }
      ],
      memo: { S: 'Mới làm chọn thu giọng sau; quen máy chuyển dần sang nói trực tiếp.', M: 'Gợi ý: 10 bài đầu hãy thu giọng sau cho quen nhịp, từ bài 11 bắt đầu nói trực tiếp 3 giây đầu.', L: 'Ghi nhớ: Không cần chọn cố định một kiểu; hãy kết hợp 3 giây nói trực tiếp đầu bài rồi chuyển sang lồng tiếng trên cảnh nghề.' }
    },
    xay_kenh: {
      crumb: 'III › 3.4 › CHỌN ĐỊNH DẠNG BÀI',
      heading: { S: 'Video ngắn 60 giây hay video dài 5 phút trên YouTube?', M: 'Đối chiếu vai trò của video dọc ngắn hạn và video ngang chiều sâu', L: 'So sánh 4 tiêu chí giữa định dạng dọc 60 giây thu hút người lạ và định dạng ngang 5–8 phút xây dựng lòng tin' },
      optA: 'Video dọc ngắn 60 giây',
      optB: 'Video ngang sâu 5–8 phút',
      rows: [
        { c: 'Vai trò chính', aS: 'Chạm tới người lạ lần đầu', bS: 'Thuyết phục khách đang phân vân', aM: 'Đưa hình ảnh cửa hàng tới hàng ngàn người chưa từng biết bạn.', bM: 'Giúp người đã biết bạn hiểu kỹ tay nghề để yên tâm đặt lịch.', aL: 'Mở rộng tệp người xem mới trong khu vực nhờ khả năng phân phối nhanh trên điện thoại.', bL: 'Đóng vai trò như buổi tư vấn kỹ lưỡng giúp khách giá trị cao tự tin ra quyết định.' },
        { c: 'Độ sâu thông tin', aS: 'Chỉ đủ 1 ý gọn gàng', bS: 'Giải thích trọn vẹn cả quy trình', aM: 'Mỗi bài chỉ giải quyết gọn một mẹo nhỏ hoặc một câu hỏi lẻ.', bM: 'Đủ thời gian phân tích đầu đuôi nguyên nhân và ví dụ thực tế.', aL: 'Bắt buộc gọt thật ngắn dưới 150 từ nên không thể trình bày các ca phức tạp nhiều bước.', bL: 'Trình bày thong thả từng bước kiểm tra, cho khách xem kỹ cả mặt phải lẫn mặt trái vấn đề.' },
        { c: 'Tuổi thọ nội dung', aS: 'Mạnh nhất trong 3–7 ngày đầu', bS: 'Còn người tìm xem suốt 2–3 năm', aM: 'Lượt xem dồn nhanh tuần đầu rồi nhường chỗ cho bài mới.', bM: 'Khách gõ tìm kiếm vẫn hiện ra đều đặn sau nhiều tháng đăng.', aL: 'Phù hợp nhịp nhắc nhớ mỗi tuần để khách luôn thấy cơ sở hoạt động sôi nổi.', bL: 'Trở thành tài sản tra cứu lâu dài, gửi thẳng link cho khách mới xem trước khi ghé.' },
        { c: 'Công sức chuẩn bị', aS: 'Quay gọn 15 phút tại bàn', bS: 'Cần dàn ý 3 phần rõ ràng', aM: 'Gặp tình huống hay tại quầy là rút điện thoại quay được ngay.', bM: 'Cần chuẩn bị mẫu vật trên bàn và ghi chú sẵn các mục chính.', aL: 'Nhẹ nhàng duy trì tuần 3 bài ngay giữa giờ nghỉ trưa mà không xáo trộn việc chính.', bL: 'Chỉ cần mỗi tháng làm kỹ 2 bài trụ cột cho những dịch vụ chủ lực của cơ sở.' }
      ],
      memo: { S: 'Dùng video ngắn đón người mới, dùng video dài giữ khách kỹ tính.', M: 'Gợi ý: Làm 3 clip dọc mỗi tuần để mở tệp và 2 video ngang mỗi tháng cho sản phẩm chính.', L: 'Ghi nhớ: Hai định dạng bổ trợ cho nhau; khách biết bạn qua clip 60 giây nhưng quyết định đặt mua sau khi xem bài phân tích 5 phút.' }
    },
    kinh_doanh: {
      crumb: 'III › 3.5 › CHỌN HƯỚNG BÁN HÀNG',
      heading: { S: 'Bán số lượng lớn giá mềm hay làm kỹ phục vụ tệp chọn lọc?', M: 'Đặt lên bàn cân hai mô hình vận hành cửa hàng để chọn đúng sức mình', L: 'Đối chiếu 4 tiêu chí vận hành thực tế giữa hướng đi số lượng lớn giá phổ thông và hướng làm kỹ phục vụ khách kỹ tính' },
      optA: 'Số lượng lớn · Giá phổ thông',
      optB: 'Làm kỹ · Phục vụ tệp chọn lọc',
      rows: [
        { c: 'Biên lợi nhuận / đơn', aS: 'Mỏng, lấy số lượng bù lại', bS: 'Đủ dày để chăm sóc chu đáo', aM: 'Lãi trên từng món thấp nên bắt buộc xoay vòng đơn thật nhanh.', bM: 'Đủ dư địa tài chính để tuyển chọn nguyên liệu tốt và bảo hành dài.', aL: 'Chỉ cần hụt đơn vài ngày mưa hoặc phát sinh hàng hoàn là ăn lẹm ngay vào vốn gốc.', bL: 'Mỗi đơn hàng đều có khoản dự phòng thỏa đáng cho khâu kiểm định và hậu mãi tận tâm.' },
        { c: 'Áp lực vận hành', aS: 'Đóng gói liên tục cả ngày', bS: 'Tập trung chất lượng từng ca', aM: 'Đội ngũ luôn căng sức xử lý hàng trăm tin nhắn giục giao nhanh.', bM: 'Làm việc có lịch hẹn trước nên giữ được sự tỉ mỉ trên từng món.', aL: 'Dễ rơi vào cảnh quá tải nhân sự giờ cao điểm và sai sót nhầm mã hàng khi đơn dồn.', bL: 'Chủ cơ sở kiểm soát sát sao từng sản phẩm xuất xưởng, tối về ngủ ngon không lo khiếu nại.' },
        { c: 'Độ gắn bó của khách', aS: 'Dễ rời đi khi nơi khác rẻ hơn', bS: 'Quay lại đều và giới thiệu bạn', aM: 'Khách mua vì giá mềm nên chênh 10 nghìn cũng sẵn sàng đổi chỗ.', bM: 'Đã ưng tay nghề là gắn bó nhiều năm và rủ người thân cùng làm.', aL: 'Phải chi tiền quảng cáo liên tục để bù lượng khách cũ rời đi theo các đợt khuyến mãi chợ.', bL: 'Tỷ lệ khách cũ quay lại và truyền miệng qua Zalo chiếm hơn một nửa doanh thu ổn định.' },
        { c: 'Yêu cầu làm nội dung', aS: 'Báo ưu đãi nhanh, dồn dập', bS: 'Kể sâu quy chuẩn và tay nghề', aM: 'Tập trung thông báo hàng mới về và các gói mua kèm tiết kiệm.', bM: 'Cần kiên nhẫn giải thích rõ chất liệu và cho xem cận cảnh làm thật.', aL: 'Hợp với cơ sở có kho bãi rộng và nguồn hàng nhập sỉ ổn định số lượng lớn.', bL: 'Rất hợp người làm nghề thủ công, dịch vụ chăm sóc cá nhân và cơ sở quy mô gọn.' }
      ],
      memo: { S: 'Nguồn lực gọn hãy chọn làm kỹ thay vì đua giảm giá.', M: 'Gợi ý: Cơ sở dưới 10 nhân sự nên chọn hướng làm kỹ để bảo vệ sức khỏe và biên lợi nhuận.', L: 'Ghi nhớ: Chọn hướng nào phải nhất quán từ cách quay video đến cách đón khách; tránh vừa nhận làm kỹ vừa phá giá theo chợ.' }
    },
    ai: {
      crumb: 'III › 3.6 › CHỌN CÁCH DÙNG CÔNG CỤ',
      heading: { S: 'Dùng AI viết nháp nội dung hay dùng AI tra cứu tổng hợp?', M: 'Hai vai trò khác hẳn nhau khi ứng dụng trợ lý AI vào công việc hằng ngày', L: 'Đối chiếu 4 tiêu chí giữa việc dùng AI tra cứu tóm tắt tài liệu dài và dùng AI biên tập lại lời nói của chính mình' },
      optA: 'Nhờ AI tra cứu & tóm tắt',
      optB: 'Nhờ AI biên tập lời nói thật',
      rows: [
        { c: 'Nguồn dữ liệu gốc', aS: 'Tài liệu dài, báo cáo có sẵn', bS: 'Ghi âm suy nghĩ của chính bạn', aM: 'Đưa file hướng dẫn dài 30 trang vào để máy rút ra 5 ý chính.', bM: 'Đưa đoạn thu âm 3 phút chuyện nghề vừa gặp để máy xếp bố cục.', aL: 'Phát huy tác dụng tốt khi cần đọc nhanh tài liệu kỹ thuật hoặc tổng hợp phản hồi khách hàng.', bL: 'Giữ nguyên vốn sống và từ vựng riêng của bạn, máy chỉ làm sạch câu chữ lủng củng.' },
        { c: 'Rủi ro sai lệch', aS: 'Cần kiểm tra lại con số gốc', bS: 'Rất thấp vì ý từ mình đưa ra', aM: 'Đôi khi máy tóm tắt sót điều kiện ngoại lệ nên cần dò lại.', bM: 'Toàn bộ dữ kiện đều là việc bạn vừa làm nên hoàn toàn chính xác.', aL: 'Tuyệt đối không lấy nguyên con số máy tự tìm trên mạng đưa vào báo giá nếu chưa đối chiếu.', bL: 'Chỉ cần rà lại xem máy có vô tình đổi từ bình dân của bạn sang từ sách vở hay không.' },
        { c: 'Đầu ra phù hợp', aS: 'Bản tóm tắt nội bộ cho nhóm', bS: 'Bài đăng kênh & kịch bản nói', aM: 'Dùng làm tài liệu họp nhanh hoặc bảng kiểm công việc nội bộ.', bM: 'Đăng thẳng lên trang cá nhân hoặc làm sườn nói trước máy quay.', aL: 'Giúp nhân viên mới nắm nhanh quy định cửa hàng trong một trang giấy gọn gàng.', bL: 'Tạo ra bài chia sẻ mang đậm dấu ấn cá nhân khiến khách đọc thấy tin cậy và gần gũi.' },
        { c: 'Thời gian tiết kiệm', aS: 'Rút 2 giờ đọc còn 10 phút', bS: 'Rút 1 giờ viết còn 10 phút', aM: 'Không phải đọc mò từng trang văn bản dài dòng như trước.', bM: 'Xóa hẳn cảnh ngồi nhìn màn hình trắng không biết mở đầu sao.', aL: 'Giải quyết nhanh khâu đọc hiểu tài liệu vào mỗi đầu tuần làm việc.', bL: 'Duy trì đều đặn 4–5 bài viết chất lượng mỗi tuần ngay cả khi lịch làm việc kín mít.' }
      ],
      memo: { S: 'Họp nội bộ dùng tóm tắt; đăng lên kênh phải đi từ ghi âm thật.', M: 'Gợi ý: Tách bạch rõ việc đọc tài liệu nội bộ và việc xuất bản bài viết mang tên tuổi của bạn.', L: 'Ghi nhớ: Với mọi bài đăng công khai đứng tên chủ cơ sở, nguyên liệu đầu vào luôn phải là giọng nói và câu chuyện thật của bạn.' }
    }
  };

  var FRAME_S18 = {
    id: 'S18',
    slug: 'S18_bang_da_tieu_chi',
    category: 'D4',
    name: 'Bảng đối chiếu đa tiêu chí ngang',
    legacy: 'K04',
    use_when: 'Đặt hai phương án khả thi lên bàn cân qua 3–4 tiêu chí thực tế để người xem chọn hướng hợp nguồn lực.',
    avoid_when: 'Chỉ có một tiêu chí đơn lẻ hoặc bảng có hơn 5 cột gây rối mắt trên màn chiếu.',
    routing: {
      intent: 'So sánh',
      so_muc: '3–4 tiêu chí × 2 phương án (HAY / VS)',
      so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)',
      co_anh_so: 'Thuần chữ · Bảng đối chiếu'
    },
    fields: [
      { name: 'crumb', label: 'Đường dẫn đầu trang', max_words: { S: 4, M: 5, L: 6 } },
      { name: 'heading', label: 'Tiêu đề bảng đối chiếu', max_words: { S: 9, M: 15, L: 22 } },
      { name: 'opt_left_title', label: 'Tên phương án trái', max_words: { S: 4, M: 6, L: 8 } },
      { name: 'opt_right_title', label: 'Tên phương án phải', max_words: { S: 4, M: 6, L: 8 } },
      { name: 'rows', label: 'Các hàng tiêu chí ngang', max_words: { S: 14, M: 38, L: 72 } },
      { name: 'bottom_memo', label: 'Thanh ghi nhớ ở đáy', max_words: { S: 8, M: 16, L: 24 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S18_DATA[o.industry];
      var visibleRows = o.density === 'S' ? d.rows.slice(0, 3) : d.rows;

      var rowsHtml = visibleRows.map(function (r, idx) {
        var valA = r['a' + o.density];
        var valB = r['b' + o.density];
        return (
          '<div style="display:grid;grid-template-columns:250px 1fr 78px 1fr;gap:18px;align-items:center;padding:15px 20px;border-bottom:1.5px solid var(--c-border);background:' + (idx % 2 === 0 ? 'var(--c-surface)' : 'transparent') + ';border-radius:14px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);text-transform:uppercase;">' + esc(r.c) + '</div>' +
            '<div style="font-size:21px;line-height:1.4;color:var(--c-ink);padding-right:8px;">' + esc(valA) + '</div>' +
            '<div style="text-align:center;font-family:var(--f-mono);font-size:20px;color:var(--c-border);">·</div>' +
            '<div style="font-size:21px;line-height:1.4;font-weight:500;color:var(--c-ink);padding-left:8px;">' + esc(valB) + '</div>' +
          '</div>'
        );
      }).join('');

      return wrapStage(
        renderTopBar(d.crumb, 'S18 · D4 MULTI-CRITERIA') +
        '<h2 style="margin:0 0 18px 0;font-family:var(--f-disp);font-size:40px;font-weight:600;line-height:1.18;color:var(--c-ink);flex-shrink:0;">' + esc(d.heading[o.density]) + '</h2>' +
        '<div style="display:grid;grid-template-columns:250px 1fr 78px 1fr;gap:18px;align-items:center;padding:14px 20px;border-bottom:2px solid var(--c-ink);flex-shrink:0;">' +
          '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">TIÊU CHÍ CÂN NHẮC</div>' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:14px;padding:14px 20px;font-size:24px;font-weight:700;color:var(--c-ink);">' + esc(d.optA) + '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;">' +
            '<div style="width:48px;height:48px;color:var(--c-accent);">' + kit('bdg_vs') + '</div>' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">HAY</span>' +
          '</div>' +
          '<div style="background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:14px;padding:14px 20px;font-size:24px;font-weight:700;color:var(--c-ink);">' + esc(d.optB) + '</div>' +
        '</div>' +
        '<div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-evenly;padding:6px 0;">' +
          rowsHtml +
        '</div>' +
        '<div style="margin-top:12px;background:var(--c-accent-soft);border:1.5px solid var(--c-accent);border-left:6px solid var(--c-accent);border-radius:14px;padding:16px 24px;display:flex;align-items:center;gap:14px;flex-shrink:0;">' +
          '<span style="width:32px;height:32px;color:var(--c-accent);flex-shrink:0;">' + kit('ico_save') + '</span>' +
          '<span style="font-size:21px;font-weight:600;line-height:1.38;color:var(--c-ink);">' + esc(d.memo[o.density]) + '</span>' +
        '</div>'
      );
    }
  };

  // ============================================================================
  // S19 — Ma trận tư duy 2×2
  // ============================================================================
  var S19_DATA = {
    quay_dung: {
      crumb: 'III › 3.4 › PHÂN LOẠI GÓC QUAY',
      heading: { S: 'Chọn góc máy dễ dựng nhanh mà vẫn rõ tay nghề', M: 'Phân loại 4 kiểu cảnh quay theo độ rõ tay nghề và công sức chuẩn bị', L: 'Bố trí lịch bấm máy thông minh dựa trên trục Độ rõ tay nghề và trục Tốc độ chuẩn bị tại bàn' },
      yTop: 'RÕ TAY NGHỀ CAO',
      yBot: 'ÍT THẤY VIỆC THẬT',
      xLeft: 'TỐN GIỜ DÀN DỰNG',
      xRight: 'BẤM MÁY NHANH GỌN',
      tl: { tag: 'GÓC PHỤ · LÀM THÁNG 1 LẦN', h: 'Phim giới thiệu cơ sở nhiều máy', m: 'Đẹp mắt nhưng mất cả buổi sắp xếp ánh sáng và dọn phòng.', l: 'Cần thuê thêm người phụ máy và dọn toàn bộ cửa hàng nên chỉ hợp làm một bài ghim đầu trang mỗi quý.' },
      tr: { tag: '★ MỤC TIÊU · QUAY HẰNG TUẦN', h: 'Cận cảnh đôi tay làm thật cạnh cửa sổ', m: 'Chỉ mất 2 phút đặt chân máy mà khách thấy rõ độ tỉ mỉ.', l: 'Đặt sẵn chân máy cạnh bàn làm việc đón sáng tự nhiên: vừa bấm máy nhanh vừa cho khách thấy rõ chất lượng thật.' },
      bl: { tag: 'TRÁNH LÀM · TỐN SỨC VÔ ÍCH', h: 'Dựng phông nền cầu kỳ ngồi đọc giấy', m: 'Mất giờ trang trí kệ sách phía sau nhưng nhìn vẫn cứng nhắc.', l: 'Tốn hàng giờ bày biện phông nền giả tạo trong khi người xem không thấy được sản phẩm thật trông ra sao.' },
      br: { tag: 'DÙNG CHÈN PHỤ · 10% THỜI LƯỢNG', h: 'Cầm máy tự quay nhanh lúc đi đường', m: 'Nhanh gọn nhưng rung hình, chỉ nên dùng chèn 3 giây chuyển ý.', l: 'Rút máy quay nhanh vài giây ngoài trời tạo không khí đời thường, không nên lạm dụng cho toàn bộ bài tư vấn.' }
    },
    xay_kenh: {
      crumb: 'III › 3.5 › CHỌN ĐỀ TÀI ƯU TIÊN',
      heading: { S: 'Ưu tiên chủ đề sát việc mua và dễ quay ngay', M: 'Ma trận lọc đề tài tuần đầu theo mức độ sát nhu cầu mua và độ dễ làm', L: 'Cách xếp thứ tự làm video dựa trên Mức độ sát quyết định mua của khách và Độ sẵn có chất liệu tại quầy' },
      yTop: 'SÁT QUYẾT ĐỊNH MUA',
      yBot: 'XA NHU CẦU MUA HÀNG',
      xLeft: 'KHÓ GOM CHẤT LIỆU',
      xRight: 'CÓ SẴN TẠI QUẦY',
      tl: { tag: 'ĐỂ DÀNH · GOM ĐỦ MỚI LÀM', h: 'Hồ sơ theo dõi khách sau 1 năm dùng', m: 'Rất thuyết phục nhưng cần thời gian xin phép và gom tư liệu.', l: 'Sức thuyết phục cao nhưng phải hẹn lịch gặp lại khách cũ, phù hợp làm định kỳ mỗi tháng một câu chuyện.' },
      tr: { tag: '★ MỤC TIÊU · LÀM NGAY TỐI NAY', h: 'Giải đáp câu khách vừa hỏi giá chiều nay', m: 'Hàng có sẵn trên bàn, nói 3 phút trúng ngay điều khách cần.', l: 'Câu hỏi vừa xuất hiện trong Zalo và mẫu hàng đang nằm sẵn trên mặt bàn: quay 15 phút có ngay khách nhắn hỏi.' },
      bl: { tag: 'LOẠI BỎ · LỆCH TỆP NGƯỜI XEM', h: 'Đóng kịch hài phức tạp đông người diễn', m: 'Vừa tốn cả buổi tập lời thoại vừa không mang về người mua.', l: 'Kéo cả nhân viên nghỉ việc chính để tập diễn theo trào lưu nhưng người xem xong chỉ cười rồi lướt đi.' },
      br: { tag: 'NHỊP ĐỆM · ĐĂNG CUỐI TUẦN', h: 'Hậu trường dọn dẹp mở cửa buổi sáng', m: 'Dễ quay nhanh tạo thiện cảm gần gũi, đăng xen kẽ cuối tuần.', l: 'Ghi lại vài nét sinh hoạt ấm cúng đầu ngày giúp trang cá nhân bớt khô khan, giữ kết nối nhẹ nhàng với khách quen.' }
    },
    kinh_doanh: {
      crumb: 'III › 3.6 › PHÂN NHÓM KHÁCH HÀNG',
      heading: { S: 'Dành trọn tâm sức cho nhóm khách hiểu giá trị nghề', M: 'Phân loại 4 nhóm người hỏi mua theo độ tôn trọng nghề và biên lợi nhuận', L: 'Ma trận phân bổ thời gian tư vấn theo trục Biên lợi nhuận bền vững và trục Thái độ hợp tác của người mua' },
      yTop: 'BIÊN LỢI NHUẬN TỐT',
      yBot: 'LỢI NHUẬN RẤT MỎNG',
      xLeft: 'ĐÒI HỎI QUÁ PHẠM VI',
      xRight: 'TIN TƯỞNG & LỊCH SỰ',
      tl: { tag: 'CÂN NHẮC · KHÓA RÕ HỢP ĐỒNG', h: 'Đơn gấp số lượng lớn nhưng hay đổi ý', m: 'Có doanh thu khá nhưng dễ làm rối loạn lịch thợ nếu thiếu cam kết.', l: 'Chỉ nhận làm khi thống nhất bằng văn bản rõ từng mốc nghiệm thu và thu đủ cọc để bảo vệ tiến độ chung.' },
      tr: { tag: '★ MỤC TIÊU · CHĂM SÓC TẬN TÂM', h: 'Khách coi trọng độ kỹ, đặt lịch đàng hoàng', m: 'Hiểu giá trị tay nghề, thanh toán gọn và hay giới thiệu bạn bè.', l: 'Nhóm khách xem kỹ kênh rồi mới nhắn: ít mặc cả, tôn trọng thợ và mang lại nguồn thu lành mạnh nhất cho cơ sở.' },
      bl: { tag: 'TỪ CHỐI KHÉO · TRÁNH MẤT SỨC', h: 'Khách ép giá rẻ nhưng đòi bảo hành vượt mức', m: 'Vừa lỗ công làm vừa tốn nhiều giờ giải quyết phàn nàn vô lý.', l: 'Nhận một đơn kiểu này làm cả đội ngũ mệt mỏi cả tuần; hãy lịch sự giới thiệu họ sang phân khúc phổ thông.' },
      br: { tag: 'CHUẨN HÓA · BÁN GỌN NHANH', h: 'Khách mua lẻ món nhỏ trải nghiệm lần đầu', m: 'Dễ tính, mua nhanh để thử tay nghề trước khi đặt gói lớn.', l: 'Thiết kế sẵn gói dùng thử niêm yết rõ giá để nhân viên chốt nhanh trong 3 tin nhắn, mở đường trở thành khách thân.' }
    },
    ai: {
      crumb: 'III › 3.7 › CHỌN VIỆC GIAO CHO AI',
      heading: { S: 'Giao ngay những việc lặp lại tốn giờ nhưng ít rủi ro', M: 'Phân loại 4 nhóm đầu việc tại cơ sở trước khi đưa vào tự động hóa', L: 'Ma trận chọn đúng đầu việc giao cho trợ lý AI dựa trên Tần suất lặp lại hằng tuần và Mức độ cần tình cảm thật' },
      yTop: 'TIẾT KIỆM NHIỀU GIỜ LÀM',
      yBot: 'ÍT TỐN THỜI GIAN GỐC',
      xLeft: 'CẦN TÌNH CẢM NGƯỜI THẬT',
      xRight: 'QUY TẮC RÕ RÀNG LẶP LẠI',
      tl: { tag: 'NGƯỜI CHỦ TRÌ · AI PHỤ NHÁP', h: 'Tư vấn ca khó hoặc xin lỗi khi có sự cố', m: 'AI chỉ tóm tắt hồ sơ cũ, lời nhắn gửi khách phải tự tay bạn viết.', l: 'Những lúc khách đang lo lắng cần sự thấu cảm thật lòng; tuyệt đối không dùng tin nhắn tự động trả lời qua loa.' },
      tr: { tag: '★ MỤC TIÊU · GIAO AI NGAY HÔM NAY', h: 'Gỡ băng ghi âm, chia mục và lọc câu hỏi lặp', m: 'Làm hằng ngày, quy tắc rõ, giúp bạn rảnh tay thêm 2 giờ mỗi tối.', l: 'Biến 5 phút ghi âm giọng nói thành dàn bài sạch sẽ và phân loại tin nhắn thường gặp: hiệu quả thấy ngay trong ngày.' },
      bl: { tag: 'GIỮ NGUYÊN · TỰ TAY LÀM THẬT', h: 'Viết lời cảm ơn riêng cho khách gắn bó lâu năm', m: 'Mỗi năm chỉ viết vài lần nhưng giá trị tình cảm rất lớn.', l: 'Vài dòng hỏi thăm đúng tên con cái hay công việc riêng của khách thân là thứ máy móc không bao giờ thay thế được.' },
      br: { tag: 'LÀM SAU · KHI RẢNH MỚI THIẾT LẬP', h: 'Đặt lại tên tệp ảnh lưu trữ cuối tháng', m: 'Quy tắc đơn giản nhưng mỗi tháng chỉ tốn 10 phút làm tay.', l: 'Đừng mất cả tuần học cài đặt hệ thống phức tạp chỉ để tự động một việc vốn làm tay 10 phút là xong.' }
    }
  };

  var FRAME_S19 = {
    id: 'S19',
    slug: 'S19_ma_tran_2x2',
    category: 'D4',
    name: 'Ma trận tư duy 2×2',
    legacy: 'Mới bổ sung',
    use_when: 'Phân loại công việc, chủ đề hoặc nhóm khách theo 2 trục độc lập để chọn đúng góc phần tư ưu tiên làm ngay.',
    avoid_when: 'Hai trục thực chất diễn đạt cùng một ý nghĩa khiến hai góc chéo bị bỏ trống.',
    routing: {
      intent: 'So sánh',
      so_muc: '4 ô ma trận (2 trục vuông góc)',
      so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)',
      co_anh_so: 'Thuần chữ · Sơ đồ trục'
    },
    fields: [
      { name: 'crumb', label: 'Đường dẫn đầu trang', max_words: { S: 4, M: 5, L: 6 } },
      { name: 'heading', label: 'Tiêu đề ma trận', max_words: { S: 8, M: 15, L: 22 } },
      { name: 'axes', label: 'Nhãn 2 trục vuông góc', max_words: { S: 6, M: 10, L: 12 } },
      { name: 'q_tl', label: 'Góc trên-trái', max_words: { S: 5, M: 15, L: 26 } },
      { name: 'q_tr', label: 'Góc trên-phải (Mục tiêu ưu tiên)', max_words: { S: 6, M: 16, L: 28 } },
      { name: 'q_bl', label: 'Góc dưới-trái', max_words: { S: 5, M: 15, L: 26 } },
      { name: 'q_br', label: 'Góc dưới-phải', max_words: { S: 5, M: 15, L: 26 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S19_DATA[o.industry];

      function quad(q, target) {
        var desc = o.density === 'S' ? '' : (o.density === 'L' ? q.l : q.m);
        var bg = target ? 'var(--c-accent-soft)' : 'var(--c-surface)';
        var brd = target ? '3px solid var(--c-accent)' : '1.5px solid var(--c-border)';
        var tagClr = target ? 'var(--c-accent)' : 'var(--c-muted)';
        return (
          '<div style="background:' + bg + ';border:' + brd + ';border-radius:20px;padding:24px 28px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
              '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:' + tagClr + ';letter-spacing:0.03em;">' + esc(q.tag) + '</span>' +
              (target ? '<span style="width:34px;height:34px;color:var(--c-accent);flex-shrink:0;">' + kit('bdg_check') + '</span>' : '') +
            '</div>' +
            '<div>' +
              '<div style="font-size:' + (target ? '28px' : '25px') + ';font-weight:700;line-height:1.28;color:var(--c-ink);">' + esc(q.h) + '</div>' +
              (desc ? '<div style="margin-top:8px;font-size:21px;line-height:1.42;color:' + (target ? 'var(--c-ink)' : 'var(--c-muted)') + ';">' + esc(desc) + '</div>' : '') +
            '</div>' +
          '</div>'
        );
      }

      return wrapStage(
        renderTopBar(d.crumb, 'S19 · D4 2×2 MATRIX') +
        '<h2 style="margin:0 0 18px 0;font-family:var(--f-disp);font-size:40px;font-weight:600;line-height:1.18;color:var(--c-ink);flex-shrink:0;">' + esc(d.heading[o.density]) + '</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:64px 1fr;grid-template-rows:1fr 56px;gap:12px 16px;">' +
          '<div style="display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 0;">' +
            '<span style="writing-mode:vertical-rl;transform:rotate(180deg);font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);letter-spacing:0.04em;">↑ ' + esc(d.yTop) + '</span>' +
            '<svg viewBox="0 0 24 180" style="width:24px;flex:1;margin:10px 0;color:var(--c-ink);" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="172" x2="12" y2="10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><polyline points="4,22 12,8 20,22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span style="writing-mode:vertical-rl;transform:rotate(180deg);font-family:var(--f-mono);font-size:20px;color:var(--c-muted);letter-spacing:0.04em;">' + esc(d.yBot) + '</span>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:22px;min-height:0;position:relative;">' +
            quad(d.tl, false) +
            quad(d.tr, true) +
            quad(d.bl, false) +
            quad(d.br, false) +
          '</div>' +
          '<div></div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:20px;padding:0 12px;">' +
            '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);letter-spacing:0.04em;flex-shrink:0;">' + esc(d.xLeft) + '</span>' +
            '<svg viewBox="0 0 400 24" style="height:24px;flex:1;color:var(--c-ink);" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="4" y1="12" x2="390" y2="12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><polyline points="378,4 394,12 378,20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);letter-spacing:0.04em;flex-shrink:0;">' + esc(d.xRight) + ' →</span>' +
          '</div>' +
        '</div>'
      );
    }
  };

  // ============================================================================
  // S20 — Phổ thang độ lệch A ↔ B
  // ============================================================================
  var S20_DATA = {
    quay_dung: {
      crumb: 'III › 3.5 › THANG ĐỘ CHỈN CHU HÌNH ẢNH',
      heading: { S: 'Tìm điểm cân bằng giữa quay xuề xòa và dựng như đoàn phim', M: 'Đặt mức đầu tư hình ảnh vừa sức để làm bền mà vẫn tạo được uy tín', L: 'Thang độ lệch giữa hai thái cực: một bên quay cẩu thả mất thiện cảm, một bên cầu toàn máy móc làm đứt nhịp đăng' },
      poleA: { name: 'CỰC A · QUÁ XUỀ XÒA', note: 'Tối mặt, ồn quạt, rung lắc' },
      poleB: { name: 'CỰC B · CẦU TOÀN ĐOÀN PHIM', note: '3 đèn lớn, máy cơ, dựng 3 ngày' },
      pointer: 'ĐIỂM RƠI PHÙ HỢP NHẤT (MỐC 03)',
      ticks: [
        { pos: 'MỐC 01 · 15%', h: 'Quay đại không nhìn sáng', m: 'Ngược sáng tối mặt, tiếng vọng khó nghe.', l: 'Bấm máy vội vàng trong góc tối khiến món hàng xịn trông kém giá trị.', best: false },
        { pos: 'MỐC 02 · 40%', h: 'Đủ sáng nhưng cầm tay mỏi', m: 'Nhìn rõ mặt nhưng khung hình còn rung nhẹ.', l: 'Đã biết đứng gần cửa sổ nhưng chưa dùng chân máy nên cắt ghép còn giật.', best: false },
        { pos: 'MỐC 03 · 70%', h: 'Điện thoại + Chân máy + Mic áo', m: 'Sáng cửa sổ, âm sạch, 15 phút xong gọn 1 bài.', l: 'Khung tĩnh ngang mắt, mic cài cổ áo rõ từng chữ: đủ đàng hoàng để khách tin mà vẫn làm đều mỗi tuần.', best: true },
        { pos: 'MỐC 04 · 95%', h: 'Dàn dựng phức tạp quá sức', m: 'Hình rất bóng nhưng mỗi tháng mới ra nổi 1 bài.', l: 'Mất một giờ lắp thiết bị ánh sáng khiến chủ cơ sở ngại bấm máy sau ngày làm mệt.', best: false }
      ]
    },
    xay_kenh: {
      crumb: 'III › 3.6 › THANG ĐỘ BỘC LỘ CÁ NHÂN',
      heading: { S: 'Cân bằng giữa khép kín hoàn toàn và phơi bày đời tư', M: 'Mức độ chia sẻ vừa vặn trên kênh để khách quý mến mà gia đình vẫn bình yên', L: 'Chọn đúng điểm rơi giữa thái cực chỉ đăng bảng thông số khô khan và thái cực đem chuyện riêng tư nhạy cảm lên mạng' },
      poleA: { name: 'CỰC A · KHÔ KHAN VÔ DANH', note: 'Chỉ đăng ảnh hàng, giấu mặt chủ' },
      poleB: { name: 'CỰC B · PHƠI BÀY ĐỜI TƯ', note: 'Kể hết mâu thuẫn nhà cửa lên mạng' },
      pointer: 'ĐIỂM RƠI PHÙ HỢP NHẤT (MỐC 03)',
      ticks: [
        { pos: 'MỐC 01 · 15%', h: 'Trang bán hàng không bóng người', m: 'Toàn ảnh chụp hộp hàng như tờ rơi.', l: 'Khách vào xem không biết ai đứng sau chịu trách nhiệm nên ngại chuyển khoản.', best: false },
        { pos: 'MỐC 02 · 40%', h: 'Có mặt chủ nhưng nói như đọc sách', m: 'Đứng nghiêm đọc định nghĩa khô cứng.', l: 'Dám xuất hiện trước máy nhưng lời lẽ xa cách như phát thanh viên nên khó gần.', best: false },
        { pos: 'MỐC 03 · 70%', h: 'Chuyện làm nghề & góc nhìn thật', m: 'Kể ca khách thực tế, giữ kín chuyện riêng gia đình.', l: 'Chia sẻ thật tâm huyết với nghề, lần va vấp và cách sửa tại quầy mà không đụng tới đời tư người thân.', best: true },
        { pos: 'MỐC 04 · 95%', h: 'Đưa cả tranh cãi riêng lên câu khách', m: 'Đông người tò mò nhưng mất sự tôn trọng.', l: 'Lôi chuyện buồn phiền nội bộ ra kể dễ kéo đám đông hiếu kỳ chứ không mang về khách đàng hoàng.', best: false }
      ]
    },
    kinh_doanh: {
      crumb: 'III › 3.7 › THANG NHỊP ĐỘ TƯ VẤN',
      heading: { S: 'Cân bằng giữa bỏ mặc khách tự bơi và nhắn tin dồn dập', M: 'Nhịp độ chăm sóc vừa đủ ấm để khách thoải mái ra quyết định đặt hàng', L: 'Thang đo thái độ đón khách qua tin nhắn: tránh cả sự lạnh nhạt cộc lốc lẫn kiểu hối thúc làm người mua ngột ngạt' },
      poleA: { name: 'CỰC A · LẠNH NHẠT BỎ LỬNG', note: 'Hỏi một câu đáp cụt một chữ' },
      poleB: { name: 'CỰC B · HỐI THÚC DỒN DẬP', note: 'Gọi giục chốt đơn 3 lần trong ngày' },
      pointer: 'ĐIỂM RƠI PHÙ HỢP NHẤT (MỐC 03)',
      ticks: [
        { pos: 'MỐC 01 · 15%', h: 'Quăng bảng giá rồi im lặng', m: 'Khách hỏi xong không ai hướng dẫn tiếp.', l: 'Gửi mỗi tấm ảnh bảng giá chữ nhỏ xíu rồi mặc kệ khách tự đoán xem hợp gói nào.', best: false },
        { pos: 'MỐC 02 · 40%', h: 'Giải đáp đủ nhưng thiếu gợi mở', m: 'Trả lời lịch sự nhưng không hỏi nhu cầu thật.', l: 'Khách hỏi gì đáp nấy đúng mực nhưng chưa giúp họ nhận ra phương án vừa vặn nhất.', best: false },
        { pos: 'MỐC 03 · 70%', h: 'Hỏi đúng 2 câu, đưa 2 lựa chọn rõ', m: 'Rõ ưu nhược điểm, hẹn nhẹ 1 mốc phản hồi.', l: 'Lắng nghe nhu cầu, gửi clip thực tế kèm hai phương án rõ ràng rồi để khách thong thả bàn cùng người nhà.', best: true },
        { pos: 'MỐC 04 · 95%', h: 'Nhắn giục liên hồi gây áp lực', m: 'Khách sợ phiền nên chặn hoặc ngừng xem tin.', l: 'Vừa báo giá buổi trưa đến chiều đã nhắn giục ba lần khiến người mua có cảm giác bị chèo kéo.', best: false }
      ]
    },
    ai: {
      crumb: 'III › 3.8 › THANG MỨC ĐỘ DÙNG AI',
      heading: { S: 'Đứng đúng điểm cân bằng giữa làm tay thủ công và lạm dụng máy', M: 'Phối hợp vừa vặn sức máy và chất người trong công việc hằng ngày', L: 'Thang độ ứng dụng công nghệ: bước qua sự e dè làm tay mọi khâu nhưng không rơi vào cực đoan tự động hóa vô cảm' },
      poleA: { name: 'CỰC A · ÔM HẾT LÀM TAY', note: 'Tự gõ gỡ băng mất 3 tiếng tối' },
      poleB: { name: 'CỰC B · KHOÁN TRẮNG CHO MÁY', note: 'Tự viết, tự trả lời khách 100%' },
      pointer: 'ĐIỂM RƠI PHÙ HỢP NHẤT (MỐC 03)',
      ticks: [
        { pos: 'MỐC 01 · 15%', h: 'Từ chối mọi công cụ hỗ trợ', m: 'Tự gõ lại từng phút ghi âm rất mỏi mắt.', l: 'Mất cả buổi tối làm những khâu cơ học lặp đi lặp lại trong khi vốn đã thiếu giờ nghỉ.', best: false },
        { pos: 'MỐC 02 · 40%', h: 'Chỉ dùng kiểm tra lỗi chính tả', m: 'Bớt lỗi gõ nhầm nhưng chưa nhẹ bớt việc.', l: 'Viết tay xong hết mới đưa máy dò dấu câu nên tổng thời gian soạn bài vẫn kéo dài.', best: false },
        { pos: 'MỐC 03 · 70%', h: 'Người cấp chuyện thật · AI dựng sườn', m: 'Nhanh gấp 4 lần, giữ 100% uy tín cá nhân.', l: 'Bạn thu âm ý chính và chốt lời kết, AI lo khâu gỡ chữ và chia mục: vừa nhàn thân vừa thật giọng.', best: true },
        { pos: 'MỐC 04 · 95%', h: 'Để bot tự đăng bài & chat khách', m: 'Nhàn trước mắt nhưng rỗng lòng tin về sau.', l: 'Khách nhận được câu trả lời tự động ngô nghê lúc đang cần tư vấn kỹ sẽ lặng lẽ sang cơ sở khác.', best: false }
      ]
    }
  };

  var FRAME_S20 = {
    id: 'S20',
    slug: 'S20_pho_thang_do',
    category: 'D4',
    name: 'Phổ thang độ lệch A ↔ B',
    legacy: 'Mới bổ sung',
    use_when: 'Chỉ ra điểm cân bằng vừa sức nằm ở đâu giữa hai thái cực quá đà (quá xuề xòa hoặc quá cầu toàn).',
    avoid_when: 'Lựa chọn mang tính Đúng/Sai tuyệt đối không có dải chuyển tiếp ở giữa.',
    routing: {
      intent: 'So sánh',
      so_muc: '2 đầu cực + 4 mốc trên thang + 1 điểm rơi',
      so_tu: 'S (≤ 25 từ) · M (26–70 từ) · L (71–135 từ)',
      co_anh_so: 'Thuần chữ · Thang đo'
    },
    fields: [
      { name: 'crumb', label: 'Đường dẫn đầu trang', max_words: { S: 4, M: 5, L: 6 } },
      { name: 'heading', label: 'Tiêu đề thang độ lệch', max_words: { S: 9, M: 16, L: 22 } },
      { name: 'pole_a', label: 'Thái cực trái (Cực A)', max_words: { S: 4, M: 8, L: 12 } },
      { name: 'pole_b', label: 'Thái cực phải (Cực B)', max_words: { S: 4, M: 8, L: 12 } },
      { name: 'ticks', label: '4 mốc đánh dấu dọc trên thang', max_words: { S: 12, M: 32, L: 64 } },
      { name: 'sweet_spot', label: 'Con trỏ Điểm rơi phù hợp nhất', max_words: { S: 5, M: 10, L: 18 } }
    ],
    render: function (opts) {
      var o = normOpts(opts);
      var d = S20_DATA[o.industry];

      var colsHtml = d.ticks.map(function (t) {
        var desc = o.density === 'S' ? '' : (o.density === 'L' ? t.l : t.m);
        return (
          '<div style="display:flex;flex-direction:column;align-items:stretch;min-height:0;">' +
            '<div style="height:68px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:8px;">' +
              (t.best
                ? '<div style="background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:999px;padding:7px 18px;font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);white-space:nowrap;">▼ ĐIỂM RƠI PHÙ HỢP NHẤT</div>'
                : '') +
            '</div>' +
            '<div style="height:40px;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;">' +
              (t.best
                ? '<div style="width:30px;height:30px;border-radius:50%;background:var(--c-accent);border:5px solid var(--c-bg);box-shadow:0 0 0 3px var(--c-accent);"></div>'
                : '<div style="width:6px;height:30px;border-radius:3px;background:var(--c-ink);"></div>') +
            '</div>' +
            '<div style="flex:1;margin-top:16px;background:' + (t.best ? 'var(--c-accent-soft)' : 'var(--c-surface)') + ';border:' + (t.best ? '2.5px solid var(--c-accent)' : '1.5px solid var(--c-border)') + ';border-radius:20px;padding:24px 24px;display:flex;flex-direction:column;justify-content:space-between;">' +
              '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:' + (t.best ? 'var(--c-accent)' : 'var(--c-muted)') + ';">' + esc(t.pos) + '</div>' +
              '<div style="margin-top:10px;">' +
                '<div style="font-size:24px;font-weight:700;line-height:1.28;color:var(--c-ink);">' + esc(t.h) + '</div>' +
                (desc ? '<div style="margin-top:10px;font-size:21px;line-height:1.42;color:' + (t.best ? 'var(--c-ink)' : 'var(--c-muted)') + ';">' + esc(desc) + '</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      return wrapStage(
        renderTopBar(d.crumb, 'S20 · D4 SPECTRUM A ↔ B') +
        '<h2 style="margin:0 0 20px 0;font-family:var(--f-disp);font-size:40px;font-weight:600;line-height:1.18;color:var(--c-ink);flex-shrink:0;">' + esc(d.heading[o.density]) + '</h2>' +
        '<div style="display:grid;grid-template-columns:1fr 160px 1fr;gap:20px;align-items:center;margin-bottom:8px;flex-shrink:0;">' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-left:6px solid var(--c-bad);border-radius:16px;padding:16px 24px;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-bad);">' + esc(d.poleA.name) + '</div>' +
            (o.density !== 'S' ? '<div style="margin-top:4px;font-size:21px;color:var(--c-muted);">' + esc(d.poleA.note) + '</div>' : '') +
          '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--c-accent);">' +
            '<div style="width:128px;height:46px;">' + kit('arr_bi') + '</div>' +
            '<span style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-muted);">ĐỘ LỆCH A ↔ B</span>' +
          '</div>' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-right:6px solid var(--c-bad);border-radius:16px;padding:16px 24px;text-align:right;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-bad);">' + esc(d.poleB.name) + '</div>' +
            (o.density !== 'S' ? '<div style="margin-top:4px;font-size:21px;color:var(--c-muted);">' + esc(d.poleB.note) + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div style="flex:1;min-height:0;position:relative;display:flex;flex-direction:column;">' +
          '<div style="position:absolute;left:4%;right:4%;top:92px;height:10px;border-radius:999px;background:var(--c-border);z-index:1;">' +
            '<div style="position:absolute;left:52%;width:22%;top:0;bottom:0;border-radius:999px;background:var(--c-accent);"></div>' +
          '</div>' +
          '<div style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;position:relative;z-index:2;">' +
            colsHtml +
          '</div>' +
        '</div>'
      );
    }
  };

  if (typeof window !== 'undefined' && typeof window.registerSlideFrames === 'function') {
    window.registerSlideFrames([FRAME_S16, FRAME_S17, FRAME_S18, FRAME_S19, FRAME_S20]);
  }
})();
