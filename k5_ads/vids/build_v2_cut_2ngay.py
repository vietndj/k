#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build K5_vid07_1ngay_v2.mp4 & K5_vid05_1ngay_v2.mp4:
Cut spoken '2 ngày' / 'trong hai ngày' cleanly (24ms raised-cosine audio crossfade,
exact K-frame A/V shift so downstream subtitles, B-Roll, SFX & music stay 100% locked).
"""
import os, shutil, subprocess, tempfile, unicodedata, wave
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
    return np.array(img.resize((2000, 240), Image.Resampling.LANCZOS))

def encode_raw_frames(frames_bgr: list, out_mp4: str):
    proc = subprocess.Popen([
        "ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", "1080x1920", "-pix_fmt", "bgr24", "-r", "24", "-i", "-"
    ] + ENC_ARGS + [out_mp4], stdin=subprocess.PIPE)
    for fr in frames_bgr:
        proc.stdin.write(fr.tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError(f"Failed encoding {out_mp4}")

def ffmpeg_slice_exact(src: str, start_frame: int, num_frames: int, out_mp4: str):
    end_frame = start_frame + num_frames
    vf = f"trim=start_frame={start_frame}:end_frame={end_frame},setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-vf", vf, "-an"] + ENC_ARGS + [out_mp4], check=True)

def build_spliced_audio(src_mp4: str, t_cut_start: float, k_frames: int, out_wav: str, xfade_ms: float = 24.0):
    raw_wav = out_wav + ".orig.wav"
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-i", src_mp4,
        "-vn", "-ac", "2", "-ar", "44100", "-acodec", "pcm_s16le", raw_wav
    ], check=True)
    with wave.open(raw_wav, "rb") as wf:
        sr = wf.getframerate()
        data = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768.0
    os.remove(raw_wav)
    i1 = int(round(t_cut_start * sr))
    cut_samples = int(round(k_frames * sr / 24.0))
    i2 = i1 + cut_samples
    xf = int(round(xfade_ms * 0.001 * sr))
    h1, h2 = xf // 2, xf - (xf // 2)
    t = np.linspace(0.0, 1.0, xf, dtype=np.float32)[:, None]
    w_b = 0.5 * (1.0 - np.cos(np.pi * t))
    mid = data[i1 - h1 : i1 + h2] * (1.0 - w_b) + data[i2 - h1 : i2 + h2] * w_b
    spliced = np.concatenate([data[:i1 - h1], mid, data[i2 + h2:]], axis=0)
    pcm = np.clip(np.round(spliced * 32767.0), -32768, 32767).astype(np.int16)
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())

def mux_concat_and_wav(seg_files: list, wav_path: str, out_final: str):
    lst_path = out_final + ".concat.txt"
    with open(lst_path, "w", encoding="utf-8") as f:
        for p in seg_files:
            f.write(f"file '{p}'\n")
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst_path,
        "-i", wav_path, "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-ar", "44100", "-ac", "2",
        "-movflags", "+faststart", out_final
    ], check=True)
    os.remove(lst_path)

def build_vid07_v2(tmp_dir: str) -> str:
    # Original: 1470 frames. Cut K=10 frames (1103..1112) & audio [46.010s .. 46.4267s] -> 1460 frames (60.833s)
    s_a = os.path.join(tmp_dir, "v07_a.mp4")
    s_b = os.path.join(tmp_dir, "v07_b.mp4")
    s_c = os.path.join(tmp_dir, "v07_c.mp4")
    s_d = os.path.join(tmp_dir, "v07_d.mp4")
    wav_7 = os.path.join(tmp_dir, "v07_v2.wav")

    ffmpeg_slice_exact(V07_MASTER, 0, 1074, s_a)
    ffmpeg_slice_exact(V07_MASTER, 1128, 294, s_c)
    build_spliced_audio(V07_MASTER, t_cut_start=46.010, k_frames=10, out_wav=wav_7, xfade_ms=24.0)

    cap = cv2.VideoCapture(V07_MASTER)
    frames_b = []
    # 1) Black card frames 1074..1102 (29 frames): keep line 1 "Ở trong lớp offline", replace line 2 -> "ở Hà Nội,"
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1074)
    for _ in range(29):
        _, fr4k = cap.read()
        fr = cv2.resize(fr4k, (1080, 1920), interpolation=cv2.INTER_AREA)
        fr[1504:1582, 240:840] = 0
        fr = render_capcut_sub_line(fr, "ở Hà Nội,", y_top=1509, fsize=56)
        frames_b.append(fr)

    # 2) Talking-head frames 1113..1127 (15 frames, after skipping 1103..1112): replace line 2 -> "ở Hà Nội,"
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1113)
    rng = np.random.default_rng(42)
    for _ in range(15):
        _, fr4k = cap.read()
        fr = cv2.resize(fr4k, (1080, 1920), interpolation=cv2.INTER_AREA)
        zone = fr[1505:1578, 300:780]
        bm = cv2.dilate(((np.max(zone, axis=2) > 45).astype(np.uint8) * 255), np.ones((7, 7), np.uint8), iterations=1)
        inp = cv2.inpaint(zone, bm, 5, cv2.INPAINT_TELEA)
        noise = rng.normal(0.0, 1.4, inp.shape).astype(np.float32)
        m_f = (bm > 0)[:, :, None].astype(np.float32)
        fr[1505:1578, 300:780] = np.clip(inp.astype(np.float32) + noise * m_f, 0, 255).astype(np.uint8)
        fr = render_capcut_sub_line(fr, "ở Hà Nội,", y_top=1509, fsize=56)
        frames_b.append(fr)
    encode_raw_frames(frames_b, s_b)

    # 3) End card frames 1422..1469 (48 frames): "1 ngày · Chủ nhật 20/12 · Hà Nội"
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1422)
    raw_d = [cv2.resize(cap.read()[1], (1080, 1920), interpolation=cv2.INTER_AREA) for _ in range(48)]
    cap.release()

    ref_roi = raw_d[-1][940:1300, :, :]
    ry_ref, rx_ref = np.where(np.max(ref_roi, axis=2) > 22)
    w_ref = float(rx_ref.max() - rx_ref.min())
    yc_ref = float(940 + 0.5 * (ry_ref.min() + ry_ref.max()))

    strip = make_tiempos_middledot_strip(["1 ngày", "Chủ nhật 20/12", "Hà Nội"], fsize=60)
    sh, sw = strip.shape[:2]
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
        fr[940:1340, :] = 0
        nw, nh = int(round(sw * sc)), int(round(sh * sc))
        scaled = cv2.resize(strip, (nw, nh), interpolation=cv2.INTER_LINEAR if sc > 1.01 else cv2.INTER_AREA)
        if idx_f < 5:
            k_mb = (5 - idx_f) * 2 + 1
            ker = np.zeros((k_mb, k_mb), dtype=np.float32)
            ker[:, k_mb // 2] = 1.0 / k_mb
            scaled = cv2.filter2D(scaled, -1, ker)
        x0, y0 = 540 - nw // 2, int(round(yc_cur)) - nh // 2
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

    out_v07 = os.path.join(OUT_DIR, "K5_vid07_1ngay_v2.mp4")
    mux_concat_and_wav([s_a, s_b, s_c, s_d], wav_7, out_v07)
    print("BUILT:", out_v07)
    return out_v07

def build_vid05_v2(tmp_dir: str) -> str:
    # Original: 2618 frames. Cut K=13 frames & audio [84.458s .. 84.9997s] -> 2605 frames (108.542s)
    # Seamless B-Roll: V05_BROLL[37..53] (17f with "offline ở Hà Nội") + V05_MASTER[2048..2058] (= V05_BROLL[54..64], 11f)
    s_a = os.path.join(tmp_dir, "v05_a.mp4")
    s_b = os.path.join(tmp_dir, "v05_b.mp4")
    s_c = os.path.join(tmp_dir, "v05_c.mp4")
    wav_5 = os.path.join(tmp_dir, "v05_v2.wav")

    ffmpeg_slice_exact(V05_MASTER, 0, 2018, s_a)
    ffmpeg_slice_exact(V05_MASTER, 2059, 559, s_c)
    build_spliced_audio(V05_MASTER, t_cut_start=84.458, k_frames=13, out_wav=wav_5, xfade_ms=24.0)

    cb = cv2.VideoCapture(V05_BROLL)
    cb.set(cv2.CAP_PROP_POS_FRAMES, 37)
    frames_b = []
    for _ in range(17):
        _, frb = cb.read()
        if (frb.shape[1], frb.shape[0]) != (1080, 1920):
            frb = cv2.resize(frb, (1080, 1920), interpolation=cv2.INTER_AREA)
        frb = render_capcut_sub_line(frb, "offline ở Hà Nội", y_top=1468, fsize=56)
        frames_b.append(frb)
    cb.release()

    c5 = cv2.VideoCapture(V05_MASTER)
    c5.set(cv2.CAP_PROP_POS_FRAMES, 2048)
    for _ in range(11):
        _, fr5_4k = c5.read()
        frames_b.append(cv2.resize(fr5_4k, (1080, 1920), interpolation=cv2.INTER_AREA))
    c5.release()
    encode_raw_frames(frames_b, s_b)

    out_v05 = os.path.join(OUT_DIR, "K5_vid05_1ngay_v2.mp4")
    mux_concat_and_wav([s_a, s_b, s_c], wav_5, out_v05)
    print("BUILT:", out_v05)
    return out_v05

def main():
    tmp_d = tempfile.mkdtemp(prefix="k5_v2_cut_")
    try:
        build_vid07_v2(tmp_d)
        build_vid05_v2(tmp_d)
    finally:
        shutil.rmtree(tmp_d, ignore_errors=True)

if __name__ == "__main__":
    main()
