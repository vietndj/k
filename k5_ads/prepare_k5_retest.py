#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
prepare_k5_retest.py — Đóng gói & chuẩn bị chiến dịch test lại các Video thắng từ K4 (Mỗi video 1 nhóm riêng 100k/ngày).
Tuân thủ Ranh Giới Đỏ số 1:
  - Mặc định chạy --dry: kiểm tra file video, kiểm chứng Whisper riêng từng file (verify_all_4_v2.json), KHÔNG tạo trên Meta.
  - Chỉ thực thi tạo PAUSED khi anh Việt duyệt rõ ràng kèm --execute-approved.
  - Khi kích hoạt (--activate-wave1 --execute-approved), đồng thời tạm dừng 2 video cũ + 6 ảnh lẻ trong Nhóm A để giữ riêng Reel 50s.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SPEC_FILE = HERE / "k5_test_spec.json"
VERIFY_ALL_V2_FILE = HERE / "vids" / "verify_all_4_v2.json"
VERIFY_FALLBACK_FILE = HERE / "vids" / "verify_vid08_vid06_v2.json"
META_K5_SCRIPT = HERE / "meta_k5.py"
PYTHON_BIN = sys.executable or "/Library/Frameworks/Python.framework/Versions/3.14/bin/python3"

HANOI_TARGETING = {
    "age_min": 28,
    "age_max": 58,
    "geo_locations": {
        "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "name": "Hanoi", "radius": 80, "region": "Hanoi", "region_id": "3983"}],
        "location_types": ["home", "recent"],
    },
    "targeting_automation": {"advantage_audience": 1, "individual_setting": {"geo": 0}},
}


def check_video_ready(vpath_str: str, existing_vid_id: str | None = None) -> dict:
    p = Path(vpath_str)
    exists = p.exists()
    size_mb = round(p.stat().st_size / (1024 * 1024), 1) if exists else 0.0
    whisper_clean = False
    warn_msg = ""
    if existing_vid_id and "_v2" in p.name:
        warn_msg = f"CẢNH BÁO: đang gắn existing_video_id={existing_vid_id} nên sẽ bỏ qua upload bản {p.name}!"

    for vf in (VERIFY_ALL_V2_FILE, VERIFY_FALLBACK_FILE):
        if not vf.exists():
            continue
        vr = json.loads(vf.read_text(encoding="utf-8"))
        for item in vr.values():
            if isinstance(item, dict) and Path(item.get("path", "")).resolve() == p.resolve() and item.get("clean") is True:
                whisper_clean = True
                break
        if whisper_clean:
            break
    return {"exists": exists, "size_mb": size_mb, "whisper_clean": whisper_clean, "warning": warn_msg}


