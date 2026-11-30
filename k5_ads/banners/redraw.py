#!/usr/bin/env python3
"""Sửa chữ trực tiếp trên HTML đã dựng rồi chụp lại, ghép lên nền màu. Bản cũ ở out/v1/."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
H = Path(__file__).resolve().parent
CSS = """<style id="k5fix">
.d3-pill-bar{background:rgba(0,0,0,.72)!important;border-color:rgba(255,255,255,.25)!important;padding:12px 16px!important}
.d3-pill-bar{flex-wrap:wrap!important;white-space:normal!important;height:auto!important}
.d3-pill-bar,.d3-pill-bar *{font-size:19.5px!important;white-space:normal!important;color:#fff!important;opacity:1!important}
.d3-badge{color:#4ADE80!important;font-weight:700!important;margin-right:6px}
.d2-note,.d2-note *{font-size:21px!important;color:#fff!important;opacity:1!important}
.d1-g-l1{font-size:19px!important;color:#eee!important;opacity:1!important}
.d1-g-l2,.d1-g-l2 *{font-size:21px!important;color:#fff!important;opacity:1!important}
.g-check{color:#4ADE80!important}
.big-metric{font-family:'SubBold',sans-serif!important;font-size:40px!important;letter-spacing:-0.01em!important}
</style></head>"""
EDITS = {
 "kb_24": [("font-size: 76.5px", "font-size: 70px"),
           ("Thợ giỏi giữ im</span>", "Làm nghề lâu năm</span>"),
           ("nơi ẩu nói khéo</span>", "mà kênh im ắng,</span>"),
           ("họ vào <span class=\"hl\">nhầm nơi.</span>", "khách về <span class=\"hl\">đàn em.</span>"),
           (">80%<", ">10 năm<"), (">khách mua nhầm chỗ kém<", ">tay nghề mà kênh chưa có bài<"),
           (">01<", ">1 ngày<"), (">tiếng nói chuẩn định vị<", ">học tự quay, về đăng trước Tết<")],
 "kb_05": [("Ở quầy nói mượt</span>", "Nói với khách</span>"),
           ("vừa bật máy quay</span>", "thì trôi chảy</span>"),
           ("lại run <span class=\"hl\">cả tay.</span>", "bật máy lên <span class=\"hl\">là đơ.</span>"),
           ("Nhìn giấy đọc chữ quay mười lần", "Cầm giấy đọc, quay mười lần vẫn hỏng"),
           ("Ngồi tại bàn nói như tiếp khách", "Nói từng câu ngắn như với khách quen")],
 "kb_95": [("font-size: 75px", "font-size: 68px"),
           ("Chủ tự lên hình</span>", "Thức khuya ở bàn</span>"),
           ("tư vấn tại bàn</span>", "trả lời từng tin</span>"),
           ("phụ đề <span class=\"hl\">máy cắt.</span>", "bởi chưa <span class=\"hl\">có bài.</span>"),
           ("Chủ tự ngồi dựng video kiệt sức", "Thức khuya gõ phím tư vấn lặp lại"),
           ("Chủ quay mười lăm phút máy dựng tiếp", "Ghim bài giải đáp, khách xem tự hiểu")],
 "kb_19": [("Lúc ở tại quầy</span>", "Quay xong đi ngủ</span>"),
           ("khách còn đắn đo</span>", "cắt ghép, phụ đề</span>"),
           ("đêm mở <span class=\"hl\">kênh xem.</span>", "để <span class=\"hl\">AI làm hết.</span>"),
           ("Tư vấn tại quầy khách quên một nửa", "Tối nào cũng tự cắt ghép, gõ phụ đề"),
           ("Có bài trên kênh khách xem chốt đơn", "Bấm gửi, sáng ra có bản dựng để đăng")],
}
GLOBAL = [("Thứ 2–3 · 21–22/12 · Long Biên", "Chủ nhật · 20/12 · Long Biên"),
  ("HỌC PHÍ 2 NGÀY", "HỌC PHÍ 1 NGÀY"),
  ("<span class=\"d3-badge\">✓ Cam kết:</span><span class=\"d3-pill-txt\">Chưa có 3 video đăng được · <strong class=\"d3-hi\">học lại miễn phí</strong></span>",
   "<span class=\"d3-badge\">✓ Cam kết:</span><span class=\"d3-pill-txt\">Học hết buổi sáng, không đáng tiền: <strong class=\"d3-hi\">hoàn đủ</strong></span>"),
  ("Chưa có 3 video: học lại miễn phí", "Sáng chưa đáng tiền: hoàn đủ"),
  ("Chưa có 3 video đăng được:", "Buổi sáng không đáng tiền:"),
  ("Tháng sau học lại miễn phí", "Hoàn đủ 5 triệu"),
  ("21–22/12", "CN 20/12")]
kbs = sys.argv[1].split(",") if len(sys.argv) > 1 else ["kb_12","kb_24","kb_05","kb_95","kb_88","kb_19"]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1080,"height":1350}, device_scale_factor=1)
    for kb in kbs:
        t = (H/"out/v1"/f"{kb}_v3_price.html").read_text(encoding="utf-8")
        for o, n in EDITS.get(kb, []):
            assert o in t, (kb, o); t = t.replace(o, n)
        for o, n in GLOBAL: t = t.replace(o, n)
        assert "21–22" not in t and "2 NGÀY" not in t and "3 video" not in t, kb
        t = t.replace("</head>", CSS, 1)
        f = H/"out"/f"{kb}_v3_price.html"; f.write_text(t, encoding="utf-8")
        pg.goto(f.as_uri()); pg.wait_for_timeout(600)
        ov = H/"out"/f"{kb}_ov.png"; pg.screenshot(path=str(ov), omit_background=True)
        bg = Image.open(H/"bg"/f"{kb}_color_bg.jpg").convert("RGBA")
        Image.alpha_composite(bg, Image.open(ov).convert("RGBA")).convert("RGB").save(H/"out"/f"{kb}_v3_price.jpg", "JPEG", quality=93)
        ov.unlink(); print("ok", kb)
    b.close()
