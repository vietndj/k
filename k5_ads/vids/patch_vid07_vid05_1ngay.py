#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Patch Video 07 & Video 05 from 4K Masters -> 1080x1920 K5_vid07_1ngay.mp4 & K5_vid05_1ngay.mp4."""
import os, shutil, subprocess, tempfile, unicodedata
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT_DIR = "/Users/vietmac/Documents/CODE/k/k5_ads/vids"
V07_MASTER = "/Volumes/1TB 2230/MAC_OFFLOAD_2230/Documents/RENDER/qc offline k4/Qc offline - 07 thuê ngoài 1.0.mp4"
V05_MASTER = "/Volumes/1TB 2230/MAC_OFFLOAD_2230/Documents/RENDER/qc offline k4/Qc offline - 05 noi cuon 2.0.mp4"
V05_BROLL = "/Users/vietmac/Movies/CapCut/User Data/Projects/_AROLL_FREEZE_VAULT/broll_kb4_so_gia/02_SEQ_125_FPT_lop-offline-fedu-sony_MS_9x16.mp4"

FONT_DIR = os.path.expanduser("~/Library/Containers/com.lemon.lvoverseas/Data/Library/Fonts")
F_SUB = os.path.join(FONT_DIR, "FDTiemposFine-MediumItalic.otf")
F_CARD2 = os.path.join(FONT_DIR, "FDTiemposFine-LightItalic.otf")

ENC_ARGS = [
    "-c:v", "libx264", "-profile:v", "high", "-preset", "fast", "-crf", "17",
    "-pix_fmt", "yuv420p", "-r", "24", "-video_track_timescale", "12288"
]

def nfc(s: str) -> str:
    return unicodedata.normalize("NFC", s)

def render_capcut_sub_line(base_bgr: np.ndarray, text: str, y_top: int, fsize: int = 56) -> np.ndarray:
    txt = nfc(text)
    fnt = ImageFont.truetype(F_SUB, fsize)
    bx = fnt.getbbox(txt)
    tw = bx[2] - bx[0]
    tx, ty = (1080 - tw) // 2 - bx[0], y_top - bx[1]
    sh = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((tx + 2, ty + 3), txt, font=fnt, fill=(65, 60, 60, 215))
    sh = sh.filter(ImageFilter.GaussianBlur(radius=2.2))
    fg = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
    ImageDraw.Draw(fg).text((tx, ty), txt, font=fnt, fill=(255, 255, 255, 255))
    ov = np.array(Image.alpha_composite(sh, fg))
    a = ov[:, :, 3:4].astype(np.float32) / 255.0
    return np.clip(base_bgr.astype(np.float32) * (1.0 - a) + ov[:, :, [2, 1, 0]].astype(np.float32) * a, 0, 255).astype(np.uint8)

def make_tiempos_middledot_strip(text_parts: list, fsize: int = 60) -> np.ndarray:
    """Render tight 2x-supersampled RGBA strip of Tiempos Light Italic with crisp custom middle dots."""
    S = 2
    W, H = 2000 * S, 240 * S
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(img)
    fnt = ImageFont.truetype(F_CARD2, fsize * S)
    segs = [nfc(p) for p in text_parts]
    gap = int(round(fsize * S * 0.62))
    dot_r = max(3, int(round(fsize * S * 0.058)))
    bboxes = [fnt.getbbox(s) for s in segs]
    widths = [b[2] - b[0] for b in bboxes]
    tot_w = sum(widths) + gap * (len(segs) - 1)
    ref_bx = fnt.getbbox(nfc("Chủ nhật 20/12"))
    ref_h = ref_bx[3] - ref_bx[1]
    yc = H // 2
    x_cur = (W - tot_w) // 2
    y_draw = yc - ref_h // 2 - ref_bx[1]
    col = (241, 241, 243, 255)
    for i, (s, bx, w) in enumerate(zip(segs, bboxes, widths)):
        dr.text((x_cur - bx[0], y_draw), s, font=fnt, fill=col)
        x_cur += w
        if i < len(segs) - 1:
            cx = x_cur + gap // 2 + int(fsize * S * 0.04)
            cy = yc + int(fsize * S * 0.02)
            dr.ellipse([cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r], fill=col)
            x_cur += gap
    strip_1x = img.resize((2000, 240), Image.Resampling.LANCZOS)
    return np.array(strip_1x)

