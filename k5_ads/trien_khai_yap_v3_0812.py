#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Triển khai Nhóm N4 (Tệp ấm Fanpage + HV Online tại Hà Nội · 120.000đ/ngày) cho Video YAP V3 (4p34s)
theo phán quyết Vòng 2 (Gemini x Quân 3 · 08/12/2026). KHÔNG ĐỤNG TỚI N1, N2, N3 ĐANG CHẠY.

Cách dùng:
  python3 trien_khai_yap_v3_0812.py --dry
  python3 trien_khai_yap_v3_0812.py ap-dung [--activate] [--cold-fallback] [--copy sau|gon] [--opt-toi-uu] [--opt-hoan-tien] [--opt-giu-cho]
  python3 trien_khai_yap_v3_0812.py hoan-tac
"""
from __future__ import annotations

import argparse
import asyncio
import base64
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402

STATE_FILE = HERE / "state_n4_yap_v3_0812.json"
ACC = "act_1165709932387415"
CAMPAIGN_ID = "120252834436340283"
PIXEL_ID = "1308452894697686"
PAGE_ID = "839755019212216"
LANDING_URL = "https://offline.fedu.vn/"

ADSET_NAME = "viet_k5_V4_warm_yapv3_120k_px1308"
DAILY_BUDGET = "120000"
AD_NAME = "K5_08_yap_v3_kb_88_5050"  # Chứa 'kb_88' để offline.fedu.vn tự bật đúng H1 AI cá nhân hóa
TITLE = "Video AI dựng vẫn đúng là mình"
LINK_DESC = "Long Biên, Hà Nội · CN 20/12 và 27/12 · 5 triệu"

VIDEO_PATH = Path("/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/_work/v3_hub/r2_ready/K5_Ban2_QuangCao_FullBroll_V3_60fps.mp4")
POSTER_PATH = Path("/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/_work/v3_hub/r2_ready/poster_ban2_v3_5050.jpg")

WARM_AUDIENCES = [
    {"id": "120250312923210437", "name": "Vietnd - Tương tác page 30 ngày - 90 ngày"},
    {"id": "120251308976830437", "name": "vietnd - tt page - 30days"},
    {"id": "120252635542830437", "name": "vietnd - Học viên Online 180 ngày (Pixel NDV)"},
]
EXCLUDED_AUDIENCES = [
    {"id": "120245052124480437"},
    {"id": "120251674201300437"},
]


def build_copy(kind: str, opt_toi_uu: bool, opt_hoan_tien: bool, opt_giu_cho: bool) -> str:
    verb = "tối ưu trước" if opt_toi_uu else "chỉnh trước"
    refund = "\nHọc hết buổi sáng thấy không đáng tiền, báo mình trước 12h trưa, mình hoàn đủ." if opt_hoan_tien else ""
    cta_prefix = "Giữ chỗ trước, chưa cần chuyển khoản: " if opt_giu_cho else ("Đăng ký: " if kind == "sau" else "")
    if kind == "gon":
        return (
            "Dùng mẫu AI tải trên mạng, video ra nhanh nhưng mang chất của người làm mẫu.\n"
            "Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
            f"Phần AI dựng được {verb} theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n"
            "Cuối buổi cầm về video hoàn chỉnh đầu tiên.\n"
            "Tuần sau tự quay, tự ra video ở nhà.\n"
            "Chiều Chủ nhật 27/12 gặp lại, mình ngồi từ 14h, sửa cùng anh chị đến khi bài đăng được, không đặt giờ về."
            f"{refund}\n{cta_prefix}{LANDING_URL}"
        )
    return (
        "Dùng mẫu AI tải trên mạng, video ra nhanh nhưng mang chất của người làm mẫu.\n"
        "Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
        f"Phần AI dựng được {verb} theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n"
        "Những gì anh chị kể về nghề và cảnh quay ở chỗ làm đều được giữ lại.\n"
        "Bài sau vì thế sát việc hơn bài trước.\n\n"
        "Người chưa quen đứng trước máy vẫn có video đăng được, chưa cần lộ mặt.\n"
        "Đến lúc quen, anh chị nói một mạch không cần kịch bản, như đang nói chuyện với khách.\n\n"
        "Cuối ngày Chủ nhật 20/12, anh chị cầm về video hoàn chỉnh đầu tiên.\n"
        "Tuần sau đó anh chị tự quay, tự ra video ở nhà, không phải chờ ai dựng hộ.\n"
        "Bài nào chưa ưng thì mang theo.\n"
        "Chiều Chủ nhật 27/12 gặp lại, mình ngồi từ 14h, sửa cùng anh chị đến khi bài đăng được, không đặt giờ về.\n"
        f"Đã có duyên gặp nhau thì đồng hành cùng nhau.{refund}\n\n"
        f"{cta_prefix}{LANDING_URL}"
    )


def build_targeting(cold_fallback: bool) -> dict:
    base = {
        "age_min": 25,
        "age_max": 65,
        "geo_locations": {
            "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "radius": 45}],
            "location_types": ["home", "recent"],
        },
        "excluded_custom_audiences": EXCLUDED_AUDIENCES,
    }
    if cold_fallback:
        base["targeting_automation"] = {"advantage_audience": 1, "individual_setting": {"geo": 0}}
    else:
        base["custom_audiences"] = [{"id": x["id"]} for x in WARM_AUDIENCES]
        base["targeting_automation"] = {"advantage_audience": 0}
        base["targeting_relaxation_types"] = {"custom_audience": 0, "lookalike": 0}
    return base


async def execute_meta(args: argparse.Namespace, msg: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}
    cookies, _ = MK.load_fb_cookies(force_refresh=False)
    if not cookies:
        raise SystemExit("Không tìm thấy cookie Facebook trên Chrome.")

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await MK._open_session_and_auth(br, cookies)
        if not auth or not auth.get("tok") or page is None or ctx is None:
            await br.close()
            raise SystemExit(f"Lỗi xác thực Meta: {auth}")

        async def api(method: str, ep: str, body: dict | None = None) -> dict:
            res = await page.evaluate(
                """async ({ep, method, body, tok, dtsg}) => {
                    const url = "https://adsmanager-graph.facebook.com/v21.0/" + ep.replace(/^\\//, "");
                    if (method === "GET") {
                        const s = url.includes("?") ? "&" : "?";
                        return await (await fetch(url + s + "access_token=" + encodeURIComponent(tok), {credentials: "include"})).json();
                    }
                    const fd = new URLSearchParams();
                    fd.set("access_token", tok);
                    if (dtsg) fd.set("fb_dtsg", dtsg);
                    for (const [k, v] of Object.entries(body || {})) fd.set(k, typeof v === "string" ? v : JSON.stringify(v));
                    return await (await fetch(url, {method: "POST", credentials: "include", body: fd})).json();
                }""",
                {"ep": ep, "method": method, "body": body, "tok": auth["tok"], "dtsg": auth["dtsg"]},
            )
            if "error" in res:
                raise RuntimeError(f"Graph API error [{method} {ep}]: {json.dumps(res['error'], ensure_ascii=False)}")
            return res

        if args.mode == "hoan-tac":
            for k in ("ad_id", "adset_id"):
                if st.get(k):
                    print("Đã PAUSED", k, st[k], await api("POST", st[k], {"status": "PAUSED"}))
            await br.close()
            return

        if not st.get("image_hash"):
            b64 = base64.b64encode(POSTER_PATH.read_bytes()).decode()
            img_res = await api("POST", f"{ACC}/adimages", {"bytes": b64, "name": POSTER_PATH.name})
            st["image_hash"] = next(iter(img_res["images"].values()))["hash"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        if not st.get("video_id"):
            r = await ctx.request.post(
                f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                timeout=900000,
                multipart={
                    "access_token": auth["tok"],
                    "title": AD_NAME,
                    "source": {"name": VIDEO_PATH.name, "mimeType": "video/mp4", "buffer": VIDEO_PATH.read_bytes()},
                },
            )
            st["video_id"] = (await r.json())["id"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        target_status = "ACTIVE" if args.activate else "PAUSED"
        if not st.get("adset_id"):
            res_as = await api("POST", f"{ACC}/adsets", {
                "name": ADSET_NAME,
                "campaign_id": CAMPAIGN_ID,
                "daily_budget": DAILY_BUDGET,
                "billing_event": "IMPRESSIONS",
                "optimization_goal": "OFFSITE_CONVERSIONS",
                "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": "PURCHASE"},
                "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                "targeting": build_targeting(args.cold_fallback),
                "status": "PAUSED",
            })
            st["adset_id"] = res_as["id"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        if not st.get("creative_id"):
            res_cr = await api("POST", f"{ACC}/adcreatives", {
                "name": f"Cr_{AD_NAME}_0812",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": st["video_id"],
                        "image_hash": st["image_hash"],
                        "title": TITLE,
                        "link_description": LINK_DESC,
                        "message": msg,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={AD_NAME}",
            })
            st["creative_id"] = res_cr["id"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        if not st.get("ad_id"):
            res_ad = await api("POST", f"{ACC}/ads", {
                "name": AD_NAME,
                "adset_id": st["adset_id"],
                "creative": {"creative_id": st["creative_id"]},
                "status": "PAUSED",
            })
            st["ad_id"] = res_ad["id"]

        if target_status == "ACTIVE":
            await api("POST", st["ad_id"], {"status": "ACTIVE"})
            await api("POST", st["adset_id"], {"status": "ACTIVE"})
        st["status"] = target_status
        STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")
        await br.close()
        print(f"[DONE] N4 {target_status}:", json.dumps(st, ensure_ascii=False))


def main() -> None:
    ap = argparse.ArgumentParser(description="Triển khai N4 Video YAP V3 (mặc định --dry 100% an toàn)")
    ap.add_argument("mode", nargs="?", default="dry", choices=["dry", "ap-dung", "hoan-tac"])
    ap.add_argument("--dry", action="store_true", help="Chạy kiểm tra an toàn, không gọi Meta API")
    ap.add_argument("--copy", default="sau", choices=["sau", "gon"], help="Bản chữ: sau (186 từ) | gon (94 từ)")
    ap.add_argument("--activate", action="store_true", help="Bật ACTIVE ngay sau khi tạo (mặc định tạo ở trạng thái PAUSED)")
    ap.add_argument("--cold-fallback", action="store_true", help="Chuyển sang tệp lạnh Hà Nội nếu tệp ấm lọc Hà Nội < 1.000 người")
    ap.add_argument("--opt-toi-uu", action="store_true", help="Đổi 'chỉnh trước' -> 'tối ưu trước' (nguyên văn L40)")
    ap.add_argument("--opt-hoan-tien", action="store_true", help="Thêm dòng cam kết hoàn tiền trước 12h trưa")
    ap.add_argument("--opt-giu-cho", action="store_true", help="Thêm cụm 'Giữ chỗ trước, chưa cần chuyển khoản'")
    args = ap.parse_args()

    msg = build_copy(args.copy, args.opt_toi_uu, args.opt_hoan_tien, args.opt_giu_cho)
    words = len(msg.split())
    if args.dry or args.mode == "dry":
        plan = {
            "dry_run": True,
            "touch_existing_N1_N2_N3": False,
            "billing_note": "Tài khoản trả sau (is_prepay_account=false) · Dư nợ chờ trích VISA *9431: 285.544đ · Giữ hạn mức thẻ >= 4,3 triệu",
            "adset": {
                "name": ADSET_NAME,
                "campaign_id": CAMPAIGN_ID,
                "daily_budget_vnd": int(DAILY_BUDGET),
                "pixel_id": PIXEL_ID,
                "custom_event_type": "PURCHASE",
                "initial_status": "ACTIVE" if args.activate else "PAUSED",
                "targeting": build_targeting(args.cold_fallback),
            },
            "creative": {
                "ad_name": AD_NAME,
                "utm_content": AD_NAME,
                "landing_h1_matched": "Dựng video bằng AI giờ ai cũng làm được, nên video dần giống nhau. Học trực tiếp 1 ngày ở Long Biên, Hà Nội.",
                "video_file": str(VIDEO_PATH),
                "video_exists": VIDEO_PATH.exists(),
                "video_size_mb": round(VIDEO_PATH.stat().st_size / (1024 * 1024), 1) if VIDEO_PATH.exists() else 0,
                "poster_file": str(POSTER_PATH),
                "title": TITLE,
                "link_description": LINK_DESC,
                "copy_variant": args.copy,
                "word_count": words,
                "first_135_chars": msg.replace("\n", " ")[:135],
            },
        }
        print(json.dumps(plan, ensure_ascii=False, indent=2))
        return

    asyncio.run(execute_meta(args, msg))


if __name__ == "__main__":
    main()
