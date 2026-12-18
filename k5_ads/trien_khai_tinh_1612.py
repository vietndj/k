#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
trien_khai_tinh_1612.py — Triển khai phương án quảng cáo K5 mở vùng tỉnh (16/12/2026 20:30, anh Việt duyệt "làm đi"):
1. Nhóm ấm N6 (120253085128180283): Mở geo sang 15 tỉnh <= 3h về Long Biên, nâng daily_budget 50k -> 70k, giữ end_time 21:00 18/12.
2. Nhóm lạnh mới N8 (viet_k5_V4_N8_tinh_hanhlang_200k_1612): Ghim 8 tỉnh hành lang cao tốc, loại trừ Hà Nội + 40km & tệp ấm/đã mua,
   daily_budget 200k, tự tắt cứng 14:00 18/12, Pixel 1308 OFFSITE_CONVERSIONS, chạy 2 bài K5_08 (Sân cỏ 50s) & K5_09 (Video 07) chữ tỉnh (bỏ câu 27/12).
Hoàn tác 1 chạm:
  /Library/Frameworks/Python.framework/Versions/3.14/bin/python3 /Users/vietmac/Documents/CODE/k/k5_ads/trien_khai_tinh_1612.py hoan-tac
"""
from __future__ import annotations
import json, pathlib, subprocess, sys, unicodedata

HERE = pathlib.Path(__file__).resolve().parent
PY = "/Library/Frameworks/Python.framework/Versions/3.14/bin/python3"
STATE_FILE = HERE / "state_tinh_1612.json"
BACKUP_FILE = pathlib.Path("/Users/vietmac/Documents/CODE/Quản gia/backups/k5_n6_before_tinh_1612.json")

ACC = "act_1165709932387415"
CAMP_ID = "120252834436340283"
N6_ID = "120253085128180283"
PAGE_ID = "839755019212216"
PIXEL_ID = "1308452894697686"
LANDING_URL = "https://offline.fedu.vn/"

REGIONS_15_N6 = [
    {"key": k} for k in (
        "3983", "3968", "4150", "4146", "4147", "3961", "4148",
        "3972", "4149", "3997", "3999", "3971", "4153", "3982", "4156"
    )
]
REGIONS_8_N8 = [
    {"key": k} for k in ("3968", "4150", "4146", "3972", "4149", "3999", "3971", "4153")
]

EXCLUDED_AUDIENCES_N8 = [
    {"id": "120245052124480437"},
    {"id": "120251275186560437"},
    {"id": "120251674201300437"},
    {"id": "120250312923210437"},
    {"id": "120251308976830437"},
    {"id": "120252635542830437"},
]

ADS_SPEC = [
    {
        "ad_name": "K5_08_tinh_sanco_50s_1612",
        "video_id": "4588309171410994",
        "image_hash": "7c272db98ca7bc1b6c14289f610f5c9b",
        "title": "Lớp CN 20/12 ở Long Biên · sáng đi tối về",
        "desc": "Khoảng 15 người · đi 2 người, người thứ hai 4,5 triệu",
        "msg": (
            "Dựng video bằng AI giờ ai cũng làm được, nên video dần giống nhau.\n"
            "Lớp trực tiếp 1 ngày Chủ nhật 20/12 (9h–17h) ở Long Biên, Hà Nội, ngay đầu cao tốc đi Hải Phòng, Hạ Long. Sáng đi tối về, không cần ngủ lại.\n\n"
            "Muốn video ra đúng là của mình thì cảnh phải là mặt thật, giọng thật, việc thật ở chỗ làm. Nói vấp, nói lặp chỗ nào, máy lọc đi, giữ lại mạch nói tự nhiên. "
            "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n\n"
            "Cuối ngày, anh chị cầm về video hoàn chỉnh đầu tiên để đăng. Cả tuần sau mình xem và sửa video cùng từng người qua điện thoại.\n\n"
            "Lớp khoảng 15 người, học phí 5 triệu (đi 2 người thì người thứ hai 4,5 triệu). Học hết buổi sáng thấy không hợp, mình hoàn đủ tiền. "
            "Chốt danh sách 21h thứ Sáu 18/12. Để lại số, mình gọi xác nhận chỗ: https://offline.fedu.vn/"
        ),
    },
    {
        "ad_name": "K5_09_tinh_vid07_1612",
        "video_id": "2261853881391666",
        "image_hash": "5ced0103f43942095cc72f5e0722425c",
        "title": "Câu khách hỏi, chỉ người tiếp khách mới nói đúng",
        "desc": "CN 20/12 ở Long Biên · sáng đi tối về",
        "msg": (
            "Mỗi tháng trả 15 đến 30 triệu thuê người quay dựng, video đẹp mà ít khách nhắn hỏi.\n\n"
            "Người quay giỏi lấy được hình. Còn khách hay hỏi gì, lăn tăn chỗ nào, chỉ người đứng bán mỗi ngày mới nói đúng. "
            "Ở lớp, anh chị tự quay bằng điện thoại, nói đúng những câu đó, ghép cùng cảnh làm việc thật. "
            "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình. Cuối ngày cầm về video hoàn chỉnh đầu tiên để đăng.\n\n"
            "Lớp trực tiếp 1 ngày Chủ nhật 20/12 (9h–17h) ở Long Biên, Hà Nội, ngay đầu cao tốc đi Hải Phòng, Hạ Long. Sáng đi tối về. "
            "Khoảng 15 người, học phí 5 triệu (đi 2 người thì người thứ hai 4,5 triệu). Học hết buổi sáng thấy không hợp, mình hoàn đủ tiền. "
            "Chốt danh sách 21h thứ Sáu 18/12. Để lại số, mình gọi xác nhận chỗ: https://offline.fedu.vn/"
        ),
    },
]


def call(method: str, ep: str, body: dict | None = None) -> dict:
    cmd = [PY, "meta_k5.py", "call", method, ep]
    if body is not None:
        cmd.append(json.dumps(body, ensure_ascii=False))
    r = subprocess.run(cmd, cwd=HERE, capture_output=True, text=True, timeout=180)
    idx = r.stdout.find("{")
    if idx < 0:
        raise RuntimeError(f"Không parse được JSON [{method} {ep}]: stdout={r.stdout} stderr={r.stderr}")
    d = json.loads(r.stdout[idx:])
    if "error" in d:
        raise RuntimeError(f"Lỗi Meta API [{method} {ep}]: {json.dumps(d['error'], ensure_ascii=False)}")
    return d


def save_state(st: dict) -> None:
    STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")


def main() -> None:
    mode = sys.argv[1] if len(sys.argv) > 1 else "chay"
    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}

    if mode == "hoan-tac":
        if not st.get("n6_before"):
            raise SystemExit("Chưa có state_tinh_1612.json để hoàn tác.")
        b = st["n6_before"]
        b_tgt = dict(b["targeting"])
        for _k in ("custom_audiences", "excluded_custom_audiences"):
            if _k in b_tgt:
                b_tgt[_k] = [{"id": x["id"]} for x in b_tgt[_k]]
        print("Khôi phục N6:", call("POST", N6_ID, {
            "daily_budget": int(b["daily_budget"]),
            "targeting": b_tgt,
            "status": b["status"],
            "end_time": b["end_time"],
        }))
        if st.get("n8_adset_id"):
            print("Tắt N8:", call("POST", st["n8_adset_id"], {"status": "PAUSED"}))
        print("[HOAN_TAC_OK]")
        return

    if not st.get("n6_before"):
        n6_cur = call("GET", f"{N6_ID}?fields=id,name,status,daily_budget,end_time,targeting")
        st["n6_before"] = n6_cur
        BACKUP_FILE.parent.mkdir(parents=True, exist_ok=True)
        BACKUP_FILE.write_text(json.dumps(n6_cur, ensure_ascii=False, indent=2), encoding="utf-8")
        save_state(st)

    # 1. Cập nhật nhóm ấm N6: mở 15 tỉnh + nâng 70k/ngày
    n6_tgt = dict(st["n6_before"]["targeting"])
    for _k in ("custom_audiences", "excluded_custom_audiences"):
        if _k in n6_tgt:
            n6_tgt[_k] = [{"id": x["id"]} for x in n6_tgt[_k]]
    n6_tgt["geo_locations"] = {"regions": REGIONS_15_N6, "location_types": ["home", "recent"]}
    r_n6 = call("POST", N6_ID, {"daily_budget": 70000, "targeting": n6_tgt, "status": "ACTIVE"})
    st["n6_updated"] = r_n6
    save_state(st)
    print("1. Cập nhật N6 thành công:", r_n6)

    # 2. Tạo nhóm lạnh tỉnh N8 (200k/ngày, tự tắt 14:00 18/12, loại trừ Hà Nội 40km)
    if not st.get("n8_adset_id"):
        n8_targeting = {
            "age_min": 25,
            "age_max": 65,
            "geo_locations": {"regions": REGIONS_8_N8, "location_types": ["home", "recent"]},
            "excluded_geo_locations": {
                "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "radius": 40}]
            },
            "excluded_custom_audiences": EXCLUDED_AUDIENCES_N8,
            "targeting_automation": {"advantage_audience": 1, "individual_setting": {"geo": 0}},
        }
        r_n8 = call("POST", f"{ACC}/adsets", {
            "name": "viet_k5_V4_N8_tinh_hanhlang_200k_1612",
            "campaign_id": CAMP_ID,
            "daily_budget": 200000,
            "end_time": "2026-12-18T14:00:00+0700",
            "billing_event": "IMPRESSIONS",
            "optimization_goal": "OFFSITE_CONVERSIONS",
            "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
            "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": "PURCHASE"},
            "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
            "targeting": n8_targeting,
            "status": "PAUSED",
        })
        st["n8_adset_id"] = r_n8["id"]
        save_state(st)
        print("2. Tạo AdSet N8 thành công:", st["n8_adset_id"])

    # 3. Tạo 2 AdCreatives + 2 Ads chữ tỉnh trong N8 rồi bật ACTIVE
    st.setdefault("n8_ads", {})
    px_track = [{"action.type": ["offsite_conversion"], "fb_pixel": [PIXEL_ID]}]
    for sp in ADS_SPEC:
        nm = sp["ad_name"]
        if nm in st["n8_ads"]:
            continue
        cr = call("POST", f"{ACC}/adcreatives", {
            "name": f"Cr_{nm}",
            "object_story_spec": {
                "page_id": PAGE_ID,
                "video_data": {
                    "video_id": sp["video_id"],
                    "image_hash": sp["image_hash"],
                    "title": unicodedata.normalize("NFC", sp["title"]),
                    "link_description": unicodedata.normalize("NFC", sp["desc"]),
                    "message": unicodedata.normalize("NFC", sp["msg"]),
                    "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                },
            },
            "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={nm}&utm_id={{{{ad.id}}}}",
        })
        ad = call("POST", f"{ACC}/ads", {
            "name": nm,
            "adset_id": st["n8_adset_id"],
            "creative": {"creative_id": cr["id"]},
            "tracking_specs": px_track,
            "status": "ACTIVE",
        })
        st["n8_ads"][nm] = {"creative_id": cr["id"], "ad_id": ad["id"]}
        save_state(st)
        print(f"3. Tạo & bật bài {nm}:", st["n8_ads"][nm])

    r_act = call("POST", st["n8_adset_id"], {"status": "ACTIVE"})
    st["n8_activated"] = r_act
    save_state(st)
    print("4. Bật ACTIVE nhóm N8:", r_act)


if __name__ == "__main__":
    main()
