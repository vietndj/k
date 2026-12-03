#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Đẩy trọn bộ 45 Khung Slide Mẫu Chuẩn Hóa (S01..S45) xếp theo 8 Hàng Danh Mục (D1..D8)
lên trực tiếp file Figma Slides đang mở ("mẫu") với 100% Auto Layout 4 tầng + Dual Semantic Binding.
"""

import base64
import io
import json
import time
import urllib.request
from pathlib import Path
from PIL import Image

SERVER_URL = "http://127.0.0.1:8765"
TOOLS_DIR = Path(__file__).resolve().parent
IMG_SRC_DIR = Path("/Users/vietmac/Documents/CODE/kenh.fedu.vn/assets/img/tl")
OUT_SHOTS = Path("/tmp/figma_45_kit_shots")


def load_sample_images():
    files = [
        "bc_tl4_01.jpg", "th_tl3_02.jpg", "vo_tl2_04.jpg", "wnt_tl1_01.jpg",
        "st_tl2_05.jpg", "st_tl2_04.jpg", "th_tl3_03.jpg", "th_tl1_06.jpg",
    ]
    img_map = {}
    for idx, fname in enumerate(files, start=1):
        p = IMG_SRC_DIR / fname
        if p.exists():
            im = Image.open(p).convert("RGB")
            im.thumbnail((680, 680))
            buf = io.BytesIO()
            im.save(buf, format="JPEG", quality=66, optimize=True)
            img_map[f"img{idx}"] = base64.b64encode(buf.getvalue()).decode("ascii")
    return img_map


def main():
    OUT_SHOTS.mkdir(parents=True, exist_ok=True)
    js_parts = [
        (TOOLS_DIR / "figma_autolayout_engine.js").read_text("utf-8"),
        (TOOLS_DIR / "figma_media_builders.js").read_text("utf-8"),
        (TOOLS_DIR / "builders_d1_d2.js").read_text("utf-8"),
        (TOOLS_DIR / "builders_d3_d4.js").read_text("utf-8"),
        (TOOLS_DIR / "builders_d5_d6.js").read_text("utf-8"),
        (TOOLS_DIR / "builders_d7rest_d8.js").read_text("utf-8"),
    ]
    img_map = load_sample_images()

    runner_js = "try {\n" + "\n".join(js_parts) + """
    await loadAllMediaFonts();
    const imgs = msg.images || {};

    const ROW_SPEC = [
      { rowTitle: "D1 · Điều hướng & Phân cấp (6 khung · S01–S06)", items: [
        ["S01", s => build_S01(s)], ["S02", s => build_S02(s)], ["S03", s => build_S03(s)],
        ["S04", s => build_S04(s)], ["S05", s => build_S05(s)], ["S06", s => build_S06(s, imgs)]
      ]},
      { rowTitle: "D2 · Tuyên bố & Nhịp thở (5 khung · S07–S11)", items: [
        ["S07", s => build_S07(s)], ["S08", s => build_S08(s)], ["S09", s => build_S09(s)],
        ["S10", s => build_S10(s)], ["S11", s => build_S11(s)]
      ]},
      { rowTitle: "D3 · Giải thích & Đọc hiểu (4 khung · S12–S15)", items: [
        ["S12", s => build_S12(s)], ["S13", s => build_S13(s)], ["S14", s => build_S14(s)], ["S15", s => build_S15(s)]
      ]},
      { rowTitle: "D4 · So sánh & Đối chiếu (5 khung · S16–S20)", items: [
        ["S16", s => build_S16(s)], ["S17", s => build_S17(s)], ["S18", s => build_S18(s)],
        ["S19", s => build_S19(s)], ["S20", s => build_S20(s)]
      ]},
      { rowTitle: "D5 · Quy trình & Tầng tâm lý (6 khung · S21–S26)", items: [
        ["S21", s => build_S21(s)], ["S22", s => build_S22(s)], ["S23", s => build_S23(s)],
        ["S24", s => build_S24(s)], ["S25", s => build_S25(s)], ["S26", s => build_S26(s)]
      ]},
      { rowTitle: "D6 · Bằng chứng & Số liệu (4 khung · S27–S30)", items: [
        ["S27", s => build_S27(s)], ["S28", s => build_S28(s)], ["S29", s => build_S29(s)], ["S30", s => build_S30(s, imgs)]
      ]},
      { rowTitle: "D7 · Media: Ảnh, Video & Minh họa (12 khung · S31–S34, S38–S45)", items: [
        ["S31", s => buildSlide05_FourVerticalGallery(s, imgs)],
        ["S32", s => build_S32(s, imgs)],
        ["S33", s => buildSlide06_SingleHeroVideo(s, imgs)],
        ["S34", s => build_S34(s, imgs)],
        ["S38", s => buildSlide02_OnePhotoSplit(s, imgs)],
        ["S39", s => buildSlide03_TwoHorizontalPhotos(s, imgs)],
        ["S40", s => buildSlide04_TwoVerticalPhotos(s, imgs)],
        ["S41", s => buildSlide07_TwoVideosCompare(s, imgs)],
        ["S42", s => buildSlide09_ThreeVerticalVideos916(s, imgs)],
        ["S43", s => buildSlide08_ThreeHorizontalVideosBento(s, imgs)],
        ["S44", s => buildSlide10_DiagramToPhoto(s, imgs)],
        ["S45", s => build_S45(s)]
      ]},
      { rowTitle: "D8 · Thực hành & Đóng gói (3 khung · S35–S37)", items: [
        ["S35", s => build_S35(s)], ["S36", s => build_S36(s)], ["S37", s => build_S37(s)]
      ]}
    ];

    const oldSlides = figma.currentPage.findAll(n => n.type === "SLIDE");
    // Xóa bớt các slide cũ, chỉ giữ lại oldSlides[0] (vì Figma yêu cầu luôn còn ít nhất 1 slide và setSlideGrid phải chứa mọi slide hiện có)
    const keepFirst = oldSlides[0] || null;
    for (let i = oldSlides.length - 1; i >= 1; i--) {
      try { oldSlides[i].remove(); } catch (e) {}
    }

    const grid2D = [];
    const allNewSlides = [];
    let reusedFirst = false;

    for (const rSpec of ROW_SPEC) {
      const rowArr = [];
      for (const [fid, builderFn] of rSpec.items) {
        const sl = (!reusedFirst && keepFirst) ? (reusedFirst = true, keepFirst) : figma.createSlide();
        builderFn(sl);
        const catCode = rSpec.rowTitle.slice(0, 2);
        sl.setPluginData("fedu_frame_id", fid);
        sl.setPluginData("fedu_category", catCode);
        rowArr.push(sl);
        allNewSlides.push(sl);
      }
      grid2D.push(rowArr);
    }

    figma.setSlideGrid(grid2D);

    // Đặt tên 8 hàng SLIDE_ROW rõ ràng trên Grid View
    const gridRoot = figma.currentPage.children[0];
    if (gridRoot && gridRoot.children) {
      for (let i = 0; i < ROW_SPEC.length && i < gridRoot.children.length; i++) {
        try { gridRoot.children[i].name = ROW_SPEC[i].rowTitle; } catch (e) {}
      }
    }

    let autoFrames = 0, fillTexts = 0;
    const overflows = [];
    const crushedTexts = [];
    for (const sl of allNewSlides) {
      const fid = sl.getPluginData("fedu_frame_id") || sl.name;
      for (const f of sl.findAll(n => n.type === "FRAME")) {
        if (f.layoutMode !== "NONE") autoFrames++;
      }
      for (const t of sl.findAll(n => n.type === "TEXT")) {
        if (t.layoutSizingHorizontal === "FILL" && t.textAutoResize === "HEIGHT") fillTexts++;
        const ch = (t.characters || "").trim();
        if (ch.length >= 6 && (t.width < 50 || t.height > (Number(t.fontSize) || 24) * 7)) {
          crushedTexts.push({ fid, name: t.name, w: Math.round(t.width), h: Math.round(t.height), sample: ch.slice(0, 20) });
        }
      }
      const st = sl.children[0];
      if (st && (st.height > 1083 || st.width > 1923)) {
        overflows.push({ slide: fid, w: Math.round(st.width), h: Math.round(st.height) });
      }
    }

    // Xuất ảnh mẫu cận cảnh kiểm chứng thị giác (S06, S08, S03, S09, S25, S45)
    const sampleMap = {};
    for (const code of ["S06", "S08", "S03", "S09", "S25", "S45"]) {
      const target = allNewSlides.find(s => s.getPluginData("fedu_frame_id") === code);
      if (target) {
        const bytes = await target.exportAsync({ format: "JPG", constraint: { type: "SCALE", value: 0.5 } });
        sampleMap[code] = figma.base64Encode(bytes);
      }
    }

    const focusSlide = allNewSlides.find(s => s.getPluginData("fedu_frame_id") === "S08") || allNewSlides[0];
    figma.currentPage.selection = [focusSlide];
    figma.viewport.scrollAndZoomIntoView([focusSlide]);
    return {
      status: "ok",
      docName: figma.root.name,
      rowCount: figma.getSlideGrid().length,
      totalSlides: allNewSlides.length,
      autoFrames,
      fillTexts,
      crushedTexts,
      overflows,
      sampleMap
    };
    } catch (err) {
      return { status: "error", message: String(err), stack: err && err.stack ? String(err.stack) : "" };
    }
    """

    eval_p = Path("/tmp/eval_result.json")
    if eval_p.exists():
        eval_p.unlink()

    req = urllib.request.Request(
        f"{SERVER_URL}/api/command",
        data=json.dumps({"action": "EVAL", "code": runner_js, "images": img_map}).encode("utf-8"),
        headers={"Content-Type": "application/json"},
    )
    resp = json.loads(urllib.request.urlopen(req, timeout=20).read().decode("utf-8"))
    print("[+] Dispatched 45 Master Slides to Figma:", resp.get("status"), "clients:", resp.get("sent_to_clients"))

    for _ in range(180):
        time.sleep(0.3)
        if eval_p.exists():
            res = json.loads(eval_p.read_text("utf-8")).get("result", {})
            smap = res.pop("sampleMap", {}) or {}
            for k, b64 in smap.items():
                (OUT_SHOTS / f"{k}.jpg").write_bytes(base64.b64decode(b64))
            print(json.dumps(res, ensure_ascii=False, indent=2))
            return
    raise SystemExit("Timeout waiting for Figma 45-slide build")


if __name__ == "__main__":
    main()
