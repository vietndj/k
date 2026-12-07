# -*- coding: utf-8 -*-
"""Ghép giọng đã lọc (enh14.wav) theo EDL, nối êm 15ms, + màn chốt im lặng → −14 LUFS / TP ≤ −1.5."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, str(Path.home() / ".claude/skills/edit-video-pro/scripts"))
import sfx_stack_v4 as VV

D = Path(__file__).resolve().parent.parent
V = sys.argv[1]; END = float(sys.argv[2]) if len(sys.argv) > 2 else 4.0
OFF = 14.0; SR = 48000
d = json.load(open(D / f"edl_{V}.json"))
x, sr = sf.read(D / "tmp/enh14.wav", dtype="float32"); assert sr == SR
if x.ndim == 1: x = np.stack([x, x], 1)
TOTAL = d["total"] + END
out = np.zeros((int(round(TOTAL * SR)) + SR, 2), np.float32)
XF = int(0.015 * SR)
for o in d["segs"]:
    a = int(round((o["src0"] - OFF) * SR)); b = int(round((o["src1"] - OFF) * SR)); t = int(round(o["t0"] * SR))
    seg = x[a:b].copy()
    seg[:XF] *= np.linspace(0, 1, XF)[:, None]
    tail = x[b:b + XF].copy() * np.linspace(1, 0, XF)[:, None]
    out[t:t + len(seg)] += seg
    out[t + len(seg):t + len(seg) + len(tail)] += tail
out = out[:int(round(TOTAL * SR))]
# đuôi lời mờ dần 0.3s trước màn chốt
e = int(d["total"] * SR); f = int(0.25 * SR)
out[e:e + f] *= np.linspace(1, 0, f)[:, None]; out[e + f:] = 0
r = VV.master(out, D / f"tmp/mix_{V}.wav", lufs=-14.0, tp=-1.5)
print(V, r)
