#!/usr/bin/env python3
"""Dựng ảnh quảng cáo K5 (21–22/12 · 5.000.000đ) từ khuôn V3 lọc giá K4, không đè ảnh K4.
Chạy: python3 render_k5.py            (mặc định 6 mẫu đã chọn)
      python3 render_k5.py KB_12,KB_24
"""
import json, shutil, sys
from pathlib import Path

K4 = Path("/Users/vietmac/Documents/CODE/k/k4_31kb_banners")
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(K4))
import batch_branch_runner as B
import render_v3_price_banners as R

# KB -> ảnh nền (người) dùng; đổi người khi trùng áo trong bộ
PICKS = {"KB_12": "kb_12", "KB_24": "kb_24", "KB_05": "kb_05",
         "KB_95": "kb_95", "KB_88": "kb_140", "KB_19": "kb_19"}

H_OVERRIDE = {"KB_88": "H04", "KB_95": "H05"}

K5_CFG = {
    "variables": {"NGAY_HOC": "21–22/12", "DIA_DIEM_NGAN": "Long Biên, HN", "HOC_PHI": "5.000.000đ"},
    "meta_strip_templates": {
        "M01": {"design_style": "D1", "when_template": "Thứ 2–3 · 21–22/12 · Long Biên",
                "price_template": "5.000.000đ",
                "note_line1_template": "Chưa có 3 video đăng được:",
                "note_line2_template": "Tháng sau học lại miễn phí"},
        "M02": {"design_style": "D2", "when_template": "Thứ 2–3 · 21–22/12 · Long Biên",
                "price_template": "5.000.000đ", "price_label_template": "HỌC PHÍ 2 NGÀY",
                "note_template": "Chưa có 3 video: học lại miễn phí"},
        "M03": {"design_style": "D3", "when_template": "Thứ 2–3 · 21–22/12 · Long Biên",
                "price_template": "5.000.000đ", "note_badge_template": "✓ Cam kết:",
                "note_template": "Chưa có 3 video đăng được · học lại miễn phí"},
    },
}
B.load_campaign_config = lambda: K5_CFG

def _swap(o):
    if isinstance(o, str):
        return o.replace("07–08/11", "21–22/12").replace("07-08/11", "21–22/12").replace("4.000.000đ", "5.000.000đ").replace("07–08", "21–22/12")
    if isinstance(o, dict):
        return {k: _swap(v) for k, v in o.items()}
    if isinstance(o, list):
        return [_swap(v) for v in o]
    return o

_orig_prep = R.prepare_kb_v3_spec
def _prep(*a, **k):
    spec, style, side, fm = _orig_prep(*a, **k)
    spec = _swap(spec)
    kb = a[0] if a else k.get("kb_id")
    if kb in H_OVERRIDE:  # Noe Display thiếu ồ/ề ghép sẵn -> hở chữ
        spec["h_code"] = H_OVERRIDE[kb]
    return spec, style, side, fm
R.prepare_kb_v3_spec = _prep

R.DUAL_BG_DIR = HERE / "bg"
R.build_dual_zero_blur_bgs = lambda **k: None  # giữ ảnh nền đã chọn, không dựng lại từ ảnh gốc K4
R.OUT_RENDER_DIR = HERE / "out"

def main():
    kbs = sys.argv[1].split(",") if len(sys.argv) > 1 else list(PICKS)
    src = K4 / "v2_pilots" / "dual_bg_70"
    for kb in kbs:
        p = PICKS.get(kb, kb.lower())
        for kind in ("color", "bw"):
            shutil.copy(src / f"{p}_{kind}_bg.jpg", R.DUAL_BG_DIR / f"{kb.lower()}_{kind}_bg.jpg")
    master = json.loads(R.SPECS_PATH.read_text(encoding="utf-8"))
    mp = R.PILOT_DIR / "kb_70_plate_map.json"
    kb70 = json.loads(mp.read_text(encoding="utf-8")) if mp.exists() else {}
    res = R.process_kb_chunk([int(k.split("_")[1]) for k in kbs], master, kb70, R.harvest_generated_plates())
    (HERE / "report.json").write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
    for r in res:
        print(r["kb_id"], r["v3_score"], "PASS" if r["v3_pass"] else "FAIL", r["failed_gates"])

if __name__ == "__main__":
    main()
