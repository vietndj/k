# -*- coding: utf-8 -*-
"""Ghép giọng theo EDL (nối êm 20ms, giữ đúng độ dài) → sfx_stack_v4 (lọc giọng DFN3, SFX V4,
nhạc né giọng, −14 LUFS). Tắt nhạc trong khoảnh khắc "không edit là như này"."""
import json, sys, os
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, str(Path.home() / ".claude/skills/edit-video-pro/scripts"))
sys.path.insert(0, str(Path(__file__).parent))
import sfx_stack_v4 as V
import cues as C
import remap

S = Path(sys.argv[1]); MUSIC = sys.argv[2]; OUT = Path(sys.argv[3])
SR = 48000
remap.install(C, S)
edl = json.load(open(S / "edl.json")); segs = edl["segs"]
x, sr = sf.read(S / "a48.wav", dtype="float32"); assert sr == SR
TOTAL = edl["total"] + C.TAIL_HOLD
voice = np.zeros((int(round(TOTAL * SR)) + SR, 2), np.float32)
XF = int(0.02 * SR)
for i, o in enumerate(segs):
    a, b = int(round(o["src0"] * SR)), int(round(o["src1"] * SR)); t = int(round(o["t0"] * SR))
    seg = x[a:b].copy()
    contig_prev = i > 0 and abs(segs[i - 1]["src1"] - o["src0"]) < 0.02
    contig_next = i + 1 < len(segs) and abs(segs[i + 1]["src0"] - o["src1"]) < 0.02
    if not contig_prev:
        seg[:XF] *= np.linspace(0, 1, XF)[:, None]
    if not contig_next:
        tail = x[b:b + XF].copy() * np.linspace(1, 0, XF)[:, None]   # đuôi tràn sang đoạn sau (nối chồng)
        voice[t + len(seg):t + len(seg) + len(tail)] += tail
    voice[t:t + len(seg)] += seg
voice = voice[:int(round(TOTAL * SR))]
vw = S / "voice_cut.wav"; sf.write(vw, voice, SR)

events = C.sfx_events()
music = {"path": MUSIC, "end_s": edl["total"] + 0.6, "fade_out": 1.6, "lifts": []}
v_enh = S / "voice_enh.wav"
if not v_enh.exists():
    V.enhance_voice_file(str(vw), str(v_enh))
v = V.decode(str(v_enh))
r = V.mix(v, TOTAL, events, music=music, ambience=[], speech_end_s=edl["total"])
mixd = r["mix"].copy(); bed = r["bed"]
# tắt nhạc (giữ tiếng thật) trong RAW_OFF, mềm 0.25s hai đầu
n = len(mixd); g = np.ones(n, np.float32)
a0, a1 = int(C.RAW_OFF[0] * SR), int(C.RAW_OFF[1] * SR); fz = int(0.25 * SR)
g[a0:a1] = 0; g[a0 - fz:a0] = np.linspace(1, 0, fz); g[a1:a1 + fz] = np.linspace(0, 1, fz)
mixd = mixd - bed[:n] * (1 - g[:, None])
V.master(mixd, OUT, lufs=-14.0, tp=-1.5)
print("placed", len(r.get("placed", [])), "report", {k: r["report"][k] for k in list(r["report"])[:8]})
