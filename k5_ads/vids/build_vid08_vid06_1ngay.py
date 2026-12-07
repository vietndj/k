#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Build K5_vid08_1ngay_v2.mp4 & K5_vid06_1ngay_v2.mp4:
- Cắt sạch cụm '2 ngày' / 'trong hai ngày' bằng 24ms raised-cosine audio crossfade + bù chính xác K frames.
- Lót B-Roll lớp học Offline FEDU sạch trên đoạn cắt (0% jump-cut môi, 0% vết bóng xóa chữ).
- Đổi màn kết đen cuối thành '1 ngày · Chủ nhật 20/12 · Hà Nội' chuẩn font Tiempos Fine.
- Chạy Whisper large-v3-turbo hậu kiểm toàn bài: bắt buộc 0 từ cấm ('2 ngày', 'hai ngày', 'k4', 'tháng 11').
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import cv2
import numpy as np

sys.path.insert(0, "/Users/vietmac/Documents/CODE/k/k5_ads/vids")
from build_v2_cut_2ngay import (
    OUT_DIR,
    V05_BROLL,
    build_spliced_audio,
    encode_raw_frames,
    ffmpeg_slice_exact,
    make_tiempos_middledot_strip,
    mux_concat_and_wav,
    render_capcut_sub_line,
)

V08_MASTER = "/Volumes/1TB/MAC_OFFLOAD_2230/Documents/RENDER/qc offline k4/Qc offline - 08 - cau chao 1.0.mp4"
V06_MASTER = "/Volumes/1TB/MAC_OFFLOAD_2230/Documents/RENDER/qc offline k4/Qc offline - 06 - cau tra loi 2.0.mp4"


def render_endcard_segment(master_mp4: str, start_f: int, count_f: int, out_mp4: str) -> None:
    cap = cv2.VideoCapture(master_mp4)
    cap.set(cv2.CAP_PROP_POS_FRAMES, start_f)
    raw_frames = []
    for _ in range(count_f):
        ok, fr4k = cap.read()
        if not ok:
            break
        raw_frames.append(cv2.resize(fr4k, (1080, 1920), interpolation=cv2.INTER_AREA))
    cap.release()

    ref_roi = raw_frames[-1][940:1320, :, :]
    ry_ref, rx_ref = np.where(np.max(ref_roi, axis=2) > 22)
    w_ref = float(rx_ref.max() - rx_ref.min()) if len(rx_ref) > 5 else 800.0
    yc_ref = float(940 + 0.5 * (ry_ref.min() + ry_ref.max())) if len(ry_ref) > 5 else 1070.0

    strip = make_tiempos_middledot_strip(["1 ngày", "Chủ nhật 20/12", "Hà Nội"], fsize=60)
    sh, sw = strip.shape[:2]
    out_frames = []
    for idx_f, fr_orig in enumerate(raw_frames):
        roi = fr_orig[940:1320, :, :]
        ys, xs = np.where(np.max(roi, axis=2) > 22)
        if len(ys) > 10:
            w_cur = float(xs.max() - xs.min())
            yc_cur = float(940 + 0.5 * (ys.min() + ys.max()))
            sc = max(1.0, min(1.48, w_cur / max(w_ref, 1.0)))
        else:
            sc, yc_cur = 1.0, yc_ref
        fr = fr_orig.copy()
        fr[940:1350, :] = 0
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
            0, 255,
        ).astype(np.uint8)
        out_frames.append(fr)
    encode_raw_frames(out_frames, out_mp4)


def build_vid08_v2(tmp_dir: str) -> str:
    # Total 1325 frames. Subtitle 'Ở lớp offline 2 ngày / ở Hà Nội,' is frames 977..1022 (46f).
    # Cut spoken '2 ngày' [41.52s .. 42.0617s] -> K = 13 frames -> 46 - 13 = 33 frames B-Roll ('Ở lớp offline / ở Hà Nội,').
    # End black card: frames 1257..1324 (68f). Middle talking-head: 1023..1256 (234f).
    s_a = os.path.join(tmp_dir, "v08_a.mp4")
    s_b = os.path.join(tmp_dir, "v08_b.mp4")
    s_c = os.path.join(tmp_dir, "v08_c.mp4")
    s_d = os.path.join(tmp_dir, "v08_d.mp4")
    wav_8 = os.path.join(tmp_dir, "v08_v2.wav")

    ffmpeg_slice_exact(V08_MASTER, 0, 977, s_a)
    ffmpeg_slice_exact(V08_MASTER, 1023, 234, s_c)
    build_spliced_audio(V08_MASTER, t_cut_start=41.520, k_frames=13, out_wav=wav_8, xfade_ms=24.0)

    cb = cv2.VideoCapture(V05_BROLL)
    cb.set(cv2.CAP_PROP_POS_FRAMES, 12)
    frames_b = []
    for _ in range(33):
        ok, frb = cb.read()
        if not ok:
            break
        if (frb.shape[1], frb.shape[0]) != (1080, 1920):
            frb = cv2.resize(frb, (1080, 1920), interpolation=cv2.INTER_AREA)
        frb = render_capcut_sub_line(frb, "Ở lớp offline", y_top=1358, fsize=56)
        frb = render_capcut_sub_line(frb, "ở Hà Nội,", y_top=1432, fsize=56)
        frames_b.append(frb)
    cb.release()
    encode_raw_frames(frames_b, s_b)

    render_endcard_segment(V08_MASTER, start_f=1257, count_f=68, out_mp4=s_d)
    out_v08 = os.path.join(OUT_DIR, "K5_vid08_1ngay_v2.mp4")
    mux_concat_and_wav([s_a, s_b, s_c, s_d], wav_8, out_v08)
    return out_v08


