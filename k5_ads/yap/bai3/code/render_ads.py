# -*- coding: utf-8 -*-
"""Dựng nền hình (crop dọc + LUT yap_B + zoom luân phiên) cho 1 bản: base_<V>.mov, 29.97fps, đúng số khung."""
import json, subprocess, sys, hashlib
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

D = Path(__file__).resolve().parent.parent
SRC = "/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/DJI_20261205084428_0007_D.MP4"
LUT = str(D / "yap_B.cube")
V = sys.argv[1]
d = json.load(open(D / f"edl_{V}.json"))
SEG = D / "segv"; SEG.mkdir(exist_ok=True)

def name(o):
    k = f"{o['src0']:.4f}_{o['nf']}_{o['zoom']}"
    return SEG / (hashlib.md5(k.encode()).hexdigest()[:10] + ".mov")

def job(o):
    out = name(o)
    if out.exists() and out.stat().st_size > 1000: return out
    z = o["zoom"]; cw = int(1728 / z) // 2 * 2; ch = int(3072 / z) // 2 * 2
    x = (1728 - cw) // 2; y = int((3072 - ch) * 0.30) // 2 * 2
    vf = (f"crop={cw}:{ch}:{x}:{y},scale=1080:1920:flags=lanczos,format=rgb48le,lut3d='{LUT}',"
          f"fps=30000/1001,format=yuv420p")
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{o['src0']:.4f}", "-i", SRC, "-an", "-vf", vf,
           "-frames:v", str(o["nf"]), "-c:v", "h264_videotoolbox", "-b:v", "40M",
           "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", str(out)]
    subprocess.run(cmd, check=True); return out

with ThreadPoolExecutor(3) as ex:
    outs = list(ex.map(job, d["segs"]))
lst = D / f"tmp/list_{V}.txt"
lst.write_text("".join(f"file '{p}'\n" for p in outs))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy",
                str(D / f"tmp/base_{V}.mov")], check=True)
r = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries",
                    "stream=nb_read_frames", "-of", "csv=p=0", str(D / f"tmp/base_{V}.mov")], capture_output=True, text=True)
print(V, "base frames", r.stdout.strip(), "expected", d["frames"])
