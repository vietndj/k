#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
figma_to_web.py — Cầu nối 1 chạm chuyển Slide Figma đang mở sang Web Bài Giảng Học Viên
======================================================================================
Cách dùng:
  python3 tools/figma_to_web.py --out hoc-vien-mau.html [--sample-deck]
  python3 tools/figma_to_web.py --export-json deck.json

Cơ chế Hybrid thông minh (Giải quyết triệt để bài toán chuyển Figma -> Web):
1. Đọc trực tiếp từ cửa sổ Figma đang mở qua cổng 8765 (không cần upload thủ công).
2. Tự nhận diện mã khung [S01..S45], hút toàn bộ văn bản thật (để tìm kiếm & đọc chữ lớn trên điện thoại),
   hút toàn bộ đường link YouTube/tài liệu anh Việt gắn trên slide, và kết xuất khung hình chuẩn 16:9.
3. Sinh ra trang HTML Web Học Viên 2 chế độ:
   - Chế độ 1 (Máy tính / Hội trường): Trình chiếu 16:9 phím mũi tên ← →, mục lục nhanh, nút mở YouTube.
   - Chế độ 2 (Điện thoại Học viên): Tự động chuyển thành Bài đọc dọc chữ lớn 17.5px + thẻ video bấm mở ngay.