def encode_raw_frames(frames_bgr: list, out_mp4: str):
    proc = subprocess.Popen([
        "ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", "1080x1920", "-pix_fmt", "bgr24", "-r", "24", "-i", "-"
    ] + ENC_ARGS + [out_mp4], stdin=subprocess.PIPE)
    for fr in frames_bgr:
        proc.stdin.write(fr.tobytes())
    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError(f"Failed encoding {out_mp4}")

def ffmpeg_slice_1080p(src: str, start_frame: int, num_frames: int, out_mp4: str):
    ss = start_frame / 24.0
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-ss", f"{ss:.6f}", "-i", src,
        "-frames:v", str(num_frames), "-vf", "scale=1080:1920:flags=lanczos", "-an"
    ] + ENC_ARGS + [out_mp4], check=True)

def concat_with_orig_audio(seg_files: list, orig_master: str, out_final: str):
    lst_path = out_final + ".concat.txt"
    with open(lst_path, "w", encoding="utf-8") as f:
        for p in seg_files:
            f.write(f"file '{p}'\n")
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst_path,
        "-i", orig_master, "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "copy", "-movflags", "+faststart", out_final
    ], check=True)
    os.remove(lst_path)

def patch_vid07(tmp_dir: str):
    # Total 1470 frames: [0..1102] (1103) + [1103..1127] (25) + [1128..1421] (294) + [1422..1469] (48)
    s_a = os.path.join(tmp_dir, "v07_a.mp4")
    s_b = os.path.join(tmp_dir, "v07_b.mp4")
    s_c = os.path.join(tmp_dir, "v07_c.mp4")
    s_d = os.path.join(tmp_dir, "v07_d.mp4")
    ffmpeg_slice_1080p(V07_MASTER, 0, 1103, s_a)
    ffmpeg_slice_1080p(V07_MASTER, 1128, 294, s_c)

    cap = cv2.VideoCapture(V07_MASTER)
    # Segment B: frames 1103..1127 ("Ở trong lớp offline / 1 ngày ở Hà Nội,")
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1103)
    rng = np.random.default_rng(42)
    frames_b = []
    for _ in range(25):
        _, fr4k = cap.read()
        fr = cv2.resize(fr4k, (1080, 1920), interpolation=cv2.INTER_AREA)
        zone = fr[1505:1578, 300:780]
        bm = cv2.dilate(((np.max(zone, axis=2) > 45).astype(np.uint8) * 255), np.ones((7, 7), np.uint8), iterations=1)
        inp = cv2.inpaint(zone, bm, 5, cv2.INPAINT_TELEA)
        # Subtle natural sensor grain on inpainted pixels
        noise = rng.normal(0.0, 1.4, inp.shape).astype(np.float32)
        m_f = (bm > 0)[:, :, None].astype(np.float32)
        inp = np.clip(inp.astype(np.float32) + noise * m_f, 0, 255).astype(np.uint8)
        fr[1505:1578, 300:780] = inp
        fr = render_capcut_sub_line(fr, "1 ngày ở Hà Nội,", y_top=1509, fsize=56)
        frames_b.append(fr)
    encode_raw_frames(frames_b, s_b)

    # Segment D: frames 1422..1469 ("TỰ TAY CẦM KÊNH CỦA BẠN / 1 ngày · Chủ nhật 20/12 · Hà Nội")
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1422)
    raw_d = [cv2.resize(cap.read()[1], (1080, 1920), interpolation=cv2.INTER_AREA) for _ in range(48)]
    cap.release()
    # Measure settled reference bbox on last frame (1469 -> raw_d[-1])
    ref_roi = raw_d[-1][940:1300, :, :]
    ry_ref, rx_ref = np.where(np.max(ref_roi, axis=2) > 22)
    w_ref = float(rx_ref.max() - rx_ref.min())
    yc_ref = float(940 + 0.5 * (ry_ref.min() + ry_ref.max()))  # ~1026.0

    strip = make_tiempos_middledot_strip(["1 ngày", "Chủ nhật 20/12", "Hà Nội"], fsize=60)
    sh, sw = strip.shape[:2]  # 240 x 2000, centered at (1000, 120)
    frames_d = []
    for idx_f, fr_orig in enumerate(raw_d):
        roi = fr_orig[940:1300, :, :]
        ys, xs = np.where(np.max(roi, axis=2) > 22)
        if len(ys) > 10:
            w_cur = float(xs.max() - xs.min())
            yc_cur = float(940 + 0.5 * (ys.min() + ys.max()))
            sc = max(1.0, min(1.48, w_cur / w_ref))
        else:
            sc, yc_cur = 1.0, yc_ref
        fr = fr_orig.copy()
        fr[940:1340, :] = 0  # Clear old line 2 cleanly on #000000 background
        nw, nh = int(round(sw * sc)), int(round(sh * sc))
        scaled = cv2.resize(strip, (nw, nh), interpolation=cv2.INTER_LINEAR if sc > 1.01 else cv2.INTER_AREA)
        # Subtle vertical motion blur on fast initial Slide-Up frames (idx_f = 0..4) matching CapCut shader
        if idx_f < 5:
            k_mb = (5 - idx_f) * 2 + 1
            ker = np.zeros((k_mb, k_mb), dtype=np.float32)
            ker[:, k_mb // 2] = 1.0 / k_mb
            scaled = cv2.filter2D(scaled, -1, ker)
        # Place centered at (540, yc_cur)
        x0 = 540 - nw // 2
        y0 = int(round(yc_cur)) - nh // 2
        cx0, cy0 = max(0, x0), max(0, y0)
        cx1, cy1 = min(1080, x0 + nw), min(1920, y0 + nh)
        sub_ov = scaled[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0]
        al = sub_ov[:, :, 3:4].astype(np.float32) / 255.0
        fr[cy0:cy1, cx0:cx1] = np.clip(
            fr[cy0:cy1, cx0:cx1].astype(np.float32) * (1.0 - al) + sub_ov[:, :, [2, 1, 0]].astype(np.float32) * al,
            0, 255
        ).astype(np.uint8)
        frames_d.append(fr)
    encode_raw_frames(frames_d, s_d)

    out_v07 = os.path.join(OUT_DIR, "K5_vid07_1ngay.mp4")
    concat_with_orig_audio([s_a, s_b, s_c, s_d], V07_MASTER, out_v07)
    print("BUILT K5_vid07_1ngay.mp4:", out_v07)

def patch_vid05(tmp_dir: str):
    # Total 2618 frames: [0..2017] (2018) + [2018..2047] (30) + [2048..2617] (570)
    s_a = os.path.join(tmp_dir, "v05_a.mp4")
    s_b = os.path.join(tmp_dir, "v05_b.mp4")
    s_c = os.path.join(tmp_dir, "v05_c.mp4")
    ffmpeg_slice_1080p(V05_MASTER, 0, 2018, s_a)
    ffmpeg_slice_1080p(V05_MASTER, 2048, 570, s_c)

    c5 = cv2.VideoCapture(V05_MASTER); c5.set(cv2.CAP_PROP_POS_FRAMES, 2018)
    cb = cv2.VideoCapture(V05_BROLL);  cb.set(cv2.CAP_PROP_POS_FRAMES, 24)
    mask = np.zeros((1920, 1080), dtype=np.float32)
    mask[1434:1503, 330:750] = 1.0
    mask = cv2.GaussianBlur(mask, (9, 9), 2.0)[:, :, None]
    frames_b = []
    for _ in range(30):
        _, fr5_4k = c5.read()
        _, frb = cb.read()
        fr5 = cv2.resize(fr5_4k, (1080, 1920), interpolation=cv2.INTER_AREA)
        if (frb.shape[1], frb.shape[0]) != (1080, 1920):
            frb = cv2.resize(frb, (1080, 1920), interpolation=cv2.INTER_AREA)
        patched = np.clip(fr5.astype(np.float32) * (1.0 - mask) + frb.astype(np.float32) * mask, 0, 255).astype(np.uint8)
        patched = render_capcut_sub_line(patched, "trong 1 ngày", y_top=1442, fsize=56)
        frames_b.append(patched)
    c5.release(); cb.release()
    encode_raw_frames(frames_b, s_b)

    out_v05 = os.path.join(OUT_DIR, "K5_vid05_1ngay.mp4")
    concat_with_orig_audio([s_a, s_b, s_c], V05_MASTER, out_v05)
    print("BUILT K5_vid05_1ngay.mp4:", out_v05)

def main():
    tmp_d = tempfile.mkdtemp(prefix="k5_patch_v07_v05_")
    try:
        patch_vid07(tmp_d)
        patch_vid05(tmp_d)
    finally:
        shutil.rmtree(tmp_d, ignore_errors=True)

if __name__ == "__main__":
    main()