def build_vid06_v2(tmp_dir: str) -> str:
    # Total 2489 frames. Spoken 'trong hai ngày' [89.9167s .. 90.750s] -> K = 20 frames (starting at frame 2158).
    # Replace frames 2158..2201 (44f -> 44 - 20 = 24f) with clean B-Roll + 'offline ở Hà Nội,'.
    # End black card: frames 2420..2488 (69f). Middle segment: 2202..2419 (218f).
    s_a = os.path.join(tmp_dir, "v06_a.mp4")
    s_b = os.path.join(tmp_dir, "v06_b.mp4")
    s_c = os.path.join(tmp_dir, "v06_c.mp4")
    s_d = os.path.join(tmp_dir, "v06_d.mp4")
    wav_6 = os.path.join(tmp_dir, "v06_v2.wav")

    ffmpeg_slice_exact(V06_MASTER, 0, 2158, s_a)
    ffmpeg_slice_exact(V06_MASTER, 2202, 218, s_c)
    build_spliced_audio(V06_MASTER, t_cut_start=89.9167, k_frames=20, out_wav=wav_6, xfade_ms=24.0)

    cb = cv2.VideoCapture(V05_BROLL)
    cb.set(cv2.CAP_PROP_POS_FRAMES, 32)
    frames_b = []
    for _ in range(24):
        ok, frb = cb.read()
        if not ok:
            break
        if (frb.shape[1], frb.shape[0]) != (1080, 1920):
            frb = cv2.resize(frb, (1080, 1920), interpolation=cv2.INTER_AREA)
        frb = render_capcut_sub_line(frb, "offline ở Hà Nội,", y_top=1420, fsize=56)
        frames_b.append(frb)
    cb.release()
    encode_raw_frames(frames_b, s_b)

    render_endcard_segment(V06_MASTER, start_f=2420, count_f=69, out_mp4=s_d)
    out_v06 = os.path.join(OUT_DIR, "K5_vid06_1ngay_v2.mp4")
    mux_concat_and_wav([s_a, s_b, s_c, s_d], wav_6, out_v06)
    return out_v06


def verify_whisper_clean(mp4_path: str) -> dict:
    from faster_whisper import WhisperModel
    wav_p = mp4_path + ".verify.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp4_path, "-vn", "-acodec", "pcm_s16le", "-ar", "16000", "-ac", "1", wav_p], check=True)
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", local_files_only=True)
    segs, info = m.transcribe(wav_p, language="vi", vad_filter=True)
    os.remove(wav_p)
    full_txt = " ".join(s.text.strip() for s in segs)
    hits = re.findall(r"(?i)\b(2\s*ngày|hai\s*ngày|k4|07\s*[-–]\s*08|tháng\s*11|4\s*triệu|bốn\s*triệu)\b", full_txt)
    return {"path": mp4_path, "duration_s": round(info.duration, 2), "forbidden_hits": hits, "clean": len(hits) == 0, "tail_text": full_txt[-260:]}


def main():
    tmp_d = tempfile.mkdtemp(prefix="k5_v08_v06_")
    try:
        v08 = build_vid08_v2(tmp_d)
        v06 = build_vid06_v2(tmp_d)
    finally:
        shutil.rmtree(tmp_d, ignore_errors=True)

    rep = {"vid08_v2": verify_whisper_clean(v08), "vid06_v2": verify_whisper_clean(v06)}
    out_rep = os.path.join(OUT_DIR, "verify_vid08_vid06_v2.json")
    with open(out_rep, "w", encoding="utf-8") as f:
        json.dump(rep, f, ensure_ascii=False, indent=2)
    print(json.dumps(rep, ensure_ascii=False, indent=2))
    if not (rep["vid08_v2"]["clean"] and rep["vid06_v2"]["clean"]):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