def run_prepare(wave: int = 1, execute_approved: bool = False, activate_wave1: bool = False) -> int:
    spec = json.loads(SPEC_FILE.read_text(encoding="utf-8"))
    today_iso = dt.date.today().isoformat()
    cutoff = spec["test_cutoff_date"]
    items = spec["wave_1_04_to_07_dec"] if wave == 1 else spec["wave_2_08_to_10_dec_backup"]
    kw = spec["keep_winner_adset"]
    pause_ids = list(kw.get("pause_starved_video_ad_ids_when_launching_wave1") or []) + list(kw.get("pause_image_ad_ids_when_launching_wave1") or [])

    print(f"=== GÓI CHUẨN BỊ TEST VIDEO K5 — ĐỢT {wave} ({'THỰC THI ĐÃ DUYỆT' if execute_approved else 'CHẾ ĐỘ CHẠY THỬ --dry · CHƯA TẠO TRÊN META'}) ===")
    print(f"• Chiến dịch đích: {spec['campaign_name']} ({spec['campaign_id']}) trên {spec['account_id']}")
    print(f"• Nhóm trụ cột A: {kw['name']} ({kw['daily_budget_vnd']:,}đ/ngày — chỉ giữ {kw['keep_active_ad_name']}, sẽ tạm dừng {len(pause_ids)} bài phụ khi kích hoạt Đợt 1)")
    print(f"• Cổng đóng mở test mới: {cutoff} | Sau 11/12 hạ tổng chi <= {spec.get('post_dec11_daily_cap_vnd', 370000):,}đ/ngày")

    if today_iso > cutoff and execute_approved:
        print(f"⛔ Đã quá ngày đóng cổng test ({cutoff}) -> từ chối mở nhóm test mới để bảo toàn 7–10 ngày chốt khách trước lớp 20/12.")
        return 1

    all_ready = True
    for it in items:
        chk = check_video_ready(it["video_file"], it.get("existing_video_id"))
        if not (chk["exists"] and chk["whisper_clean"]) or chk["warning"]:
            all_ready = False
        print(f"\n[{it['slot']}] Nhóm mới: {it['adset_name']} · {it['daily_budget_vnd']:,}đ/ngày · Pixel {spec['pixel_id']} (PURCHASE)")
        print(f"  - Bài QC: {it['ad_name']} | utm_content={it['utm_content']} | upload_new={it.get('existing_video_id') is None}")
        print(f"  - File video: {it['video_file']} ({chk['size_mb']} MB | Tồn tại={chk['exists']} | Whisper riêng sạch={chk['whisper_clean']})")
        if chk["warning"]:
            print(f"  - ⚠️ {chk['warning']}")
        print(f"  - Bằng chứng lịch sử: {it['k4_proof']}")

    tot_daily = kw["daily_budget_vnd"] + sum(x["daily_budget_vnd"] for x in items)
    print(f"\n• Tổng ngân sách ngày Đợt {wave}: {tot_daily:,}đ/ngày (7 ngày ≈ {tot_daily * 7:,}đ, sau 11/12 giữ <= {spec.get('post_dec11_daily_cap_vnd', 370000):,}đ/ngày dưới trần 7.500.000đ).")

    if not execute_approved:
        print("\n⏸️ ĐANG DỪNG Ở BẢN CHẠY THỬ TRÊN MÁY (Tuân thủ Ranh Giới Đỏ số 1). Khi anh Việt duyệt, chạy kèm --execute-approved.")
        return 0 if all_ready else 1

    if not all_ready:
        print("⛔ Chưa đủ điều kiện video sạch hoặc còn cảnh báo trùng ID -> hủy thực thi.")
        return 1

    acc = spec["account_id"]
    target_status = "ACTIVE" if (activate_wave1 and wave == 1) else "PAUSED"
    for it in items:
        vid_id = it.get("existing_video_id")
        if not vid_id:
            up = subprocess.run([PYTHON_BIN, str(META_K5_SCRIPT), "upload_video", it["video_file"], it["ad_name"]], capture_output=True, text=True, timeout=600, check=True)
            vid_id = json.loads(up.stdout)["id"]
        adset_body = {
            "name": it["adset_name"], "campaign_id": spec["campaign_id"], "daily_budget": str(it["daily_budget_vnd"]),
            "billing_event": "IMPRESSIONS", "optimization_goal": "OFFSITE_CONVERSIONS", "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
            "promoted_object": {"pixel_id": spec["pixel_id"], "custom_event_type": "PURCHASE"},
            "targeting": HANOI_TARGETING, "status": target_status,
        }
        r_as = subprocess.run([PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", f"{acc}/adsets", json.dumps(adset_body, ensure_ascii=False)], capture_output=True, text=True, timeout=120, check=True)
        new_as_id = json.loads(r_as.stdout)["id"]
        vdata = {"video_id": vid_id, "title": it["title"], "message": it["message"], "call_to_action": {"type": "SIGN_UP", "value": {"link": spec["landing_url"]}}}
        if it.get("image_hash"):
            vdata["image_hash"] = it["image_hash"]
        cr_body = {
            "name": f"Cr_{it['ad_name']}", "object_story_spec": {"page_id": spec["page_id"], "video_data": vdata},
            "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={it['utm_content']}",
        }
        r_cr = subprocess.run([PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", f"{acc}/adcreatives", json.dumps(cr_body, ensure_ascii=False)], capture_output=True, text=True, timeout=120, check=True)
        new_cr_id = json.loads(r_cr.stdout)["id"]
        ad_body = {"name": it["ad_name"], "adset_id": new_as_id, "creative": {"creative_id": new_cr_id}, "status": target_status}
        r_ad = subprocess.run([PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", f"{new_as_id}/ads", json.dumps(ad_body, ensure_ascii=False)], capture_output=True, text=True, timeout=120, check=True)
        print(f"✅ Đã tạo {target_status} {it['adset_name']} ({new_as_id}) -> Ad {json.loads(r_ad.stdout).get('id')}")

    if activate_wave1 and wave == 1:
        for pid in pause_ids:
            subprocess.run([PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", pid, json.dumps({"status": "PAUSED"})], capture_output=True, text=True, timeout=60, check=True)
            print(f"⏸️ Đã tạm dừng bài phụ {pid} trong Nhóm A để dồn tiền cho Reel 50s.")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--wave", type=int, default=1, choices=[1, 2])
    ap.add_argument("--dry", action="store_true", default=True)
    ap.add_argument("--activate-wave1", action="store_true", help="Bật ACTIVE Đợt 1 kèm pause 8 bài phụ trong Nhóm A")
    ap.add_argument("--execute-approved", action="store_true", help="Chỉ dùng khi anh Việt đã gật đầu duyệt tạo trên Meta")
    args = ap.parse_args()
    raise SystemExit(run_prepare(wave=args.wave, execute_approved=args.execute_approved, activate_wave1=args.activate_wave1))
