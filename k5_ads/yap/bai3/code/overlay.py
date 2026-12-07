# -*- coding: utf-8 -*-
"""Phủ chữ nhấn (stamp, nhãn dán, bảng, danh sách, câu hỏi kết) + phụ đề lên base.mov.
Dùng motion_core.silk_in của kỹ năng edit-video-pro cho mọi chuyển động vào."""
import json, sys, subprocess, re, math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

sys.path.insert(0, str(Path.home() / ".claude/skills/edit-video-pro/scripts"))
from _vendor import motion_core as mc
sys.path.insert(0, str(Path(__file__).parent))
import cues as C
import remap

S = Path(sys.argv[1]); BASE = S / "base.mov"; OUT = Path(sys.argv[2])
PREVIEW = [float(x) for x in sys.argv[3].split(",")] if len(sys.argv) > 3 else None
W, H = 1080, 1920
FPS = 60000 / 1001
FD = Path.home() / "Library/Fonts"
def F(name, size): return ImageFont.truetype(str(FD / name), size)
YEL = (255, 213, 74); WHITE = (255, 255, 255); RED = (255, 84, 84); GREEN = (90, 214, 120)

remap.install(C, S)
edl = json.load(open(S / "edl.json"))
TOTAL = edl["total"]
SUBS = C.subtitle_chunks(edl["words"])

