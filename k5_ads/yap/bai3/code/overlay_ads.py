# -*- coding: utf-8 -*-
"""Phủ chữ cho bản quảng cáo: phụ đề (chữ khoá vàng), chữ móc 3s đầu, chữ nhấn, viên chữ góc trên, màn chốt 4s.
Dựa trên overlay.py của bản dài (PIL + motion_core.silk_in)."""
import json, sys, subprocess, re
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

sys.path.insert(0, str(Path.home() / ".claude/skills/edit-video-pro/scripts"))
from _vendor import motion_core as mc

D = Path(__file__).resolve().parent.parent
V = sys.argv[1]; OUT = Path(sys.argv[2])
PREVIEW = [float(t) for t in sys.argv[3].split(",")] if len(sys.argv) > 3 else None
BASE = D / f"tmp/base_{V}.mov"
W, H = 1080, 1920; FPS = 30000 / 1001; END = 4.0
FD = Path.home() / "Library/Fonts"
def F(name, size): return ImageFont.truetype(str(FD / name), size)
YEL = (255, 213, 74); WHITE = (255, 255, 255); GREEN = (96, 222, 128)

edl = json.load(open(D / f"edl_{V}.json"))
SPEECH = edl["total"]; NSPEECH = edl["frames"]; NEND = int(round(END * FPS)); NTOT = NSPEECH + NEND

