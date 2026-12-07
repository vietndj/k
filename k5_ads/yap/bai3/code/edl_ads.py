# -*- coding: utf-8 -*-
"""EDL cho 3 bản quảng cáo YAP03 (A/B/C). Mốc theo giây file gốc.
Cắt lặng bên trong theo năng lượng giọng ĐÃ LỌC (enh14.wav, lệch 14.0s), lượng tử hoá theo khung 29.97."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf

D = Path(__file__).resolve().parent.parent
FPS = 30000 / 1001
OFF = 14.0
W = json.load(open(D / "words.json"))

x, sr = sf.read(D / "tmp/enh14.wav", dtype="float32"); m = x.mean(1) if x.ndim > 1 else x
HOP = 0.01; h = int(sr * HOP); n = len(m) // h
E = 20 * np.log10(np.sqrt((m[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
E = np.convolve(E, np.ones(3) / 3, "same")
THR = float(np.percentile(E, 55)) - 14   # mức lặng tương đối
def e_at(t): return E[min(n - 1, max(0, int((t - OFF) / HOP)))]

def quiet_spans(a, b, min_len=0.42):
    """khoảng lặng (giọng lọc) bên trong [a,b] dài >= min_len"""
    i0, i1 = int((a - OFF) / HOP), int((b - OFF) / HOP)
    q = E[i0:i1] < THR; out = []; s = None
    for k, v in enumerate(q):
        if v and s is None: s = k
        if (not v or k == len(q) - 1) and s is not None:
            if (k - s) * HOP >= min_len: out.append((a + s * HOP, a + k * HOP))
            s = None
    return out

def snap(t, lo, hi):
    i0, i1 = int((t + lo - OFF) / HOP), int((t + hi - OFF) / HOP)
    if i1 <= i0: return t
    return OFF + (i0 + int(np.argmin(E[i0:i1 + 1]))) * HOP

KEEP = 0.13
def pieces(a, b):
    """1 khúc nguồn -> các mảnh, bỏ lặng > 0.42s bên trong (giữ 0.13s mỗi bên)"""
    cuts = [(s + KEEP, e - KEEP) for s, e in quiet_spans(a + 0.25, b - 0.25)]
    pts = [a]
    for c0, c1 in cuts:
        if c1 - c0 > 0.12: pts += [c0, c1]
    pts.append(b)
    res = []
    for i in range(0, len(pts), 2):
        s0, s1 = pts[i], pts[i + 1]
        s0 = snap(s0, -0.05, 0.03) if i else s0
        s1 = snap(s1, -0.03, 0.05) if i + 2 < len(pts) else s1
        if s1 - s0 > 0.2: res.append([s0, s1])
    return res

# khúc nguồn -> mảnh (đã bỏ lặng/ấm ừ bên trong theo bản đồ năng lượng + pyin của giọng đã lọc)
R = {
    "p15":  [(14.86, 17.36), (17.96, 20.33)],                                   # Thực ra … video, | mình không cần học edit luôn ý.
    "p21":  [(21.0, 22.04), (23.74, 27.22), (27.98, 30.24), (31.02, 31.64)],     # bỏ lặng, bỏ "à…" (27.2–28.0), "ơ…" (30.2–31.0)
    "p35":  [(35.86, 39.62), (40.02, 42.06), (42.52, 46.48), (46.84, 48.87)],    # Edit nó là gì? … nói không gãy gọn đi.
    "p49":  [(49.96, 52.23)],                                                   # đấy là edit. Edit thực ra là đắp thêm vào. (bỏ "Đó,")
    "p112": [(112.86, 115.13), (116.9, 117.93), (118.68, 120.22), (123.64, 124.75), (125.2, 127.3)],
            # Không cần edit… khó nhất | Khó bởi vì sao? | Khó bởi vì là… | không thể giả được | Đấy, vấn đề là không thể giả được
            # bỏ 120.2–123.7 (cụm "bạn sẽ" nghe không chắc + ~2s ồn xe)
    "p74":  [(73.9, 76.24), (76.54, 78.42)],
    "p89":  [(89.72, 92.29)],
    "p108": [(107.68, 111.85)],
}
ORDER = {
    "A": ["p15", "p21", "p35", "p49", "p112", "p74", "p89", "p108"],
    "B": ["p21", "p35", "p49", "p112", "p74", "p89", "p108"],
    "C": ["p112", "p15", "p21", "p35", "p49", "p74", "p89", "p108"],
}

# sửa mốc chữ lệch của bản bóc (đối chiếu năng lượng giọng + Whisper small trên giọng đã lọc)
CORR = {17.76: (18.0, 18.22), 27.0: (28.0, 28.56), 29.9: (31.04, 31.24), 42.24: (42.6, 42.95),
        39.32: (40.08, 40.22), 121.56: (123.76, 124.08)}
DROP = {119.74, 121.32}       # "bạn sẽ" (đã cắt khỏi tiếng)
WC = []
for a, b, t in W:
    if round(a, 2) in DROP: continue
    if round(a, 2) in CORR: a, b = CORR[round(a, 2)]
    WC.append([a, b, t])
WC.sort(key=lambda w: w[0])

def build(ver):
    segs = []
    for key in ORDER[ver]:
        for a, b in R[key]:
            segs.append([a, b, key])
    out = []; fr = 0
    for k, (s0, s1, key) in enumerate(segs):
        nf = max(1, int(round((s1 - s0) * FPS)))
        s1q = s0 + nf / FPS
        # zoom luân phiên ở mọi chỗ nối (khung thường <-> 112%)
        out.append({"src0": round(s0, 4), "src1": round(s1q, 4), "f0": fr, "nf": nf,
                    "t0": round(fr / FPS, 4), "t1": round((fr + nf) / FPS, 4), "zoom": [1.0, 1.12][k % 2], "key": key})
        fr += nf
    total = fr / FPS
    wo = []
    for a, b, txt in WC:
        for o in out:
            if a >= o["src0"] - 0.06 and a < o["src1"] - 0.03:
                off = o["t0"] - o["src0"]
                wo.append([round(a + off, 3), round(min(b, o["src1"]) + off, 3), txt, a, o["key"]]); break
    return {"ver": ver, "segs": out, "words": wo, "total": round(total, 4), "frames": fr}

if __name__ == "__main__":
    for v in sys.argv[1:] or "ABC":
        d = build(v); json.dump(d, open(D / f"edl_{v}.json", "w"), ensure_ascii=False, indent=0)
        print(v, "segs", len(d["segs"]), "speech", round(d["total"], 2))
        for o in d["segs"]:
            ws = " ".join(w[2] for w in d["words"] if o["t0"] <= w[0] < o["t1"])
            print(f"  {o['src0']:7.2f}-{o['src1']:7.2f} -> {o['t0']:6.2f} z{o['zoom']}  {ws}")
