#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Triển khai cấu hình chốt K5 YAP14 350.000đ/ngày (11/12/2026 · Em ⇄ Quân 2):
- Upload K5_YAP14_Ban2_Ads_60fps_1112.mp4 + poster_1s1.jpg, tạo 1 AdCreative dùng chung.
- Mở N6-Ấm (50k/ngày · REACH · chỉ Facebook News Feed · end_time 17/12 23:59).
- Mở N7-Lạnh (50k/ngày · OFFSITE_CONVERSIONS PURCHASE px1308 · chỉ Facebook News Feed).
- Tạm dừng N3 (120253020274680283).
- Cập nhật N2 (150k) và N5-Video (100k) sang chỉ Facebook News Feed (tháo Reels/Stories/AN/Instream).
Hỗ trợ: ap-dung | hoan-tac
"""
from __future__ import annotations

import asyncio
import json
import sys
import unicodedata
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402

ACC = "act_1165709932387415"
ACC_NUM = "1165709932387415"
CAMPAIGN_ID = "120252834436340283"
PAGE_ID = "839755019212216"
PIXEL_ID = "1308452894697686"
LANDING_URL = "https://offline.fedu.vn/"

ADSET_N2 = "120253020272860283"
ADSET_N5V = "120253036452970283"
ADSET_N3 = "120253020274680283"

WARM_IDS = ["120250312923210437", "120251308976830437", "120252635542830437"]
BASE_EXCL_IDS = ["120245052124480437", "120251674201300437", "120251275186560437"]

VIDEO_PATH = HERE / "vids" / "K5_YAP14_Ban2_Ads_60fps_1112.mp4"
STATE_FILE = HERE / "state_yap14_350k_1112.json"
BEFORE_FILE = Path("/Users/vietmac/.gemini/antigravity/brain/b75468b9-c472-4c99-815e-7d0f3a116d46/scratch/meta_adsets_before_1112.json")

TITLE = unicodedata.normalize("NFC", "Lên hình giống mình ngoài đời")
LINK_DESC = unicodedata.normalize("NFC", "Trực tiếp · Long Biên, HN · CN 20/12 · 5 triệu")
URL_TAGS = "utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=k5_yap14_ban2_v32&utm_id={{ad.id}}"

MESSAGE = unicodedata.normalize(
    "NFC",
    "Ngại người quen xem video mình quay? Lớp trực tiếp Long Biên, Hà Nội, CN 20/12, học phí 5 triệu.\n\n"
    "Những ngày đầu làm video, mình cũng sợ người quen đi qua nghĩ mình chèo kéo. Sau mới hiểu: người quen không chê mình quay. Họ ngượng hộ khi thấy mình trên video đọc thuộc lòng, khác hẳn mình ngoài đời.\n\n"
    "Lớp dành cho anh chị đi dạy, làm dịch vụ, làm spa, bán chính sản phẩm của mình. Chủ nhật 20/12, anh chị nói trước điện thoại đúng những câu khách hay hỏi, bằng giọng của mình. Phần cắt chỗ vấp, ghép cảnh, lên chữ đã có máy lo, anh chị chỉ tập trung vào nội dung. Cuối ngày có bài đầu tiên mang về.\n\n"
    "Một tuần sau anh chị tự quay ở nhà. Chiều Chủ nhật 27/12 từ 14h gặp lại ở lớp để sửa bài, hỏi đủ mới về.\n\n"
    "Học phí 5 triệu, đi nhóm 2 người 4,5 triệu/người. Giữ chỗ chưa cần chuyển khoản, chốt suất cọc 1 triệu. Học hết buổi sáng thấy không đáng thì về, bên mình hoàn đủ tiền đã đóng. Lớp tối đa 35 người.\n\n"
    "Bấm Đăng ký để lại số, bên mình gọi Zalo xem lớp có hợp nghề của anh chị không.",
)


def save_st(st: dict) -> None:
    STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")


async def run(mode: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}
    before = json.loads(BEFORE_FILE.read_text(encoding="utf-8"))
    cookies, _ = MK.load_fb_cookies(force_refresh=False)

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await MK._open_session_and_auth(br, cookies)
        if not auth or not auth.get("tok") or page is None or ctx is None:
            await br.close()
            raise SystemExit(f"Lỗi xác thực Meta: {auth}")

        async def api(method: str, ep: str, body: dict | None = None, allow_err: bool = False) -> dict:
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
            if "error" in res and not allow_err:
                raise RuntimeError(f"Graph API [{method} {ep}]: {json.dumps(res['error'], ensure_ascii=False)}")
            return res

        if mode == "hoan-tac":
            for k in ("adset_n6_id", "adset_n7_id"):
                if st.get(k):
                    print("PAUSE", k, await api("POST", st[k], {"status": "PAUSED"}, allow_err=True))
            print("RESTORE N3 ACTIVE:", await api("POST", ADSET_N3, {"status": "ACTIVE"}, allow_err=True))
            print("RESTORE N2 TARGETING:", await api("POST", ADSET_N2, {"targeting": before["n2"]["targeting"]}, allow_err=True))
            print("RESTORE N5V TARGETING:", await api("POST", ADSET_N5V, {"targeting": before["n5v"]["targeting"]}, allow_err=True))
            await br.close()
            return

        # 1. Thử tạo 2 tệp Pixel 1308 qua internal Ads Manager Graph endpoint (có fb_dtsg)
        for key_id, aname, ev_name in [("aud_vaoweb_id", "K5_VaoWeb_30d", "PageView"), ("aud_dadangky_id", "K5_DaDangKy_30d", "Purchase")]:
            if not st.get(key_id):
                rule = {"inclusions": {"operator": "or", "rules": [{"event_sources": [{"type": "pixel", "id": int(PIXEL_ID)}], "retention_seconds": 2592000, "filter": {"operator": "and", "filters": [{"field": "event", "operator": "eq", "value": ev_name}]}}]}}
                r_aud = await api("POST", f"{ACC}/customaudiences", {"name": aname, "rule": rule, "prefill": True}, allow_err=True)
                if "id" in r_aud:
                    st[key_id] = r_aud["id"]
                    save_st(st)
                    print(f"[+] Created audience {aname} -> {r_aud['id']}", flush=True)
                else:
                    st[f"{key_id}_note"] = r_aud.get("error", {}).get("message", "skipped")
                    print(f"[!] Skip {aname}: {st[f'{key_id}_note']}", flush=True)

        # 2. Upload Video YAP14 Ban 2 (118 MB)
        if not st.get("video_id"):
            mb = round(VIDEO_PATH.stat().st_size / 1048576, 2)
            print(f"[*] Uploading {VIDEO_PATH.name} ({mb} MiB)...", flush=True)
            r = await ctx.request.post(
                f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                timeout=600000,
                multipart={
                    "access_token": auth["tok"],
                    "title": "K5_YAP14_Ban2_NgaiNguoiQuen_60fps_1112",
                    "source": {"name": VIDEO_PATH.name, "mimeType": "video/mp4", "buffer": VIDEO_PATH.read_bytes()},
                },
            )
            rj = await r.json()
            if "id" not in rj:
                await br.close()
                raise RuntimeError(f"Upload video lỗi: {rj}")
            st["video_id"] = rj["id"]
            save_st(st)
            print(f"[+] Uploaded video_id={st['video_id']}", flush=True)

        for i in range(35):
            v_inf = await api("GET", f"{st['video_id']}?fields=status")
            v_st = ((v_inf.get("status") or {}).get("video_status") or "").lower()
            print(f"  [wait video {i+1}/35] status={v_st}", flush=True)
            if v_st == "ready":
                break
            await page.wait_for_timeout(4000)

        # 3. Tạo 1 AdCreative dùng chung cho cả N6-Ấm và N7-Lạnh
        if not st.get("creative_id"):
            cr = await api("POST", f"{ACC}/adcreatives", {
                "name": "Cr_k5_yap14_ban2_v32_1112",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": st["video_id"],
                        "image_hash": st["poster_hash"],
                        "title": TITLE,
                        "link_description": LINK_DESC,
                        "message": MESSAGE,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": URL_TAGS,
            })
            st["creative_id"] = cr["id"]
            save_st(st)
            print(f"[+] Created shared creative_id={st['creative_id']}", flush=True)

        warm_inc = [{"id": x} for x in WARM_IDS] + ([{"id": st["aud_vaoweb_id"]}] if st.get("aud_vaoweb_id") else [])
        base_exc = [{"id": x} for x in BASE_EXCL_IDS] + ([{"id": st["aud_dadangky_id"]}] if st.get("aud_dadangky_id") else [])
        cold_exc = [{"id": x} for x in WARM_IDS] + base_exc
        hn_geo = {"cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "name": "Hanoi", "radius": 40, "region": "Hanoi", "region_id": "3983"}], "location_types": ["frequently_in", "home", "recent"]}

        # 4. Tạo N6-Ấm (REACH · 50k · chỉ Facebook Feed · end_time 17/12 23:59) & N7-Lạnh (PURCHASE · 50k · chỉ Facebook Feed)
        if not st.get("adset_n6_id"):
            n6 = await api("POST", f"{ACC}/adsets", {
                "name": "viet_k5_V4_N6_am_yap14_reach_50k_px1308",
                "campaign_id": CAMPAIGN_ID,
                "daily_budget": 50000,
                "billing_event": "IMPRESSIONS",
                "optimization_goal": "REACH",
                "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                "end_time": "2026-12-17T23:59:00+0700",
                "targeting": {"age_min": 25, "age_max": 65, "geo_locations": hn_geo, "custom_audiences": warm_inc, "excluded_custom_audiences": base_exc, "publisher_platforms": ["facebook"], "facebook_positions": ["feed"], "device_platforms": ["mobile", "desktop"], "targeting_automation": {"advantage_audience": 0}, "targeting_relaxation_types": {"lookalike": 0, "custom_audience": 0}},
                "status": "PAUSED",
            })
            st["adset_n6_id"] = n6["id"]
            save_st(st)
            print(f"[+] Created N6-Am -> {st['adset_n6_id']}", flush=True)

        if not st.get("ad_n6_id"):
            ad6 = await api("POST", f"{ACC}/ads", {"name": "k5_n6_am_yap14_ban2_1112", "adset_id": st["adset_n6_id"], "creative": {"creative_id": st["creative_id"]}, "status": "ACTIVE"})
            st["ad_n6_id"] = ad6["id"]
            save_st(st)

        if not st.get("adset_n7_id"):
            n7 = await api("POST", f"{ACC}/adsets", {
                "name": "viet_k5_V4_N7_lanh_yap14_feed_50k_px1308",
                "campaign_id": CAMPAIGN_ID,
                "daily_budget": 50000,
                "billing_event": "IMPRESSIONS",
                "optimization_goal": "OFFSITE_CONVERSIONS",
                "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": "PURCHASE"},
                "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                "destination_type": "WEBSITE",
                "targeting": {"age_min": 25, "age_max": 65, "geo_locations": hn_geo, "excluded_custom_audiences": cold_exc, "publisher_platforms": ["facebook"], "facebook_positions": ["feed"], "device_platforms": ["mobile", "desktop"], "targeting_automation": {"advantage_audience": 1, "individual_setting": {"geo": 0}}},
                "status": "PAUSED",
            })
            st["adset_n7_id"] = n7["id"]
            save_st(st)
            print(f"[+] Created N7-Lanh -> {st['adset_n7_id']}", flush=True)

        if not st.get("ad_n7_id"):
            ad7 = await api("POST", f"{ACC}/ads", {"name": "k5_n7_lanh_yap14_ban2_1112", "adset_id": st["adset_n7_id"], "creative": {"creative_id": st["creative_id"]}, "status": "ACTIVE"})
            st["ad_n7_id"] = ad7["id"]
            save_st(st)

        # 5. Bật ACTIVE N6 + N7, PAUSE N3, và khóa N2 + N5-Video về chỉ Facebook News Feed
        await api("POST", st["adset_n6_id"], {"status": "ACTIVE"})
        await api("POST", st["adset_n7_id"], {"status": "ACTIVE"})
        await api("POST", ADSET_N3, {"status": "PAUSED"})

        for key_b, as_id in [("n2", ADSET_N2), ("n5v", ADSET_N5V)]:
            tgt = dict(before[key_b]["targeting"])
            tgt["publisher_platforms"] = ["facebook"]
            tgt["facebook_positions"] = ["feed"]
            tgt["device_platforms"] = ["mobile", "desktop"]
            for rm_k in ("instagram_positions", "audience_network_positions", "messenger_positions", "threads_positions"):
                tgt.pop(rm_k, None)
            await api("POST", as_id, {"targeting": tgt})
            print(f"[+] Locked {key_b} ({as_id}) -> Facebook News Feed only", flush=True)

        st["completed_live"] = True
        save_st(st)
        await br.close()
        print("=== TRIỂN KHAI HOÀN TẤT ===")
        print(json.dumps(st, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    asyncio.run(run(sys.argv[1] if len(sys.argv) > 1 else "ap-dung"))