# ---------------------------------------------------------------- sprites
def shadowed(img, blur=10, alpha=150, off=(0, 6)):
    a = img.split()[-1]
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
    sh.putalpha(a.point(lambda v: v * alpha // 255))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    pad = blur * 2 + max(abs(off[0]), abs(off[1]))
    big = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
    big.alpha_composite(sh, (pad + off[0], pad + off[1]))
    big.alpha_composite(img, (pad, pad))
    return big

def text_img(lines, font, fills, spacing=8, stroke=0, stroke_fill=(0, 0, 0, 200), align="center"):
    """lines: list[list[(text, fill)]]"""
    d0 = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    asc, desc = font.getmetrics(); lh = asc + desc
    widths = [sum(d0.textlength(t, font=font) for t, _ in ln) for ln in lines]
    w = int(max(widths)) + stroke * 2 + 8; h = lh * len(lines) + spacing * (len(lines) - 1) + stroke * 2 + 8
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    y = stroke + 4
    for ln, lw in zip(lines, widths):
        x = (w - lw) / 2 if align == "center" else stroke + 4
        for t, fill in ln:
            d.text((x, y), t, font=font, fill=fill, stroke_width=stroke, stroke_fill=stroke_fill)
            x += d0.textlength(t, font=font)
        y += lh + spacing
    return im

def pill(content, bg=(14, 14, 16, 170), padx=26, pady=14, r=None):
    w, h = content.width + padx * 2, content.height + pady * 2
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), radius=r or h // 2, fill=bg)
    im.alpha_composite(content, (padx, pady)); return im

def kw_runs(text, base=WHITE, hi=YEL):
    low = text.lower(); marks = [0] * len(text)
    for k in C.KEYWORDS:
        for m in re.finditer(re.escape(k), low):
            for i in range(m.start(), m.end()): marks[i] = 1
    runs, cur, cm = [], "", None
    for ch, mk in zip(text, marks):
        if cm is None or mk == cm: cur += ch; cm = mk
        else: runs.append((cur, hi if cm else base)); cur, cm = ch, mk
    if cur: runs.append((cur, hi if cm else base))
    return runs

SUBF = F("FDAeonik-Bold.ttf", 60)
def sub_sprite(text):
    d0 = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    if d0.textlength(text, font=SUBF) > 940:
        ws = text.split(); best = None
        for i in range(1, len(ws)):
            a, b = " ".join(ws[:i]), " ".join(ws[i:])
            sc = max(d0.textlength(a, font=SUBF), d0.textlength(b, font=SUBF))
            if best is None or sc < best[0]: best = (sc, [a, b])
        lines = best[1]
    else:
        lines = [text]
    im = text_img([kw_runs(l) for l in lines], SUBF, None, spacing=4, stroke=4, stroke_fill=(10, 10, 12, 230))
    return shadowed(im, blur=8, alpha=120, off=(0, 4))

STAMP_FONTS = {"hero": F("FDAeonikExtended-Black.otf", 112), "big": F("FDAeonikExtended-Black.otf", 84),
               "mid": F("FDAeonikExtended-Bold.otf", 58)}
def stamp_sprite(text, kind):
    f = STAMP_FONTS[kind]; lines = text.split("\n")
    if kind == "hero":
        im = text_img([[(l, YEL)] for l in lines], f, None, spacing=0, stroke=6, stroke_fill=(12, 12, 12, 255))
        return shadowed(im, blur=16, alpha=170, off=(0, 10))
    if kind == "big":
        im = text_img([[(l, WHITE)] for l in lines], f, None, spacing=0, stroke=5, stroke_fill=(12, 12, 12, 255))
        # vạch vàng dưới chân chữ
        bar = Image.new("RGBA", (im.width, im.height + 22), (0, 0, 0, 0))
        ImageDraw.Draw(bar).rounded_rectangle((im.width * 0.18, im.height + 4, im.width * 0.82, im.height + 16), radius=6, fill=YEL)
        bar.alpha_composite(im, (0, 0))
        return shadowed(bar, blur=14, alpha=160, off=(0, 8))
    return shadowed(pill(text_img([[(l, WHITE)] for l in lines], f, None), bg=(14, 14, 16, 200)), blur=10, alpha=120)

def sticker_sprite(text, color, rot):
    im = pill(text_img([[(text, (16, 16, 16))]], F("FDAeonik-Black.ttf", 50), None), bg=color + (255,), padx=28, pady=12, r=18)
    im = shadowed(im, blur=10, alpha=140, off=(0, 6))
    return im.rotate(rot, resample=Image.BICUBIC, expand=True)

def chapter_sprite(text, prog):
    t = text_img([[(text, WHITE)]], F("FDAeonik-Medium.ttf", 32), None)
    if prog:
        p = pill(text_img([[(prog, (16, 16, 16))]], F("FDAeonik-Bold.ttf", 30), None), bg=YEL + (255,), padx=14, pady=4)
        comb = Image.new("RGBA", (p.width + 14 + t.width, max(p.height, t.height)), (0, 0, 0, 0))
        comb.alpha_composite(p, (0, (comb.height - p.height) // 2)); comb.alpha_composite(t, (p.width + 14, (comb.height - t.height) // 2))
        t = comb
    return pill(t, bg=(14, 14, 16, 150), padx=18, pady=10)

def check_icon(size=58):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.ellipse((0, 0, size - 1, size - 1), fill=GREEN + (255,))
    d.line([(size * .27, size * .52), (size * .44, size * .69), (size * .75, size * .33)], fill=WHITE, width=max(4, size // 9), joint="curve")
    return im

def row_sprite(icon, text, font, fill=WHITE):
    t = text_img([[(text, fill)]], font, None, stroke=4, stroke_fill=(12, 12, 12, 230))
    w = (icon.width + 18 if icon else 0) + t.width
    im = Image.new("RGBA", (w, max(t.height, icon.height if icon else 0)), (0, 0, 0, 0))
    x = 0
    if icon: im.alpha_composite(icon, (0, (im.height - icon.height) // 2)); x = icon.width + 18
    im.alpha_composite(t, (x, (im.height - t.height) // 2))
    return shadowed(im, blur=10, alpha=130)

# ---------------------------------------------------------------- element list
# mỗi phần tử: dict(t0,t1,spr,cx,cy,kind) ; kind: 'stamp' 'hero' 'sticker' 'sub' 'chip' 'row' 'strike'
E = []
def add(t0, t1, spr, cx, cy, kind="row", **kw):
    E.append(dict(t0=t0, t1=t1, spr=spr, cx=cx, cy=cy, kind=kind, **kw))

for a, b, txt, prog in C.CHAPTERS:
    add(a, b, chapter_sprite(txt, prog), None, 118, "chip", left=48)
STAMP_Y = 1185
def zoom_at(t):
    for o in edl["segs"]:
        if o["t0"] <= t < o["t1"]: return o["zoom"]
    return 1.0
for a, b, txt, kind, _ in C.STAMPS:
    y = STAMP_Y + (120 if zoom_at(a + 0.1) >= 1.2 else 0)
    add(a - 0.12, b, stamp_sprite(txt, kind), 540, y, "hero" if kind == "hero" else "stamp")
for t, txt, (x, y), rot, col in C.STICKERS:
    end = C.STICKER_OFF if t < C.STICKER_OFF else t + 2.2
    add(t - 0.1, end, sticker_sprite(txt, col, rot), x, y, "sticker")
# bảng NÓI / LÀM
lab = F("FDAeonikExtended-Black.otf", 46); body = F("FDAeonik-Bold.ttf", 64)
for i, (t, k, v) in enumerate(C.SAYDO):
    chip = pill(text_img([[(k, (16, 16, 16))]], lab, None), bg=(YEL if i == 0 else (255, 128, 110)) + (255,), padx=18, pady=6, r=14)
    add(t - 0.12, C.SAYDO_END, row_sprite(chip, v, body), None, 1110 + i * 120, "row", left=150)
add(10.35, C.SAYDO_END, stamp_sprite("?!", "hero"), 900, 1170, "sticker")
# danh sách tích
cfont = F("FDAeonik-Black.ttf", 66)
for i, (t, txt) in enumerate(C.CHECKS):
    add(t - 0.12, C.CHECKS_END, row_sprite(check_icon(62), txt, cfont), None, 1060 + i * 110, "row", left=190)
# đẹp trai / má lúm / xinh gái
h_t, h_txt = C.LOOKS_HEAD
add(h_t, C.LOOKS_END, shadowed(text_img([[(h_txt, WHITE)]], F("FDTiemposText-SemiboldItalic.otf", 52), None, stroke=3)), None, 975, "row", left=170)
lf = F("FDAeonik-Black.ttf", 60)
for i, (t, txt) in enumerate(C.LOOKS):
    add(t - 0.12, C.LOOKS_END, row_sprite(None, txt, lf), None, 1065 + i * 100, "row", left=170 + i * 40,
        strike_at=C.LOOKS_STRIKE + i * 0.09)
add(C.LOOKS_BUDAP - 0.1, C.LOOKS_STRIKE + 0.6, row_sprite(None, "→ bù đắp được", F("FDAeonik-Bold.ttf", 52), YEL), None, 1370, "row", left=210)
# bậc thang tích lũy
s_t, s_txt = C.STAIRS_HEAD
add(s_t, C.STAIRS_END, stamp_sprite(s_txt, "mid"), None, 975, "row", left=130)
sf = F("FDAeonik-Black.ttf", 58)
for i, (t, txt) in enumerate(C.STAIRS):
    bar = Image.new("RGBA", (16, 54), (0, 0, 0, 0)); ImageDraw.Draw(bar).rounded_rectangle((0, 0, 15, 53), radius=6, fill=YEL + (255,))
    add(t - 0.12, C.STAIRS_END, row_sprite(bar, txt, sf), None, 1080 + i * 92, "row", left=150 + i * 70)
# phụ đề (ẩn khi đang chạy câu hỏi kết)
SUB_Y = 1530
for a, b, txt in C.SUBS if hasattr(C, "SUBS") else SUBS:
    if a >= C.ENDQ[0] - 0.2: continue
    b = min(b, C.ENDQ[0]) if b > C.ENDQ[0] else b
    if a < C.RAW_OFF[0] < b: b = C.RAW_OFF[0]
    add(max(0, a), b, sub_sprite(txt), 540, SUB_Y, "sub")
# câu hỏi kết
q0, l1, l2, l3 = C.ENDQ
grad = np.zeros((H, W, 4), np.uint8)
ys = np.arange(H)[:, None]
grad[..., 3] = (np.clip((ys - 820) / 600, 0, 1) * 205).astype(np.uint8)
GRAD = Image.fromarray(grad)
add(q0 - 0.1, TOTAL + 5, GRAD, 540, 960, "grad")
add(q0, TOTAL + 5, shadowed(text_img([[(l1, WHITE)]], F("FDTiemposText-SemiboldItalic.otf", 64), None)), 540, 1110, "row")
main = text_img([[("vì sao mình vẫn", WHITE)], [("mở ", WHITE), ("lớp edit", YEL), ("?", WHITE)]], F("FDAeonikExtended-Black.otf", 88), None, spacing=6)
add(q0 + 0.45, TOTAL + 5, shadowed(main, blur=14, alpha=160), 540, 1300, "hero")
add(q0 + 1.6, TOTAL + 5, text_img([[(l3, (220, 220, 220))]], F("FDAeonik-Medium.ttf", 40), None), 540, 1500, "row")

# ---------------------------------------------------------------- animation
ENTER = {"hero": 0.30, "stamp": 0.26, "sticker": 0.24, "sub": 0.10, "chip": 0.30, "row": 0.24, "grad": 0.5}
EXIT = 0.14
_cache = {}
def arr(img):
    k = id(img)
    if k not in _cache:
        a = np.asarray(img.convert("RGBA")).astype(np.float32)
        _cache[k] = a
    return _cache[k]

def pose(e, t):
    """→ (scale, alpha, dy) hoặc None"""
    if t < e["t0"] or t >= e["t1"]: return None
    u = (t - e["t0"]) / ENTER[e["kind"]]
    p = mc.silk_in(min(1.0, u)) if u < 1 else 1.0
    a = min(1.0, u * 2.2)
    k = e["kind"]
    sc = {"hero": 1.16 - 0.16 * p, "stamp": 1.08 - 0.08 * p, "sticker": 0.72 + 0.28 * p}.get(k, 1.0)
    dy = {"row": 22 * (1 - p), "sub": 10 * (1 - p), "chip": -16 * (1 - p)}.get(k, 0.0)
    ex = (e["t1"] - t) / EXIT
    if ex < 1 and e["t1"] < TOTAL and k != "sub":
        a *= max(0.0, ex); sc *= 0.97 + 0.03 * ex
    return sc, a, dy

def blend(frame, spr, cx, cy, sc, al, left=None):
    if sc != 1.0:
        im = spr.resize((max(1, int(spr.width * sc)), max(1, int(spr.height * sc))), Image.BICUBIC)
        a = np.asarray(im).astype(np.float32)
    else:
        a = arr(spr)
    h, w = a.shape[:2]
    x0 = int(left if left is not None else cx - w / 2); y0 = int(cy - h / 2)
    xs, ys_ = max(0, x0), max(0, y0); xe, ye = min(W, x0 + w), min(H, y0 + h)
    if xe <= xs or ye <= ys_: return
    sub = a[ys_ - y0:ye - y0, xs - x0:xe - x0]
    al_ = sub[..., 3:4] * (al / 255.0)
    reg = frame[ys_:ye, xs:xe].astype(np.float32)
    frame[ys_:ye, xs:xe] = (reg * (1 - al_) + sub[..., :3] * al_).astype(np.uint8)

def strike(frame, e, t):
    sa = e.get("strike_at")
    if sa is None or t < sa: return
    u = min(1.0, (t - sa) / 0.16); p = mc.silk_in(u)
    spr = e["spr"]; w = spr.width
    x0 = e["left"] + 20; x1 = x0 + (w - 40) * p; y = int(e["cy"] + 4)
    frame[y - 5:y + 5, int(x0):int(x1)] = RED
    # làm mờ chữ bị gạch
    reg = frame[int(e["cy"] - spr.height / 2):int(e["cy"] + spr.height / 2), e["left"]:e["left"] + w]

def render_frame(frame, t):
    for e in E:
        ps = pose(e, t)
        if ps is None: continue
        sc, al, dy = ps
        if e.get("strike_at") is not None and t >= e["strike_at"]: al *= 0.72
        blend(frame, e["spr"], e["cx"], e["cy"] + dy, sc, al, e.get("left"))
        if e.get("strike_at") is not None: strike(frame, e, t)

if PREVIEW:
    for t in PREVIEW:
        fr = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", str(BASE), "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        frame = np.frombuffer(fr, np.uint8).reshape(H, W, 3).copy()
        render_frame(frame, t)
        Image.fromarray(frame).save(OUT / f"pv_{t:07.2f}.jpg", quality=88)
    sys.exit(0)

N = int(round(TOTAL * FPS))
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(BASE), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "60000/1001", "-i", "-",
                        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
                        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", str(OUT)], stdin=subprocess.PIPE)
i = 0; fsz = W * H * 3
while True:
    buf = dec.stdout.read(fsz)
    if len(buf) < fsz: break
    frame = np.frombuffer(buf, np.uint8).reshape(H, W, 3).copy()
    render_frame(frame, i / FPS)
    enc.stdin.write(frame.tobytes()); i += 1
    if i % 600 == 0: print(f"{i}/{N}", flush=True)
enc.stdin.close(); enc.wait(); dec.wait()
print("DONE", i)