"""

import argparse
import html
import json
import time
import urllib.request
from pathlib import Path

SERVER_URL = "http://127.0.0.1:8765"


def extract_from_figma(sample_only: bool = False, target: str = None) -> dict:
    pick_list = ["S01", "S04", "S08", "S12", "S16", "S24", "S27", "S33", "S38", "S43", "S36", "S37"] if sample_only else None
    tok = (Path.home() / ".cache/figma_bridge.token").read_text("utf-8").strip()
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    body = {"action": "EXPORT_WEB_DECK", "scale": 0.45, "pick": pick_list, "timeout": 60}
    if target:
        body["target"] = target
    req = urllib.request.Request(
        f"{SERVER_URL}/api/rpc",
        data=json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json", "X-Bridge-Token": tok},
    )
    raw = json.loads(opener.open(req, timeout=65).read().decode("utf-8"))
    if not raw.get("ok"):
        raise RuntimeError(f"Lỗi RPC từ Figma Bridge v4.5: {raw.get('error')}")
    res = raw.get("result") or {}
    exports = res.pop("exports", {}) or {}
    for s in res.get("slides", []):
        b64 = exports.get(s.pop("expKey", ""), "")
        s["imgDataUri"] = f"data:image/jpeg;base64,{b64}" if b64 else ""
    return res


def build_student_html(deck: dict) -> str:
    title = html.escape(deck.get("deckTitle") or "Bài giảng")
    slides = deck.get("slides") or []
    payload_json = json.dumps(deck, ensure_ascii=False).replace("</", "<\\/")
    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Bài giảng Học viên: {title} — Chuyển tự động từ Figma ({len(slides)} trang)</title>
  <link rel="stylesheet" href="https://font.fedu.vn/cdn/core.css" crossorigin="anonymous">
  <style>
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; font-family: 'Be Vietnam Pro', -apple-system, sans-serif; background: #F5F3EE; color: #16181C; line-height: 1.55; }}
    .bar {{ position: sticky; top: 0; z-index: 40; background: rgba(22,24,28,0.96); color: #FFF; padding: 10px 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }}
    .bar-title {{ font-size: 15px; font-weight: 800; }}
    .bar-sub {{ font-size: 12px; color: #A1A1AA; }}
    .btns {{ display: flex; flex-wrap: wrap; gap: 6px; }}
    .btn {{ border: 1px solid #3F3F46; background: #27272A; color: #FFF; padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 700; cursor: pointer; text-decoration: none; }}
    .btn.is-active {{ background: #F59E0B; color: #16181C; border-color: #F59E0B; }}
    .wrap {{ max-width: 1240px; margin: 0 auto; padding: 20px 16px 64px; }}
    /* Chế độ 1: Trình chiếu 16:9 */
    .deck-player {{ display: grid; grid-template-columns: 270px minmax(0, 1fr); gap: 18px; align-items: start; }}
    .toc {{ background: #FFF; border: 1px solid #E2DDD2; border-radius: 14px; padding: 10px; max-height: 78vh; overflow-y: auto; }}
    .toc-btn {{ width: 100%; text-align: left; border: none; background: transparent; padding: 8px 10px; border-radius: 8px; font-size: 12.5px; font-weight: 600; cursor: pointer; display: flex; justify-content: space-between; gap: 6px; color: #16181C; }}
    .toc-btn.is-active {{ background: #16181C; color: #FFF; }}
    .stage-card {{ background: #FFF; border: 1px solid #E2DDD2; border-radius: 16px; padding: 16px; }}
    .slide-img {{ width: 100%; aspect-ratio: 16 / 9; object-fit: contain; border-radius: 10px; border: 1px solid #E5E0D5; background: #13151A; display: block; }}
    .nav-row {{ display: flex; justify-content: space-between; align-items: center; margin-top: 12px; gap: 10px; flex-wrap: wrap; }}
    .yt-pill {{ display: inline-flex; align-items: center; gap: 6px; background: #FEF2F2; color: #BE123C; border: 1px solid #FECDD3; padding: 6px 13px; border-radius: 999px; font-size: 13px; font-weight: 700; text-decoration: none; }}
    /* Chế độ 2: Bài đọc dọc Điện thoại Học viên */
    .study-feed {{ max-width: 740px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }}
    .study-card {{ background: #FFF; border: 1px solid #E2DDD2; border-radius: 18px; padding: 18px; box-shadow: 0 2px 10px rgba(0,0,0,0.03); }}
    .study-crumb {{ font-family: 'JetBrains Mono', monospace; font-size: 11.5px; font-weight: 700; color: #B45309; }}
    .study-h2 {{ margin: 5px 0 12px; font-size: 20px; font-weight: 800; line-height: 1.32; }}
    .study-ul {{ margin: 12px 0 0; padding-left: 20px; font-size: 16.5px; color: #292524; display: flex; flex-direction: column; gap: 8px; }}
    .links-box {{ margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px; }}
    @media (max-width: 860px) {{ .deck-player {{ grid-template-columns: 1fr; }} .toc {{ max-height: 200px; }} }}
  </style>
</head>
<body>
  <header class="bar">
    <div>
      <div class="bar-title">🎓 Bản Web Học Viên · Xuất trực tiếp từ Figma “{title}” ({len(slides)} trang mẫu tiêu biểu)</div>
      <div class="bar-sub">Hỗ trợ phím mũi tên ← → trên máy tính & tự động chuyển sang Bài đọc dọc chữ lớn trên điện thoại</div>
    </div>
    <div class="btns">
      <button type="button" class="btn" data-mode="slides" id="btn-slides">🖥️ Xem dạng Slide 16:9</button>
      <button type="button" class="btn" data-mode="study" id="btn-study">📱 Xem dạng Bài đọc dọc (Điện thoại)</button>
      <a href="index.html" class="btn">← Về Hệ thống 45 Khung</a>
    </div>
  </header>
  <main class="wrap" id="app"></main>
  <script>
    var DECK = {payload_json};
    var mode = window.innerWidth <= 820 ? 'study' : 'slides';
    var cur = 0;
    function esc(s) {{ return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }}
    function render() {{
      document.getElementById('btn-slides').classList.toggle('is-active', mode === 'slides');
      document.getElementById('btn-study').classList.toggle('is-active', mode === 'study');
      var app = document.getElementById('app');
      if (mode === 'slides') {{
        var s = DECK.slides[cur] || DECK.slides[0];
        var lks = (s.links || []).map(function(l) {{ return '<a class="yt-pill" href="' + esc(l.url) + '" target="_blank" rel="noopener">▶ Mở video: ' + esc(l.label) + '</a>'; }}).join(' ');
        var noteBox = s.speakerNotes ? '<div style="margin-top:12px;padding:12px 15px;background:#FDF2D4;border:1px solid #E5D5A7;border-radius:10px;font-size:14px;"><strong>🎙️ Lời dẫn Giảng viên:</strong> ' + esc(s.speakerNotes) + '</div>' : '';
        app.innerHTML = '<div class="deck-player"><aside class="toc">' +
          DECK.slides.map(function(it, i) {{ return '<button type="button" class="toc-btn ' + (i===cur?'is-active':'') + '" data-idx="' + i + '"><span>' + (i+1) + '. ' + esc(it.heading).slice(0,34) + '</span><span>' + esc(it.frameId) + '</span></button>'; }}).join('') +
          '</aside><section class="stage-card"><img class="slide-img" src="' + s.imgDataUri + '" alt="' + esc(s.heading) + '">' +
          '<div class="nav-row"><button type="button" class="btn" id="prev-btn">◀ Trang trước</button>' +
          '<div><strong>Trang ' + (cur+1) + '/' + DECK.slides.length + '</strong> · Khung <code>' + esc(s.frameId) + '</code> ' + lks + '</div>' +
          '<button type="button" class="btn" id="next-btn">Trang tiếp ▶</button></div>' + noteBox + '</section></div>';
      }} else {{
        app.innerHTML = '<div class="study-feed">' + DECK.slides.map(function(s, i) {{
          var lis = (s.bullets || []).map(function(b) {{ return '<li>' + esc(b) + '</li>'; }}).join('');
          var lks = (s.links || []).map(function(l) {{ return '<a class="yt-pill" href="' + esc(l.url) + '" target="_blank" rel="noopener">▶ Xem video minh họa (' + esc(l.label) + ')</a>'; }}).join('');
          return '<article class="study-card"><div class="study-crumb">TRANG ' + (i+1) + ' · KHUNG ' + esc(s.frameId) + ' · ' + esc(s.crumb) + '</div>' +
            '<h2 class="study-h2">' + esc(s.heading) + '</h2>' +
            '<img class="slide-img" src="' + s.imgDataUri + '" alt="' + esc(s.heading) + '">' +
            (lis ? '<ul class="study-ul">' + lis + '</ul>' : '') +
            (lks ? '<div class="links-box">' + lks + '</div>' : '') + '</article>';
        }}).join('') + '</div>';
      }}
    }}
    document.body.addEventListener('click', function(ev) {{
      var mb = ev.target.closest('[data-mode]');
      if (mb) {{ mode = mb.getAttribute('data-mode'); render(); return; }}
      var tb = ev.target.closest('[data-idx]');
      if (tb) {{ cur = Number(tb.getAttribute('data-idx')); render(); return; }}
      if (ev.target.id === 'prev-btn') {{ cur = (cur - 1 + DECK.slides.length) % DECK.slides.length; render(); }}
      if (ev.target.id === 'next-btn') {{ cur = (cur + 1) % DECK.slides.length; render(); }}
    }});
    window.addEventListener('keydown', function(ev) {{
      if (mode !== 'slides') return;
      if (ev.key === 'ArrowRight') {{ cur = (cur + 1) % DECK.slides.length; render(); }}
      if (ev.key === 'ArrowLeft') {{ cur = (cur - 1 + DECK.slides.length) % DECK.slides.length; render(); }}
    }});
    render();
  </script>
</body>
</html>"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="hoc-vien-mau.html")
    ap.add_argument("--export-json", default="")
    ap.add_argument("--sample-deck", action="store_true", help="Xuất bộ 12 trang tiêu biểu đủ 8 danh mục")
    args = ap.parse_args()

    deck = extract_from_figma(sample_only=args.sample_deck)
    if args.export_json:
        Path(args.export_json).write_text(json.dumps(deck, ensure_ascii=False, indent=2), "utf-8")
        print(f"[+] Đã xuất JSON gói bài giảng: {args.export_json} ({len(deck.get('slides', []))} trang)")
    if args.out:
        out_p = Path(args.out)
        out_p.write_text(build_student_html(deck), "utf-8")
        print(f"[+] Đã xuất trang Web Học Viên: {out_p} ({len(deck.get('slides', []))} trang, tổng trong Figma: {deck.get('totalInFigma')})")


if __name__ == "__main__":
    main()
