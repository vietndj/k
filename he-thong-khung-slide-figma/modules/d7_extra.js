// Mở rộng Danh mục D7 (S38..S45) — Ma trận Kích thước Chuẩn cho Ảnh (1, 2 ngang, 2 dọc), Video (2, 3 dọc 9:16, 3 ngang Bento 1+2) & Minh họa
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function kit(id) {
    return (window.getKitSvg ? window.getKitSvg(id, 'kit-svg') : '');
  }
  function norm(opts) {
    var o = opts || {};
    return {
      density: (o.density === 'S' || o.density === 'M' || o.density === 'L') ? o.density : 'M',
      industry: o.industry || 'quay_dung'
    };
  }
  function topBar(crumb, code, ratioBadge) {
    return '<div style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;margin-bottom:22px;">' +
      '<div style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);display:flex;align-items:center;gap:10px;">' +
        '<span style="width:10px;height:10px;border-radius:50%;background:var(--c-accent);display:inline-block;"></span>' +
        '<span>' + esc(crumb) + '</span>' +
      '</div>' +
      '<div style="display:flex;gap:10px;align-items:center;">' +
        '<span style="font-family:var(--f-mono);font-size:19px;font-weight:700;padding:5px 14px;border-radius:999px;background:var(--c-accent-soft);color:var(--c-accent);border:1px solid var(--c-accent);">' + esc(ratioBadge) + '</span>' +
        '<span style="font-family:var(--f-mono);font-size:20px;color:var(--c-muted);padding:5px 14px;border:1px solid var(--c-border);border-radius:999px;background:var(--c-surface);">' + esc(code) + '</span>' +
      '</div>' +
    '</div>';
  }
  function stage(inner, noPadRight) {
    var pad = noPadRight ? '0 0 0 88px' : '52px 88px';
    return '<div style="width:100%;height:100%;box-sizing:border-box;padding:' + pad + ';background:var(--c-bg);color:var(--c-ink);font-family:var(--f-body);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">' + inner + '</div>';
  }
  function photoMock(label, ratioTxt, subTxt, accentHex) {
    var col = accentHex || '#B45309';
    return '<div style="width:100%;height:100%;background:linear-gradient(145deg, rgba(24,24,27,0.06), rgba(180,83,9,0.12));position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;border-radius:inherit;">' +
      '<svg width="92" height="72" viewBox="0 0 92 72" fill="none"><rect x="6" y="8" width="80" height="56" rx="10" stroke="' + col + '" stroke-width="3"/><circle cx="30" cy="28" r="7" fill="' + col + '" fill-opacity="0.5"/><path d="M12 56 L34 36 L52 50 L66 39 L80 56" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-ink);margin-top:10px;">' + esc(label) + '</div>' +
      '<div style="font-size:19px;color:var(--c-muted);margin-top:4px;text-align:center;">' + esc(subTxt) + '</div>' +
      '<span style="position:absolute;top:14px;left:14px;font-family:var(--f-mono);font-size:18px;font-weight:700;background:rgba(22,24,28,0.82);color:#FFF;padding:4px 12px;border-radius:8px;">' + esc(ratioTxt) + '</span>' +
    '</div>';
  }
  function videoMock(label, ratioTxt, durTxt, ytTxt) {
    return '<div style="width:100%;height:100%;background:linear-gradient(155deg,#181920 0%,#272A35 100%);color:#FFF;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;border-radius:inherit;">' +
      '<div style="width:74px;height:74px;border-radius:50%;background:#E11D48;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(225,29,72,0.45);">' +
        '<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><polygon points="10,6 24,15 10,24" fill="#FFF"/></svg>' +
      '</div>' +
      '<div style="font-size:22px;font-weight:700;margin-top:12px;text-align:center;">' + esc(label) + '</div>' +
      '<span style="position:absolute;top:14px;left:14px;font-family:var(--f-mono);font-size:17px;font-weight:700;background:rgba(255,255,255,0.16);color:#FFF;padding:4px 11px;border-radius:8px;">' + esc(ratioTxt + ' · ' + durTxt) + '</span>' +
      '<span style="position:absolute;bottom:14px;right:14px;font-family:var(--f-mono);font-size:17px;font-weight:700;background:#FFF;color:#16181C;padding:5px 13px;border-radius:999px;">▶ ' + esc(ytTxt) + ' ↗</span>' +
    '</div>';
  }

  // S38: 1 Ảnh lớn Split 50:50 tràn mép phải + Cột chữ Auto Layout trái
  var S38 = {
    id: 'S38',
    slug: 'S38_anh_1_split_5050',
    category: 'D7',
    name: '1 Ảnh lớn tràn nửa trang (50:50) & cột phân tích',
    legacy: 'Mới bổ sung · Chuẩn 1 ảnh',
    use_when: 'Có 1 bức ảnh hiện trường, chân dung hoặc bối cảnh chất lượng cao cần giữ kích thước lớn 920×1080px không bị cắt nhỏ.',
    avoid_when: 'Có từ 2 bức ảnh trở lên cần đặt cạnh nhau để đối chiếu.',
    routing: { intent: 'hinh_video', so_muc: '1', so_tu: 'M', co_anh_so: '1_anh_lon' },
    fields: [
      { name: 'title', label: 'Tiêu đề trái (52px)', max_words: { S: 6, M: 11, L: 15 } },
      { name: 'points', label: '3 ý phân tích Auto Layout', max_words: { S: 12, M: 38, L: 75 } },
      { name: 'photo', label: 'Khung ảnh phải 920×1080', max_words: { S: 4, M: 8, L: 12 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var pts = o.density === 'S'
        ? ['Xoay bàn lệch cửa sổ 45 độ.', 'Tắt đèn huỳnh quang trên trần.', 'Giữ hậu cảnh tối hơn mặt 1 nấc.']
        : ['Xoay mặt bàn lệch 45 độ so với cửa sổ để tạo vùng sáng tối tự nhiên trên gương mặt.', 'Tắt đèn trần trắng chiếu thẳng đỉnh đầu nhằm tránh bóng đổ dưới hốc mắt.', 'Đặt máy ở tiêu cự 2x cách người 1.8m giúp tách chủ thể khỏi kệ sách phía sau.'];
      return stage(
        '<div style="flex:1;display:grid;grid-template-columns:1fr 900px;gap:56px;align-items:stretch;height:100%;">' +
          '<div style="padding:54px 0;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div>' + topBar('II › MEDIA ẢNH · 1 ẢNH TRÀN 50:50', 'S38', '900×1080 · 5:6 BLEED') +
              '<h2 style="margin:12px 0 18px;font-family:var(--f-disp);font-size:52px;line-height:1.15;">Một nguồn sáng cửa sổ đủ tạo chiều sâu cho góc nói chuyện</h2>' +
              '<div style="display:flex;flex-direction:column;gap:18px;margin-top:26px;">' +
                pts.map(function (p, i) {
                  return '<div style="display:flex;gap:16px;align-items:flex-start;padding:18px 22px;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:16px;">' +
                    '<span style="font-family:var(--f-mono);font-size:22px;font-weight:700;color:var(--c-accent);">0' + (i + 1) + '</span>' +
                    '<span style="font-size:23px;line-height:1.45;">' + esc(p) + '</span></div>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div style="padding:20px 24px;border-radius:14px;background:var(--c-accent-soft);border-left:5px solid var(--c-accent);font-size:22px;font-weight:600;">Auto Layout: Gõ thêm chữ ở 3 thẻ trái, khối tự giãn dọc không chạm sang ảnh phải.</div>' +
          '</div>' +
          '<div style="height:100%;overflow:hidden;border-left:2px solid var(--c-border);">' + photoMock('ẢNH HIỆN TRƯỜNG TRÀN MÉP', '900 × 1080 px', 'Tự động căn giữa Scale Mode: FILL khi kéo ảnh mới vào', '#B45309') + '</div>' +
        '</div>', true
      );
    }
  };

  // S39: 2 Ảnh ngang 16:9 đối xứng (852×479) + Thẻ chữ dưới chân
  var S39 = {
    id: 'S39',
    slug: 'S39_anh_2_ngang_169',
    category: 'D7',
    name: '2 Ảnh ngang 16:9 song song & thẻ phân tích dưới chân',
    legacy: 'Mới bổ sung · Chuẩn 2 ảnh ngang',
    use_when: 'Có 2 bức ảnh chụp ngang (16:9 hoặc 3:2) cần đặt to rõ ngang nhau kèm lời giải thích ngay bên dưới từng ảnh.',
    avoid_when: 'Ảnh gốc quay dọc điện thoại 9:16 (dùng S40 để không bị cắt mất đầu và chân).',
    routing: { intent: 'hinh_video', so_muc: '2', so_tu: 'M', co_anh_so: '2_anh_ngang' },
    fields: [
      { name: 'left_card', label: 'Ảnh ngang 1 (852×479) + Thẻ chữ', max_words: { S: 10, M: 28, L: 48 } },
      { name: 'right_card', label: 'Ảnh ngang 2 (852×479) + Thẻ chữ', max_words: { S: 10, M: 28, L: 48 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var c1 = o.density === 'S' ? 'Đèn trần chiếu thẳng làm mặt tối, hậu cảnh lộn xộn.' : 'Ống kính 1x đặt sát bàn làm mép bàn bị cong nhẹ, ánh đèn trắng từ trần nhà làm phẳng toàn bộ khối mặt.';
      var c2 = o.density === 'S' ? 'Lùi máy 2 bước bật 2x, xoay đón sáng cửa sổ sạch gọn.' : 'Chuyển sang ống 2x lùi ra 1.8m: đường mép tường thẳng tắp, nền thu gọn lại và ánh sáng xiên làm nổi rõ đôi tay.';
      return stage(
        topBar('II › MEDIA ẢNH · 2 ẢNH NGANG ĐỐI XỨNG', 'S39', '2 × (852×479 · 16:9)') +
        '<h2 style="margin:0 0 22px;font-family:var(--f-disp);font-size:46px;line-height:1.16;">So sánh góc máy 1x đặt gần và ống kính 2x lùi xa trên cùng mặt bàn</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:stretch;">' +
          '<div style="display:flex;flex-direction:column;gap:18px;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:20px;">' +
            '<div style="width:100%;height:445px;border-radius:14px;overflow:hidden;">' + photoMock('ẢNH NGANG 01 · ỐNG 1X ĐẶT GẦN', '852 × 479 (16:9)', 'Bối cảnh sau lưng lọt vào khung nhiều', '#DC2626') + '</div>' +
            '<div style="padding:6px 8px;display:flex;flex-direction:column;gap:8px;">' +
              '<div style="font-size:27px;font-weight:700;color:var(--c-bad);">× Góc rộng đặt sát làm loãng điểm nhìn</div>' +
              '<div style="font-size:22px;line-height:1.45;color:var(--c-muted);">' + esc(c1) + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:18px;background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:20px;padding:20px;">' +
            '<div style="width:100%;height:445px;border-radius:14px;overflow:hidden;">' + photoMock('ẢNH NGANG 02 · ỐNG 2X LÙI 1.8M', '852 × 479 (16:9)', 'Đường gióng thẳng, hậu cảnh gọn sạch', '#059669') + '</div>' +
            '<div style="padding:6px 8px;display:flex;flex-direction:column;gap:8px;">' +
              '<div style="font-size:27px;font-weight:700;color:var(--c-good);">✓ Tiêu cự 2x gom gọn chủ thể chính</div>' +
              '<div style="font-size:22px;line-height:1.45;color:var(--c-ink);">' + esc(c2) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  };

  window.__D7_EXTRA_PART1 = [S38, S39];
  window.__D7_EXTRA_HELPERS = { esc: esc, kit: kit, norm: norm, topBar: topBar, stage: stage, photoMock: photoMock, videoMock: videoMock };
})();

// Phần 2 d7_extra.js: S40 (2 Ảnh dọc 4:5 + Chữ trái), S41 (2 Video 16:9 đối chiếu), S42 (3 Video dọc 9:16 Reels/TikTok)
(function () {
  'use strict';
  var H = window.__D7_EXTRA_HELPERS;
  var esc = H.esc, norm = H.norm, topBar = H.topBar, stage = H.stage, photoMock = H.photoMock, videoMock = H.videoMock;

  // S40: 2 Ảnh dọc 4:5 / 9:16 + Cột chữ chủ đạo bên trái (Không bao giờ bóp méo ảnh dọc!)
  var S40 = {
    id: 'S40',
    slug: 'S40_anh_2_doc_chu_trai',
    category: 'D7',
    name: '2 Ảnh dọc điện thoại (4:5 / 9:16) & cột luận điểm trái',
    legacy: 'Mới bổ sung · Chuẩn 2 ảnh dọc',
    use_when: 'Có 2 tấm ảnh chụp dọc điện thoại (4:5 hoặc 9:16): đặt 2 khung dọc bên phải để giữ đúng tỷ lệ gốc, dành cột trái cho tiêu đề và lời phân tích sâu.',
    avoid_when: 'Ảnh gốc chụp ngang 16:9 (chuyển sang S39 sẽ tận dụng diện tích tốt hơn).',
    routing: { intent: 'hinh_video', so_muc: '2', so_tu: 'M', co_anh_so: '2_anh_doc' },
    fields: [
      { name: 'left_col', label: 'Cột chữ trái (540px)', max_words: { S: 14, M: 38, L: 72 } },
      { name: 'v_photos', label: '2 Khung ảnh dọc phải (548×685)', max_words: { S: 8, M: 18, L: 30 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var lead = o.density === 'S'
        ? 'Hai tấm ảnh dọc đặt cạnh cột chữ trái giúp giữ trọn chiều cao khung điện thoại.'
        : 'Nếu lấy 2 ảnh dọc chia đều 2 cột toàn màn hình, ảnh sẽ bị cắt cụt trên dưới. Gom 2 khung dọc về nửa phải giúp ảnh cao thoáng đúng chuẩn 4:5, còn cột trái giải thích rõ ý.';
      return stage(
        topBar('II › MEDIA ẢNH · CỘT CHỮ TRÁI + 2 ẢNH DỌC', 'S40', '540px CHỮ + 2 × (548×685 · 4:5)') +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:540px 1fr 1fr;gap:32px;align-items:stretch;">' +
          '<div style="display:flex;flex-direction:column;justify-content:space-between;padding:12px 6px 12px 0;">' +
            '<div>' +
              '<h2 style="margin:0 0 18px;font-family:var(--f-disp);font-size:48px;line-height:1.15;">Đặt 2 ảnh dọc cạnh cột chữ để không cắt mất chi tiết</h2>' +
              '<p style="margin:0;font-size:24px;line-height:1.5;color:var(--c-muted);">' + esc(lead) + '</p>' +
            '</div>' +
            '<div style="background:var(--c-accent-soft);border:1.5px solid var(--c-accent);border-radius:16px;padding:22px 24px;">' +
              '<div style="font-family:var(--f-mono);font-size:19px;font-weight:700;color:var(--c-accent);margin-bottom:8px;">QUY TẮC TỶ LỆ DỌC</div>' +
              '<div style="font-size:22px;line-height:1.45;">Ảnh 4:5 hoặc 9:16 luôn đi theo cặp bên phải; cột trái co giãn Auto Layout theo số câu giải thích.</div>' +
            '</div>' +
          '</div>' +
          '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:14px;">' +
            '<div style="flex:1;border-radius:14px;overflow:hidden;">' + photoMock('ẢNH DỌC 01 · TRƯỚC', '548 × 685 (4:5)', 'Đứng sát tường trắng, thiếu chiều sâu', '#DC2626') + '</div>' +
            '<div style="font-size:22px;font-weight:700;color:var(--c-bad);">× Khung phẳng, thiếu lớp tiền cảnh</div>' +
          '</div>' +
          '<div style="background:var(--c-surface);border:2px solid var(--c-good);border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:14px;">' +
            '<div style="flex:1;border-radius:14px;overflow:hidden;">' + photoMock('ẢNH DỌC 02 · SAU', '548 × 685 (4:5)', 'Có tiền cảnh cạnh bàn & hậu cảnh sâu', '#059669') + '</div>' +
            '<div style="font-size:22px;font-weight:700;color:var(--c-good);">✓ Đủ 3 lớp không gian trước – giữa – sau</div>' +
          '</div>' +
        '</div>'
      );
    }
  };

  // S41: 2 Video ngang 16:9 đối chiếu + Nút mở YouTube riêng
  var S41 = {
    id: 'S41',
    slug: 'S41_video_2_doi_chieu',
    category: 'D7',
    name: '2 Video 16:9 đối chiếu trực diện kèm nút mở clip',
    legacy: 'Mới bổ sung · Chuẩn 2 video',
    use_when: 'Cần mở song song 2 video ví dụ (Trước/Sau hoặc 2 cách mở đầu của 2 kênh) trên hội trường mà không bị khóa cứng kích thước.',
    avoid_when: 'Có 3 video trở lên (dùng S42 cho 3 video dọc hoặc S43 cho 3 video ngang).',
    routing: { intent: 'hinh_video', so_muc: '2', so_tu: 'M', co_anh_so: '2_video' },
    fields: [
      { name: 'vid_1', label: 'Video 1 (852×479) + Nhận xét', max_words: { S: 10, M: 26, L: 44 } },
      { name: 'vid_2', label: 'Video 2 (852×479) + Nhận xét', max_words: { S: 10, M: 26, L: 44 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var d1 = o.density === 'S' ? 'Mở bài chào hỏi mất 6 giây đầu, người lạ lướt qua.' : 'Dành 6 giây đầu chỉ để giới thiệu tên tuổi trong khi khung hình đứng im không có hành động thực tế.';
      var d2 = o.density === 'S' ? 'Vào thẳng cảnh tay đang làm thật ngay giây đầu tiên.' : 'Bấm máy khi đôi tay đang thao tác dở việc, câu đầu gọi thẳng tình huống khách vừa hỏi sáng nay.';
      return stage(
        topBar('II › MEDIA VIDEO · 2 VIDEO NGANG ĐỐI CHIẾU', 'S41', '2 × (852×479 · 16:9)') +
        '<h2 style="margin:0 0 20px;font-family:var(--f-disp);font-size:46px;line-height:1.16;">Đối chiếu 3 giây mở đầu giữa hai cách vào bài thực tế</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:stretch;">' +
          '<div style="display:flex;flex-direction:column;gap:16px;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:20px;">' +
            '<div style="width:100%;height:445px;border-radius:14px;overflow:hidden;">' + videoMock('CLIP 01 · MỞ ĐẦU CHẬM NHỊP', '16:9', '0:42', 'YouTube · Mẫu cũ') + '</div>' +
            '<div style="font-size:26px;font-weight:700;color:var(--c-bad);">01 · Dạo đầu dài làm rớt người xem mới</div>' +
            '<div style="font-size:22px;line-height:1.45;color:var(--c-muted);">' + esc(d1) + '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:16px;background:var(--c-surface);border:2px solid var(--c-accent);border-radius:20px;padding:20px;">' +
            '<div style="width:100%;height:445px;border-radius:14px;overflow:hidden;">' + videoMock('CLIP 02 · VÀO VIỆC NGAY GIÂY 1', '16:9', '0:38', 'YouTube · Mẫu chuẩn') + '</div>' +
            '<div style="font-size:26px;font-weight:700;color:var(--c-good);">02 · Hành động thật giữ mắt ngay khung đầu</div>' +
            '<div style="font-size:22px;line-height:1.45;color:var(--c-ink);">' + esc(d2) + '</div>' +
          '</div>' +
        '</div>'
      );
    }
  };

  // S42: 3 Video dọc 9:16 (Reels / TikTok Trio)
  var S42 = {
    id: 'S42',
    slug: 'S42_video_3_doc_916',
    category: 'D7',
    name: '3 Video dọc 9:16 (Reels / TikTok) kèm cột mổ xẻ cạnh bên',
    legacy: 'Mới bổ sung · Chuẩn 3 video dọc',
    use_when: 'Trình bày 3 video ngắn quay dọc điện thoại (Reels, TikTok, Shorts): mỗi thẻ ghép khung 9:16 bên trái với ghi chú kỹ thuật bên phải.',
    avoid_when: 'Ba video gốc quay ngang 16:9 trên YouTube (bắt buộc dùng khung Bento 1+2 ở S43).',
    routing: { intent: 'hinh_video', so_muc: '3', so_tu: 'M', co_anh_so: '3_video_doc' },
    fields: [
      { name: 'reels', label: '3 Thẻ (Khung 9:16 + Cột chú thích)', max_words: { S: 18, M: 48, L: 84 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var clips = [
        { code: 'CLIP 01 · XE ĐÓN', title: 'Đổi góc lệch 35°', desc: o.density === 'S' ? 'Ghép 3 cảnh tĩnh 5 giây.' : 'Mở cửa xe (Toàn) → Bước lên (Trung) → Đặt vali gọn (Cận).' },
        { code: 'CLIP 02 · MÓN ĂN', title: 'Bắt làn khói nóng', desc: o.density === 'S' ? 'Đón sáng ngược cửa sổ.' : 'Đặt máy 2x ngang mặt bát để thấy rõ làn khói bốc lên trên nền tối.' },
        { code: 'CLIP 03 · PHÒNG NGHỈ', title: 'Mở rèm đón nắng', desc: o.density === 'S' ? 'Giữ máy tĩnh, người bước vào.' : 'Khóa nét cố định ở cửa ban công, nhân vật bước vào kéo nhẹ rèm.' }
      ];
      return stage(
        topBar('II › MEDIA VIDEO · 3 VIDEO DỌC 9:16 (REELS / TIKTOK)', 'S42', '3 × KHUNG DỌC 9:16 (300×533)') +
        '<h2 style="margin:0 0 22px;font-family:var(--f-disp);font-size:46px;line-height:1.16;">Ba mẫu video ngắn quay dọc điện thoại áp dụng cho ba bối cảnh</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;align-items:stretch;">' +
          clips.map(function (c, idx) {
            return '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:18px;display:grid;grid-template-columns:280px 1fr;gap:18px;align-items:stretch;">' +
              '<div style="border-radius:14px;overflow:hidden;height:100%;">' + videoMock('9:16 #' + (idx + 1), '9:16', '0:25', 'Mở clip') + '</div>' +
              '<div style="display:flex;flex-direction:column;justify-content:space-between;padding:6px 2px;">' +
                '<div>' +
                  '<div style="font-family:var(--f-mono);font-size:18px;font-weight:700;color:var(--c-accent);margin-bottom:8px;">' + esc(c.code) + '</div>' +
                  '<div style="font-size:26px;font-weight:700;line-height:1.25;margin-bottom:10px;">' + esc(c.title) + '</div>' +
                  '<div style="font-size:21px;line-height:1.45;color:var(--c-muted);">' + esc(c.desc) + '</div>' +
                '</div>' +
                '<div style="font-family:var(--f-mono);font-size:18px;font-weight:700;color:var(--c-accent);padding-top:10px;border-top:1px dashed var(--c-border);">↗ Bấm mở video</div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>'
      );
    }
  };

  window.__D7_EXTRA_PART2 = [S40, S41, S42];
})();

// Phần 3 d7_extra.js: S43 (3 Video ngang 16:9 Bento 1+2), S44 (Minh họa Sơ đồ -> Ảnh kết quả), S45 (3 Thẻ Minh họa Vector)
(function () {
  'use strict';
  var H = window.__D7_EXTRA_HELPERS;
  var esc = H.esc, kit = H.kit, norm = H.norm, topBar = H.topBar, stage = H.stage, photoMock = H.photoMock, videoMock = H.videoMock;

  // S43: 3 Video ngang 16:9 Bố cục 1 Chính lớn (1040×585) + 2 Phụ xếp chồng bên phải (640×360)
  var S43 = {
    id: 'S43',
    slug: 'S43_video_3_ngang_bento',
    category: 'D7',
    name: '3 Video ngang 16:9 bố cục Bento (1 chính lớn + 2 phụ xếp chồng)',
    legacy: 'Mới bổ sung · Chuẩn 3 video ngang',
    use_when: 'Có 3 video ngang 16:9 trên 1 trang: thay vì xếp 3 ô nhỏ xíu ngang hàng làm trống 60% mặt slide, đặt 1 clip chính lớn bên trái và xếp chồng 2 clip đối chứng bên phải.',
    avoid_when: 'Ba video gốc là định dạng dọc 9:16 (chuyển sang S42).',
    routing: { intent: 'hinh_video', so_muc: '3', so_tu: 'M', co_anh_so: '3_video_ngang' },
    fields: [
      { name: 'hero_vid', label: 'Video 1 chính (1040×585) + Đúc kết', max_words: { S: 12, M: 28, L: 46 } },
      { name: 'side_vids', label: '2 Video phụ phải (640×300 × 2)', max_words: { S: 10, M: 24, L: 40 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var heroTxt = o.density === 'S'
        ? 'Mẫu chuẩn: 10 cảnh tĩnh nối nhịp 4 giây, giữ âm thanh hiện trường tự nhiên.'
        : 'Mẫu chính đáng học nhất: kết hợp trọn vẹn ánh sáng cửa sổ xiên, đổi cỡ cảnh Toàn – Trung – Cận mượt mà không cần hiệu ứng chuyển cảnh phức tạp.';
      return stage(
        topBar('II › MEDIA VIDEO · 3 VIDEO NGANG BENTO (1 CHÍNH + 2 PHỤ)', 'S43', '1040×585 CHÍNH + 2 × (640×310)') +
        '<h2 style="margin:0 0 18px;font-family:var(--f-disp);font-size:44px;line-height:1.16;">Ba ví dụ thực tế: Một clip mẫu chính cỡ lớn và hai clip tham khảo bổ trợ</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:1040px 1fr;gap:34px;align-items:stretch;">' +
          '<div style="background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:20px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">' +
            '<div style="width:100%;height:555px;border-radius:14px;overflow:hidden;">' + videoMock('VIDEO 01 (CHÍNH) · MẪU ĐẦY ĐỦ 3 CỠ CẢNH', '16:9 HERO', '1:15', 'YouTube · Clip #1') + '</div>' +
            '<div style="padding:4px 6px;"><div style="font-size:25px;font-weight:700;color:var(--c-ink);margin-bottom:4px;">★ Điểm học chính từ Video 01</div><div style="font-size:21px;line-height:1.42;color:var(--c-ink);">' + esc(heroTxt) + '</div></div>' +
          '</div>' +
          '<div style="display:grid;grid-template-rows:1fr 1fr;gap:22px;">' +
            '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:18px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">' +
              '<div style="flex:1;border-radius:12px;overflow:hidden;">' + videoMock('VIDEO 02 · CÁCH VÀO BÀI', '16:9 PHỤ', '0:34', 'Clip #2') + '</div>' +
              '<div style="font-size:21px;font-weight:700;">02 · Mở đầu bằng câu hỏi tại bàn</div>' +
            '</div>' +
            '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:18px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">' +
              '<div style="flex:1;border-radius:12px;overflow:hidden;">' + videoMock('VIDEO 03 · NHỊP CẮT CẬN', '16:9 PHỤ', '0:48', 'Clip #3') + '</div>' +
              '<div style="font-size:21px;font-weight:700;">03 · Cắt khi đôi tay vẫn đang thao tác</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  };

  // S44: Minh họa Sơ đồ Góc máy / Ánh sáng (Top-down Setup) => Ảnh Kết quả thực tế
  var S44 = {
    id: 'S44',
    slug: 'S44_minh_hoa_so_do_va_anh',
    category: 'D7',
    name: 'Minh họa sơ đồ mặt bằng đặt máy ⇒ Ảnh khung hình kết quả',
    legacy: 'Mới bổ sung · Minh họa + Ảnh',
    use_when: 'Dạy cách đặt chân máy, góc lệch 30–45°, vị trí cửa sổ hoặc đèn: bên trái vẽ sơ đồ nhìn từ trần xuống, bên phải cho xem ngay bức ảnh thu được.',
    avoid_when: 'Nội dung thuần lý thuyết không có bối cảnh không gian.',
    routing: { intent: 'hinh_video', so_muc: '2', so_tu: 'M', co_anh_so: 'minh_hoa_va_anh' },
    fields: [
      { name: 'diagram', label: 'Sơ đồ mặt bằng trái (740×620)', max_words: { S: 8, M: 18, L: 28 } },
      { name: 'result_img', label: 'Ảnh kết quả phải (860×620) + Thông số', max_words: { S: 10, M: 24, L: 42 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var note = o.density === 'S' ? 'Ống 2x · Cách 1.8m · Sáng xiên 45°.' : 'Đặt điện thoại lùi 1.8m bật ống 2x, xoay ghế lệch 45 độ đón sáng cửa sổ giúp nửa mặt sáng rõ, nửa mặt có chiều sâu.';
      var setupSvg = '<svg viewBox="0 0 560 400" style="width:100%;height:420px;">' +
        '<rect x="20" y="20" width="520" height="360" rx="18" fill="#FBF8F1" stroke="#DFD7C5" stroke-width="2.5"/>' +
        '<rect x="36" y="90" width="18" height="200" rx="6" fill="#38BDF8"/><text x="68" y="196" font-size="20" font-weight="700" fill="#0369A1">Cửa sổ sáng tự nhiên</text>' +
        '<path d="M58 130 L250 185 M58 190 L250 195 M58 250 L250 205" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="7 6"/>' +
        '<rect x="230" y="140" width="150" height="90" rx="12" fill="#EDE7D9" stroke="#57534E" stroke-width="2.5"/><text x="305" y="192" text-anchor="middle" font-size="20" font-weight="700" fill="#16181C">Mặt bàn</text>' +
        '<circle cx="305" cy="105" r="24" fill="#16181C"/><text x="305" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#16181C">Người nói</text>' +
        '<rect x="370" y="305" width="90" height="38" rx="8" fill="#B45309"/><text x="415" y="330" text-anchor="middle" font-size="18" font-weight="700" fill="#FFF">Máy 2x</text>' +
        '<line x1="405" y1="305" x2="318" y2="132" stroke="#B45309" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<text x="415" y="220" font-size="20" font-weight="700" fill="#B45309">Góc 45° · 1.8m</text>' +
      '</svg>';
      return stage(
        topBar('II › MEDIA MINH HỌA · SƠ ĐỒ MẶT BẰNG ⇒ ẢNH KẾT QUẢ', 'S44', 'SƠ ĐỒ 740px ⇒ ẢNH 860px') +
        '<h2 style="margin:0 0 20px;font-family:var(--f-disp);font-size:46px;line-height:1.16;">Sơ đồ đặt máy đón sáng cửa sổ 45 độ và khung hình thu được</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:740px 84px 1fr;gap:20px;align-items:center;">' +
          '<div style="height:100%;background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div style="font-family:var(--f-mono);font-size:20px;font-weight:700;color:var(--c-accent);">01 · SƠ ĐỒ NHÌN TỪ TRÊN XUỐNG</div>' +
            setupSvg +
            '<div style="font-size:21px;color:var(--c-muted);">Tắt bóng đèn huỳnh quang trên trần trước khi bấm máy.</div>' +
          '</div>' +
          '<div style="color:var(--c-accent);display:flex;justify-content:center;"><div style="width:72px;height:48px;">' + kit('op_imp') + '</div></div>' +
          '<div style="height:100%;background:var(--c-accent-soft);border:2px solid var(--c-accent);border-radius:20px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;">' +
            '<div style="flex:1;border-radius:14px;overflow:hidden;">' + photoMock('02 · KHUNG HÌNH KẾT QUẢ TRÊN ĐIỆN THOẠI', '16:9 / 4:5 OUTPUT', 'Mặt có khối sáng tối dịu, nền sau tách lớp sạch', '#059669') + '</div>' +
            '<div style="font-size:22px;line-height:1.45;font-weight:600;color:var(--c-ink);">' + esc(note) + '</div>' +
          '</div>' +
        '</div>'
      );
    }
  };

  // S45: 3 Thẻ Minh họa Vector / Cơ chế + Khối chữ Auto Layout dưới chân
  var S45 = {
    id: 'S45',
    slug: 'S45_minh_hoa_3_the_vector',
    category: 'D7',
    name: '3 Thẻ hình vẽ minh họa trực quan & giải nghĩa Auto Layout',
    legacy: 'Mới bổ sung · 3 hình minh họa',
    use_when: 'Giải thích 3 khái niệm thị giác (như 3 lớp chiều sâu, 3 quy tắc bố cục, 3 bước ánh sáng) cần hình vẽ minh họa lớn ở nửa trên mỗi thẻ.',
    avoid_when: 'Chỉ có chữ thuần túy không có hình vẽ (dùng S16 hoặc S21).',
    routing: { intent: 'hinh_video', so_muc: '3', so_tu: 'M', co_anh_so: '3_minh_hoa' },
    fields: [
      { name: 'cards', label: '3 Thẻ (Hình vẽ 310px + Chữ dưới)', max_words: { S: 18, M: 48, L: 84 } }
    ],
    render: function (opts) {
      var o = norm(opts);
      var items = [
        { k: '01 · ĐƯỜNG GIÓNG 1/3', t: 'Đặt mắt vào giao điểm trên', d: o.density === 'S' ? 'Bật lưới 9 ô trên máy.' : 'Bật lưới 3×3 trong cài đặt camera, đặt tầm mắt nhân vật nằm đúng đường kẻ ngang 1/3 phía trên.', ico: 'frm_grid33' },
        { k: '02 · ĐỔI GÓC ≥ 30 ĐỘ', t: 'Dời chân trước khi bấm cảnh mới', d: o.density === 'S' ? 'Tránh cắt giật trùng góc.' : 'Mỗi khi chuyển từ cảnh Toàn sang cảnh Trung, bước sang ngang tối thiểu 30 độ để nối cảnh êm mắt.', ico: 'angle_30' },
        { k: '03 · GIỮ TĨNH 5 GIÂY', t: 'Đợi hành động diễn ra trọn nhịp', d: o.density === 'S' ? 'Không lia máy qua lại.' : 'Khóa yên khung hình trong 5 giây đầu và 3 giây cuối câu để lúc dựng dễ cắt nối theo phách nhạc.', ico: 'ico_clock' }
      ];
      return stage(
        topBar('II › MEDIA MINH HỌA · 3 THẺ HÌNH VẼ + GIẢI NGHĨA', 'S45', '3 × (552×300 HÌNH + AUTO TEXT)') +
        '<h2 style="margin:0 0 22px;font-family:var(--f-disp);font-size:46px;line-height:1.16;">Ba quy tắc thị giác cơ bản minh họa ngay trên thẻ</h2>' +
        '<div style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);gap:30px;align-items:stretch;">' +
          items.map(function (it) {
            return '<div style="background:var(--c-surface);border:1.5px solid var(--c-border);border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:18px;">' +
              '<div style="height:285px;border-radius:14px;background:var(--c-accent-soft);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:center;color:var(--c-accent);">' +
                '<div style="width:128px;height:128px;">' + kit(it.ico) + '</div>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;gap:8px;flex:1;">' +
                '<div style="font-family:var(--f-mono);font-size:19px;font-weight:700;color:var(--c-accent);">' + esc(it.k) + '</div>' +
                '<div style="font-size:28px;font-weight:700;line-height:1.25;">' + esc(it.t) + '</div>' +
                '<div style="font-size:22px;line-height:1.46;color:var(--c-muted);">' + esc(it.d) + '</div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>'
      );
    }
  };

  var allExtra = (window.__D7_EXTRA_PART1 || []).concat(window.__D7_EXTRA_PART2 || []).concat([S43, S44, S45]);
  window.registerSlideFrames(allExtra);
})();
