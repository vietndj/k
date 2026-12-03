// Nguồn sự thật trung tâm: Hệ thống Khung Slide Figma Thế hệ 3.0 (Chốt cùng Quân 1)
// 3 Trục độc lập: 8 Danh mục (37 khung gốc S01..S37) × Biến thể (S/M/L, Sáng/Tối) × 3 Bộ Font (P1..P3)
(function () {
  'use strict';

  window.SLIDE_REGISTRY = [];
  window.registerSlideFrames = function (arr) {
    if (Array.isArray(arr)) {
      arr.forEach(function (item) { window.SLIDE_REGISTRY.push(item); });
    }
  };

  window.SLIDE_META = {
    version: '3.0.0',
    canvas: { width: 1920, height: 1080, safeMarginX: 112, safeMarginY: 72, minFontPt: 20 },
    typeScale: {
      partHeroNum: 460,
      level1Title: 112,
      level2Num: 156,
      level2Title: 72,
      level3Key: 54,
      slideHeading: 42,
      cardTitle: 30,
      bodyLead: 26,
      bodyStandard: 23,
      captionMeta: 20
    },
    densityTiers: {
      S: { id: 'S', label: 'Ít chữ (S ≤ 25 từ)', maxWords: 25, desc: 'Khẩu quyết, số neo lớn, tuyên ngôn 1 dòng, khoảng thở ≥ 60% mặt slide.' },
      M: { id: 'M', label: 'Vừa chữ (M 26–70 từ)', maxWords: 70, desc: 'Chuẩn thuyết trình hội trường: quét mắt 4 giây nắm trọn ý chính và kết luận.' },
      L: { id: 'L', label: 'Nhiều chữ (L 71–140 từ)', maxWords: 140, desc: 'Tối đa cho 1 slide (quá 140 từ bắt buộc tự tách slide để giữ chữ ≥ 22pt).' }
    },
    antiMonotonyRules: [
      { code: 'R1', name: 'Cấm lặp khung liền kề', rule: '2 slide đứng cạnh nhau không bao giờ dùng cùng 1 mã khung Sxx.' },
      { code: 'R2', name: 'Trần 3 slide cùng danh mục', rule: 'Không đặt quá 3 slide liên tiếp thuộc cùng 1 danh mục D1..D8.' },
      { code: 'R3', name: 'Nhịp thở tự động mỗi 5–7 slide', rule: 'Sau 5–6 slide giải thích/so sánh/số liệu (D3–D7), chèn 1 slide nhịp thở D2 (câu hỏi mở, số lớn hoặc thơ lục bát).' },
      { code: 'R4', name: 'Trần cứng 140 từ / slide', rule: 'Vượt 140 từ hệ thống tự động tách thành 2 slide nối mạch thay vì thu nhỏ chữ dưới 20pt.' }
    ],
    routingKeys: [
      { key: 'intent', label: '1. Ý đồ câu nói', desc: 'Điều hướng / Tuyên bố / Giải thích / So sánh / Quy trình / Bằng chứng / Hình-Video / Thực hành' },
      { key: 'so_muc', label: '2. Số mục ngang hàng', desc: '1 tâm điểm · 2 vế đối lập · 3 nhịp/tầng · 4 ô ma trận · 5–9 mục chuỗi/lưới' },
      { key: 'so_tu', label: '3. Tổng số từ của ý', desc: 'S (≤ 25 từ) · M (26–70 từ) · L (71–140 từ) · >140 từ tự tách đôi' },
      { key: 'co_anh_so', label: '4. Chất liệu đi kèm', desc: 'Thuần chữ · Có số liệu % · Có ảnh dọc 9:16 / ngang 16:9 · Có link Video · Có ảnh màn hình thao tác' }
    ],
    fontArchetypes: [
      {
        id: 'P1',
        name: 'P1 · Biên tập tạp chí (Mặc định)',
        badge: '100% OFL · Khớp mọi máy',
        bestFor: '80% bài giảng tư duy, kế hoạch từng bước khi xây kênh, đào tạo đội ngũ, tài liệu chia sẻ rộng',
        commercial: false,
        roles: {
          display: { role: 'Tiêu đề lớn (Display)', figma_family: 'Newsreader', figma_style: 'SemiBold Italic', css_family: "'FD Newsreader Display', Georgia, serif", weight: 600, italic: true },
          body: { role: 'Nội dung & Thẻ (Body)', figma_family: 'Be Vietnam Pro', figma_style: 'Regular / Bold', css_family: "'Be Vietnam Pro', -apple-system, sans-serif", weight: 400 },
          mono: { role: 'Thông số & Nhãn (Mono)', figma_family: 'JetBrains Mono', figma_style: 'Medium', css_family: "'JetBrains Mono', monospace", weight: 500 },
          anchor: { role: 'Số neo lớn (Anchor)', figma_family: 'Newsreader', figma_style: 'Bold Italic', css_family: "'FD Newsreader Display', Georgia, serif", weight: 700, italic: true },
          poem: { role: 'Thơ lục bát (Vai phụ)', figma_family: 'FD Bluu Next', figma_style: 'Bold', css_family: "'FD Bluu Next', 'FD Newsreader Display', serif", weight: 700 }
        }
      },
      {
        id: 'P2',
        name: 'P2 · Thực chiến hiện trường',
        badge: 'Local Mac + Fallback OFL',
        bestFor: 'Hướng dẫn quay dựng, BĐS, kinh doanh thực tế, AI & quy trình kỹ thuật rõ khỏe',
        commercial: true,
        localProbe: 'FD Monument Grotesk',
        fallbackNote: 'Bản web thay thế OFL (Archivo × Be Vietnam Pro) · Figma dùng Monument Grotesk × Aeonik',
        roles: {
          display: { role: 'Tiêu đề lớn (Display)', figma_family: 'FD Monument Grotesk', figma_style: 'Bold', css_family: "'FD Monument Grotesk', 'Archivo', sans-serif", weight: 700, italic: false },
          body: { role: 'Nội dung & Thẻ (Body)', figma_family: 'FD Aeonik', figma_style: 'Regular / Bold', css_family: "'FD Aeonik', 'SVN-Aeonik', 'Be Vietnam Pro', sans-serif", weight: 400 },
          mono: { role: 'Thông số & Nhãn (Mono)', figma_family: 'FD Monument Grotesk Mono', figma_style: 'Medium', css_family: "'FD Monument Grotesk Mono', 'JetBrains Mono', monospace", weight: 500 },
          anchor: { role: 'Số neo lớn (Anchor)', figma_family: 'FD Monument Grotesk', figma_style: 'Black', css_family: "'FD Monument Grotesk', 'Archivo', sans-serif", weight: 800, italic: false },
          poem: { role: 'Thơ lục bát (Vai phụ)', figma_family: 'FD Bluu Next', figma_style: 'Bold', css_family: "'FD Bluu Next', 'FD Newsreader Display', serif", weight: 700 }
        }
      },
      {
        id: 'P3',
        name: 'P3 · Tinh tuyển sang trọng',
        badge: 'Local Mac + Fallback OFL',
        bestFor: 'Spa, thẩm mỹ, thương hiệu cá nhân cao cấp, bài chia sẻ chiều sâu tâm lý',
        commercial: true,
        localProbe: 'FD Freight Display',
        altNote: 'Dự phòng kho Mac: FD Domaine Display × FD Tiempos Text',
        fallbackNote: 'Bản web thay thế OFL (FD Spectral × Be Vietnam Pro) · Figma dùng Freight Display × Untitled Sans',
        roles: {
          display: { role: 'Tiêu đề lớn (Display)', figma_family: 'FD Freight Display', figma_style: 'Medium Italic', css_family: "'FD Freight Display', 'SVN-Freight Display', 'FD Spectral', serif", weight: 600, italic: true, alt: 'FD Domaine Display' },
          body: { role: 'Nội dung & Thẻ (Body)', figma_family: 'FD Untitled Sans', figma_style: 'Regular / Medium', css_family: "'FD Untitled Sans', 'FD Aeonik', 'Be Vietnam Pro', sans-serif", weight: 400, alt: 'FD Tiempos Text' },
          mono: { role: 'Thông số & Nhãn (Mono)', figma_family: 'FD Aeonik Mono', figma_style: 'Regular', css_family: "'FD Aeonik Mono', 'JetBrains Mono', monospace", weight: 500 },
          anchor: { role: 'Số neo lớn (Anchor)', figma_family: 'FD Ivar Fine', figma_style: 'SemiBold', css_family: "'FD Ivar Fine', 'SVN-Ivar Fine', 'FD Spectral', serif", weight: 600, italic: false },
          poem: { role: 'Thơ lục bát (Vai phụ)', figma_family: 'FD Bluu Next', figma_style: 'Bold', css_family: "'FD Bluu Next', 'FD Spectral', serif", weight: 700 }
        }
      }
    ],
    industries: [
      { id: 'quay_dung', label: 'Quay dựng & Khung hình' },
      { id: 'xay_kenh', label: 'Xây kênh & Nội dung' },
      { id: 'kinh_doanh', label: 'Kinh doanh & Bán hàng' },
      { id: 'ai', label: 'Ứng dụng AI & Hệ thống' }
    ],
    categories: [
      { id: 'D1', code: 'D1', short: 'Điều hướng & Danh mục', title: 'D1 · Điều hướng & Phân cấp Danh mục (Cấp 1 → 2 → 3)', count: 6, range: 'S01–S06', accent: '#B45309', logic: 'Giúp người xem nhận ra trong 0.5 giây đang ở Phần lớn nào (Cấp 1 nền tối), Chương nào (Cấp 2 khối màu 1/3) hay Quy tắc con nào (Cấp 3 dải đầu + Khẩu quyết Tracker, không lặp bìa đen).' },
      { id: 'D2', code: 'D2', short: 'Tuyên bố & Ít chữ', title: 'D2 · Tuyên bố, Điểm neo & Nhịp thở Ít chữ', count: 5, range: 'S07–S11', accent: '#0F766E', logic: 'Dành cho mệnh đề ≤ 25 từ: chốt luận điểm song tấu, lật ngộ nhận Không phải A → Mà là B, neo 1 con số khổng lồ, đặt câu hỏi mở hội trường hoặc khoảng lặng 4 câu lục bát.' },
      { id: 'D3', code: 'D3', short: 'Giải thích & Đọc hiểu', title: 'D3 · Giải thích Cơ chế & Đọc hiểu (Vừa / Nhiều chữ)', count: 4, range: 'S12–S15', accent: '#1D4ED8', logic: 'Xử lý lượng chữ 40–140 từ mà không tạo bức tường chữ nhờ cột trái neo luận điểm (Editorial Sticky), lưới Bento bất đối xứng, 2 khối nối cung hệ quả và bảng Spec bắt lỗi.' },
      { id: 'D4', code: 'D4', short: 'So sánh & Đối chiếu', title: 'D4 · So sánh, Chuyển hóa & Đối chiếu Đa chiều', count: 5, range: 'S16–S20', accent: '#BE123C', logic: 'Phân tách rõ Đúng/Sai, Trước→Sau có cầu nối thao tác ở giữa, bảng đa tiêu chí, ma trận tư duy 2×2 và thang phổ độ lệch giữa hai thái cực.' },
      { id: 'D5', code: 'D5', short: 'Quy trình & Tầng tâm lý', title: 'D5 · Cấu trúc, Quy trình & Tầng Tâm lý', count: 6, range: 'S21–S26', accent: '#7C3AED', logic: 'Biến lời giảng trừu tượng thành hình học có hướng: bước ngang, trục thời gian, vòng lặp 3 nhịp, tháp 3 tầng SAFE–REAL–RAW, tháp lọc người xem Lurker và công thức toán tử.' },
      { id: 'D6', code: 'D6', short: 'Bằng chứng & Số liệu', title: 'D6 · Bằng chứng Thực tế, Tỷ lệ & Case Study', count: 4, range: 'S27–S30', accent: '#047857', logic: 'Chứng minh bằng con số thật: lưới 100 chấm 90–9–1, thanh tỷ trọng 20/80, bảng KPI kèm mức tăng so với nền cũ và hồ sơ Case Study học viên.' },
      { id: 'D7', code: 'D7', short: 'Media: Ảnh, Video & Minh họa', title: 'D7 · Media Toàn diện: Ảnh (1–4 ảnh), Video (1–3 clip) & Minh họa', count: 12, range: 'S31–S34, S38–S45', accent: '#C2410C', logic: 'Quy chuẩn hóa kích thước toán học trên 1920×1080 cho mọi cỡ ảnh (50:50 tràn mép, 2 ảnh ngang 16:9, 2 ảnh dọc 4:5 + chữ trái, 4 ảnh dọc cỡ cảnh, lưới 3×3), mọi số lượng video (1 clip lớn, 2 clip đối chiếu, 3 clip dọc 9:16, 3 clip ngang Bento 1 chính + 2 phụ) và sơ đồ minh họa.' },
      { id: 'D8', code: 'D8', short: 'Thực hành & Đóng gói', title: 'D8 · Thực hành, Kịch bản Mẫu & Đóng gói Hành động', count: 3, range: 'S35–S37', accent: '#334155', logic: 'Chuyển kiến thức thành việc làm ngay: sổ biên lai checklist rà soát, khung kịch bản thoại 7 câu có mốc giây và trang bài tập + tổng kết cuối buổi.' }
    ]
  };
})();