# ---------------------------------------------------------------- sprites
def shadowed(img, blur=10, alpha=150, off=(0, 6)):
    a = img.split()[-1]
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0)); sh.putalpha(a.point(lambda v: v * alpha // 255))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    pad = blur * 2 + max(abs(off[0]), abs(off[1]))
    big = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
    big.alpha_composite(sh, (pad + off[0], pad + off[1])); big.alpha_composite(img, (pad, pad))
    return big

def text_img(lines, font, spacing=8, stroke=0, stroke_fill=(0, 0, 0, 200)):
    d0 = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    asc, desc = font.getmetrics(); lh = asc + desc
    widths = [sum(d0.textlength(t, font=font) for t, _ in ln) for ln in lines]
    w = int(max(widths)) + stroke * 2 + 8; h = lh * len(lines) + spacing * (len(lines) - 1) + stroke * 2 + 8
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); y = stroke + 4
    for ln, lw in zip(lines, widths):
        x = (w - lw) / 2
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

KEYWORDS = ["không cần phải edit", "không cần học edit", "không cần edit", "đắp thêm", "cắt trước trong đầu",
            "edit trước trong đầu", "khó nhất", "không thể giả được", "chán chê"]
def kw_runs(text, base=WHITE, hi=YEL):
    low = text.lower(); marks = [0] * len(text)
    for k in KEYWORDS:
        for mm in re.finditer(re.escape(k), low):
            for i in range(mm.start(), mm.end()): marks[i] = 1
    # phụ đề bị ngắt giữa cụm khoá: tô cả mảnh đầu/cuối nếu là phần của cụm khoá
    for k in KEYWORDS:
        for cut in range(2, len(k.split())):
            head, tail = " ".join(k.split()[:cut]), " ".join(k.split()[cut:])
            for part, at_end in ((head, True), (tail, False)):
                if len(part.split()) < 2: continue
                if at_end and low.rstrip(" ,.?!…").endswith(part):
                    s = low.rstrip(" ,.?!…").rfind(part)
                    for i in range(s, s + len(part)): marks[i] = 1
                if not at_end and low.startswith(part):
                    for i in range(len(part)): marks[i] = 1
    runs, cur, cm = [], "", None
    for ch, mk in zip(text, marks):
        if cm is None or mk == cm: cur += ch; cm = mk
        else: runs.append((cur, hi if cm else base)); cur, cm = ch, mk
    if cur: runs.append((cur, hi if cm else base))
    return runs

SUBF = F("FDAeonik-Bold.ttf", 66)
def sub_sprite(text):
    d0 = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    lines = [text]
    if d0.textlength(text, font=SUBF) > 920:
        ws = text.split(); best = None
        for i in range(1, len(ws)):
            a, b = " ".join(ws[:i]), " ".join(ws[i:])
            sc = max(d0.textlength(a, font=SUBF), d0.textlength(b, font=SUBF))
            if best is None or sc < best[0]: best = (sc, [a, b])
        lines = best[1]
    im = text_img([kw_runs(l) for l in lines], SUBF, spacing=4, stroke=5, stroke_fill=(10, 10, 12, 235))
    return shadowed(im, blur=8, alpha=130, off=(0, 4))

HERO = F("FDAeonikExtended-Black.otf", 118); BIG = F("FDAeonikExtended-Black.otf", 84)
def stamp_sprite(text, kind="big"):
    f = HERO if kind == "hero" else BIG; lines = text.split("\n")
    if kind == "hero":
        im = text_img([[(l, YEL)] for l in lines], f, spacing=0, stroke=6, stroke_fill=(12, 12, 12, 255))
        return shadowed(im, blur=16, alpha=170, off=(0, 10))
    im = text_img([[(l, WHITE)] for l in lines], f, spacing=0, stroke=5, stroke_fill=(12, 12, 12, 255))
    bar = Image.new("RGBA", (im.width, im.height + 22), (0, 0, 0, 0))
    ImageDraw.Draw(bar).rounded_rectangle((im.width * 0.18, im.height + 4, im.width * 0.82, im.height + 16), radius=6, fill=YEL)
    bar.alpha_composite(im, (0, 0))
    return shadowed(bar, blur=14, alpha=160, off=(0, 8))

def hook_sprites(l1, l2):
    a = shadowed(text_img([[(l1, YEL)]], F("FDAeonikExtended-Black.otf", 132), stroke=7, stroke_fill=(12, 12, 12, 255)), blur=18, alpha=180, off=(0, 10))
    b = shadowed(pill(text_img([[(l2, WHITE)]], F("FDAeonik-Black.ttf", 66)), bg=(14, 14, 16, 205), padx=34, pady=14, r=26), blur=12, alpha=140)
    return a, b

def check_icon(size=50):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.ellipse((0, 0, size - 1, size - 1), fill=GREEN + (255,))
    d.line([(size * .27, size * .52), (size * .44, size * .69), (size * .75, size * .33)], fill=(12, 40, 20), width=max(4, size // 8), joint="curve")
    return im

def row(icon, img, gap=16):
    w = icon.width + gap + img.width; h = max(icon.height, img.height)
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    im.alpha_composite(icon, (0, (h - icon.height) // 2)); im.alpha_composite(img, (icon.width + gap, (h - img.height) // 2))
    return im

# ---------------------------------------------------------------- nội dung chữ
FIXW = {"gây": "gãy", "che": "chê", "edit?": "edit?", "Đó,": None}
def fixed_words():
    ws = []
    for a, b, t, src, key in edl["words"]:
        core = t.strip(",.?!…"); tail = t[len(t.rstrip(",.?!…")):]
        if core == "gây": t = "gãy" + tail
        if core == "che": t = "chê" + tail
        ws.append([a, b, t, src])
    ws.sort(key=lambda w: w[0])
    # "Khó bởi vì là [bạn sẽ không…]" đã cắt khỏi tiếng -> "Khó bởi vì là…" / "không thể giả được."
    for w in ws:
        if abs(w[3] - 119.52) < 0.05 and w[2] == "là": w[2] = "là…"
    return ws

def subtitle_chunks():
    words = fixed_words()
    # 1) tách mệnh đề theo dấu câu / khoảng lặng
    clauses, cur = [], []
    for w in words:
        if cur and w[0] - cur[-1][1] > 0.45: clauses.append(cur); cur = []
        cur.append(w)
        if re.search(r"[,.?!…]$", w[2]): clauses.append(cur); cur = []
    if cur: clauses.append(cur)
    # 2) mệnh đề dài -> cụm 2–6 chữ, không bẻ giữa cụm khoá, ưu tiên ngắt trước "mình/mà/tức/thì/là"
    def kw_cuts(c):
        low = [w[2].lower().strip(",.?!…") for w in c]; bad = set()
        for k in KEYWORDS + ["một đằng", "một nẻo", "lớp học edit", "hiệu ứng", "cái đoạn", "game này"]:
            kk = k.split()
            for i in range(len(low) - len(kk) + 1):
                if low[i:i + len(kk)] == kk:
                    for j in range(i + 1, i + len(kk)): bad.add(j)
        return bad
    GOOD = {"mình", "mà", "tức", "thì", "là", "vào", "nói"}
    def best_split(c):
        n = len(c); bad = kw_cuts(c)
        from functools import lru_cache
        @lru_cache(None)
        def f(i):
            if i == n: return (0, ())
            best = None
            for j in range(i + 1, min(n, i + 6) + 1):
                ln = len(" ".join(w[2] for w in c[i:j])); sz = j - i
                cost = 0 if ln <= 26 else (ln - 26) * 3
                cost += {1: 9, 2: 2}.get(sz, 0)
                if j < n:
                    cost += 50 if j in bad else 0
                    cost += -1.5 if c[j][2].lower() in GOOD else 0
                    cost += 1
                sub = f(j); tot = cost + sub[0]
                if best is None or tot < best[0]: best = (tot, (j,) + sub[1])
            return best
        cuts = f(0)[1]; out = []; i = 0
        for j in cuts: out.append(c[i:j]); i = j
        return out
    chunks = []
    for c in clauses: chunks += best_split(c)
    # 3) cụm 1 chữ: gộp vào mệnh đề liền sau (hoặc trước) nếu vừa
    m = []
    i = 0
    while i < len(chunks):
        c = chunks[i]
        short = len(c) == 1 or (c[-1][1] - c[0][0] < 0.4)
        if short and i + 1 < len(chunks) and chunks[i + 1][0][0] - c[-1][1] < 0.5 and len(" ".join(w[2] for w in c + chunks[i + 1])) <= 34:
            chunks[i + 1] = c + chunks[i + 1]; i += 1; continue
        if len(c) == 1 and m and c[0][0] - m[-1][-1][1] < 0.5 and len(" ".join(w[2] for w in m[-1] + c)) <= 30:
            m[-1] = m[-1] + c; i += 1; continue
        m.append(c); i += 1
    res = []; prev_end = "."
    for i, c in enumerate(m):
        a, b = c[0][0], c[-1][1]; t = " ".join(w[2] for w in c)
        nxt = m[i + 1][0][0] if i + 1 < len(m) else SPEECH
        disp = t.rstrip(",.")
        if prev_end and prev_end in ".?!" and disp: disp = disp[0].upper() + disp[1:]
        prev_end = t[-1] if t[-1] in ".?!," else ""
        res.append((max(0, a - 0.06), min(nxt - 0.04, b + 0.35, SPEECH - 0.02), disp))
    return res

def t_of(src, key=None):
    """thời gian ra của chữ ở mốc nguồn src"""
    best = None
    for a, b, t, s, k in edl["words"]:
        if abs(s - src) < 0.06: best = a
    return best

HOOK = {"A": ("DẠY EDIT", "Mà bảo không cần edit"), "B": ("DẠY EDIT", "Mà bảo không cần edit"),
        "C": ("KHÓ NHẤT", "Là không cần edit")}[V]
# chữ nhấn giữa ngực (mốc nguồn chữ bắt đầu, độ dài, chữ)
STAMPS_SRC = [(37.76, 1.5, "ĐẮP THÊM", "big"), (51.62, 0.9, "ĐẮP THÊM", "big"),
              (114.72, 1.5, "KHÓ NHẤT", "hero"), (126.42, 1.4, "KHÔNG GIẢ\nĐƯỢC", "big"),
              (90.46, 1.7, "CẮT TRƯỚC\nTRONG ĐẦU", "hero"), (108.16, 1.5, "EDIT CHÁN CHÊ", "big")]

E = []
def add(t0, t1, spr, cx, cy, kind="row", left=None):
    E.append(dict(t0=t0, t1=t1, spr=spr, cx=cx, cy=cy, kind=kind, left=left))

# viên chữ góc trên suốt video (cả màn chốt thì ẩn)
chip = pill(text_img([[("Chủ nhật 20/12 · Long Biên", WHITE)]], F("FDAeonik-Bold.ttf", 34)), bg=(14, 14, 16, 165), padx=22, pady=10)
dot = Image.new("RGBA", (chip.height, chip.height), (0, 0, 0, 0))
add(0.0, SPEECH, chip, None, 214, "chip", left=44)
# chữ móc 3s đầu
h1, h2 = hook_sprites(*HOOK)
add(0.0, 3.0, h1, 540, 1160, "hook")
add(0.18, 3.0, h2, 540, 1300, "row")
HOOK_END = 3.0
# chữ nhấn
for src, dur, txt, kind in STAMPS_SRC:
    t0 = t_of(src)
    if t0 is None: continue
    if t0 < HOOK_END + 0.2: continue
    add(t0 - 0.1, min(t0 + dur, SPEECH), stamp_sprite(txt, kind), 540, 1170, "hero" if kind == "hero" else "stamp")
# phụ đề
SUB_Y = 1478
SUBS = subtitle_chunks()
for a, b, t in SUBS:
    add(a, b, sub_sprite(t), 540, SUB_Y, "sub")

# màn chốt
EC = []
def eadd(t0, spr, cy): EC.append(dict(t0=SPEECH + t0, t1=SPEECH + END + 1, spr=spr, cx=540, cy=cy, kind="row", left=None))
eadd(0.10, shadowed(text_img([[("HỌC 1 NGÀY", YEL)]], F("FDAeonikExtended-Black.otf", 124), stroke=0), blur=16, alpha=150), 640)
eadd(0.35, text_img([[("Quay video cho", WHITE)], [("chính chỗ làm của mình", WHITE)]], F("FDAeonik-Black.ttf", 70), spacing=6), 830)
line = Image.new("RGBA", (220, 6), YEL + (255,)); eadd(0.5, line, 975)
eadd(0.6, text_img([[("Chủ nhật 20/12 · Long Biên · 9h–17h", WHITE)]], F("FDAeonik-Bold.ttf", 52)), 1070)
eadd(0.8, text_img([[("5.000.000đ", YEL), ("  ·  người thứ 2: ", WHITE), ("4.500.000đ", WHITE)]], F("FDAeonik-Bold.ttf", 52)), 1165)
g = text_img([[("Học hết buổi sáng, không đáng tiền:", GREEN)], [("hoàn đủ", GREEN)]], F("FDAeonik-Bold.ttf", 48), spacing=4)
eadd(1.1, pill(row(check_icon(54), g), bg=(10, 40, 20, 200), padx=30, pady=18, r=28), 1330)

# ---------------------------------------------------------------- chuyển động
ENTER = {"hero": 0.30, "stamp": 0.26, "sub": 0.10, "chip": 0.30, "row": 0.26, "hook": 0.34}
EXIT = 0.14
_cache = {}
def arr(img):
    k = id(img)
    if k not in _cache: _cache[k] = np.asarray(img.convert("RGBA")).astype(np.float32)
    return _cache[k]

def pose(e, t):
    if t < e["t0"] or t >= e["t1"]: return None
    u = (t - e["t0"]) / ENTER[e["kind"]]
    p = mc.silk_in(min(1.0, u)) if u < 1 else 1.0
    a = min(1.0, u * 2.2); k = e["kind"]
    sc = {"hero": 1.16 - 0.16 * p, "hook": 1.22 - 0.22 * p, "stamp": 1.08 - 0.08 * p}.get(k, 1.0)
    dy = {"row": 26 * (1 - p), "sub": 10 * (1 - p), "chip": -14 * (1 - p)}.get(k, 0.0)
    ex = (e["t1"] - t) / EXIT
    if ex < 1 and k != "sub": a *= max(0.0, ex); sc *= 0.97 + 0.03 * ex
    return sc, a, dy

def blend(frame, spr, cx, cy, sc, al, left=None):
    if sc != 1.0:
        im = spr.resize((max(1, int(spr.width * sc)), max(1, int(spr.height * sc))), Image.BICUBIC)
        a = np.asarray(im).astype(np.float32)
    else: a = arr(spr)
    h, w = a.shape[:2]
    x0 = int(left if left is not None else cx - w / 2); y0 = int(cy - h / 2)
    xs, ys = max(0, x0), max(0, y0); xe, ye = min(W, x0 + w), min(H, y0 + h)
    if xe <= xs or ye <= ys: return
    sub = a[ys - y0:ye - y0, xs - x0:xe - x0]; al_ = sub[..., 3:4] * (al / 255.0)
    reg = frame[ys:ye, xs:xe].astype(np.float32)
    frame[ys:ye, xs:xe] = (reg * (1 - al_) + sub[..., :3] * al_).astype(np.uint8)

def render_frame(frame, t, elems):
    for e in elems:
        ps = pose(e, t)
        if ps is None: continue
        sc, al, dy = ps
        blend(frame, e["spr"], e["cx"], e["cy"] + dy, sc, al, e.get("left"))

_bg = {}
def end_bg(last, t):
    """khung cuối mờ dần + tối dần trong 0.45s"""
    if "full" not in _bg:
        im = Image.fromarray(last).filter(ImageFilter.GaussianBlur(28))
        _bg["full"] = (np.asarray(im).astype(np.float32) * 0.38)
        _bg["last"] = last.astype(np.float32)
    u = min(1.0, (t - SPEECH) / 0.45); p = mc.silk_in(u) if u < 1 else 1.0
    return (_bg["last"] * (1 - p) + _bg["full"] * p).astype(np.uint8)

def read_frame_at(t):
    fr = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", str(BASE), "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    return np.frombuffer(fr, np.uint8).reshape(H, W, 3).copy()

if PREVIEW:
    last = read_frame_at(SPEECH - 0.06)
    for t in PREVIEW:
        if t < SPEECH:
            frame = read_frame_at(t); render_frame(frame, t, E)
        else:
            frame = end_bg(last, t).copy(); render_frame(frame, t, EC)
        Image.fromarray(frame).save(OUT / f"pv_{V}_{t:06.2f}.jpg", quality=88)
    sys.exit(0)

dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(BASE), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30000/1001", "-i", "-",
                        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
                        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", str(OUT)], stdin=subprocess.PIPE)
i = 0; fsz = W * H * 3; last = None
while i < NSPEECH:
    buf = dec.stdout.read(fsz)
    if len(buf) < fsz: break
    frame = np.frombuffer(buf, np.uint8).reshape(H, W, 3).copy(); last = frame.copy()
    render_frame(frame, i / FPS, E); enc.stdin.write(frame.tobytes()); i += 1
dec.stdout.close(); dec.wait()
while i < NTOT:
    t = i / FPS; frame = end_bg(last, max(t, SPEECH)).copy(); render_frame(frame, max(t, SPEECH), EC)
    enc.stdin.write(frame.tobytes()); i += 1
enc.stdin.close(); enc.wait()
print("DONE", V, i, "frames", round(i / FPS, 2), "s; subs", len(SUBS))
