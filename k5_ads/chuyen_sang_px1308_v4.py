#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Triển khai nguyên tử (1 phiên Playwright duy nhất) 3 nhóm quảng cáo K5 Bản V4
chạy trên Pixel chính chủ 1308452894697686 (BM VNCreative · tối ưu LEAD theo phán quyết Quân 3)
và tắt đồng thời 3 nhóm cũ _px479 (Pixel 479117096849432 của BM DeltaA).

Cách dùng:
  python3 chuyen_sang_px1308_v4.py --dry
  python3 chuyen_sang_px1308_v4.py ap-dung [LEAD|PURCHASE]
  python3 chuyen_sang_px1308_v4.py hoan-tac
"""
from __future__ import annotations

import asyncio
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402

STATE_FILE = HERE / "state_v4_px1308_0712.json"
ACC = "act_1165709932387415"
CAMPAIGN_ID = "120252834436340283"
PIXEL_ID = "1308452894697686"
PAGE_ID = "839755019212216"
LANDING_URL = "https://offline.fedu.vn/"
TITLE = "Học trực tiếp ở Hà Nội, Chủ nhật 20/12"
LINK_DESC = "Lớp ở Long Biên, học phí 5 triệu"

OLD_ACTIVE_ADSETS = [
    "120252874590030283",  # viet_k5_A_3video_300k_px479
    "120252999430400283",  # viet_k5_B2_vid05_batmaydo_100k_px479
    "120252999790040283",  # viet_k5_B3_yap03c_100k_px479
]

SLOTS = [
    {
        "slot": "N1",
        "adset_name": "viet_k5_V4_sanco_150k_px1308",
        "daily_budget": "150000",
        "ad_name": "K5_03_reel_san_co_50s",
        "utm_content": "K5_03_reel_san_co_50s",
        "video_id": "4588309171410994",
        "image_hash": "7c272db98ca7bc1b6c14289f610f5c9b",
        "message": (
            "Dựng video bằng AI giờ ai cũng làm được, nên video dần giống nhau.\n"
            "Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
            "Đoạn sân cỏ này quay xong là có bài ngay.\n"
            "Muốn video ra là của mình thì cần thêm hai thứ.\n\n"
            "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị.\n"
            "Video dựng xong nhìn vẫn ra là mình, không lẫn với ai.\n\n"
            "Cảnh trong video là mặt thật, giọng thật, việc thật ở chỗ làm.\n"
            "Khách nhìn thấy tận mắt thì mới tin.\n"
            "Vừa đi vừa tâm sự một mạch như đoạn sân cỏ này cũng thành bài.\n"
            "Nói vấp, nói lặp chỗ nào, máy lọc đi, giữ lại mạch nói tự nhiên.\n\n"
            "Cuối ngày học, anh chị có video hoàn chỉnh đầu tiên để đăng.\n"
            "Chiều Chủ nhật 27/12 gặp lại, mình ngồi từ 14h, sửa cùng anh chị đến khi bài đăng được, không đặt giờ về.\n"
            "Giữ chỗ trước, chưa cần chuyển khoản: https://offline.fedu.vn/"
        ),
    },
    {
        "slot": "N2",
        "adset_name": "viet_k5_V4_batmay_150k_px1308",
        "daily_budget": "150000",
        "ad_name": "K5_05_vid05_bat_may_do_solo",
        "utm_content": "K5_05_vid05_bat_may_do_solo",
        "video_id": "2250153702513368",
        "image_hash": "304df7a26892462e8c90c2254658c0a5",
        "message": (
            "Tư vấn khách hai tiếng không vấp, bật camera lên lại mất tự nhiên.\n"
            "Ở lớp trực tiếp tại Long Biên, Hà Nội, mình ngồi đối diện anh chị trước máy, sửa đúng chỗ này. Chủ nhật 20/12, học phí 5 triệu.\n\n"
            "Ngồi với khách thì có người hỏi, có người gật.\n"
            "Một mình trước máy, không ai đáp, nên không biết bắt đầu từ đâu.\n"
            "Nhờ AI viết lời thì đọc lên thành giọng phát thanh viên, chính mình nghe cũng ngượng.\n\n"
            "Trước ngày học, mình gọi điện nghe anh chị kể việc đang làm.\n"
            "Mấy câu anh chị vẫn nói với khách, mình nhặt sẵn.\n"
            "Lên lớp, vừa đi vừa tâm sự hay ngồi kể như với khách quen, nói một mạch không kịch bản.\n"
            "Nói vấp, nói lặp, ngập ngừng chỗ nào, máy lọc đi, giữ lại mạch nói tự nhiên.\n"
            "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n\n"
            "Cuối ngày học, anh chị có video hoàn chỉnh đầu tiên để đăng.\n"
            "Đích của lớp là video chính mình xem lại thấy ưng, gửi khách hay người nhà cũng không ngại.\n"
            "Chiều Chủ nhật 27/12 gặp lại, mình ngồi từ 14h, sửa cùng anh chị đến khi bài đăng được, không đặt giờ về.\n"
            "Giữ chỗ trước, chưa cần chuyển khoản: https://offline.fedu.vn/"
        ),
    },
    {
        "slot": "N3",
        "adset_name": "viet_k5_V4_nguoithuhai_100k_px1308",
        "daily_budget": "100000",
        "ad_name": "K5_07_vid06_cau_tra_loi_1ngay",
        "utm_content": "K5_07_vid06_cau_tra_loi_1ngay",
        "video_id": "1677626817105162",
        "image_hash": "bf62c01d9b45b01363e072718814d395",
        "message": (
            "Khách nghe anh chị giải thích xong, về còn phải bàn với người nhà.\n"
            "Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
            "Người ở nhà không được nghe anh chị nói.\n"
            "Khách kể lại thì thường chỉ còn mỗi cái giá.\n"
            "Thế là để đấy.\n\n"
            "Những câu khách hỏi mỗi ngày, anh chị nói thành video, kèm cảnh làm việc thật ở chỗ làm.\n"
            "Khách gửi video đó cho người nhà.\n"
            "Người ở nhà nghe đúng giọng anh chị giải thích, thấy tận mắt tay nghề.\n"
            "Đến lúc nhắn lại, hai người đã bàn với nhau bằng chính lời của anh chị.\n\n"
            "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n"
            "Cuối ngày học, anh chị có video hoàn chỉnh đầu tiên, kèm danh sách câu khách hỏi để quay tiếp trong tuần.\n"
            "Chiều Chủ nhật 27/12 gặp lại, mình ngồi từ 14h, sửa cùng anh chị đến khi bài đăng được, không đặt giờ về.\n"
            "Giữ chỗ trước, chưa cần chuyển khoản: https://offline.fedu.vn/"
        ),
    },
]


def save_state(st: dict) -> None:
    STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")


async def run_async(mode: str, event_type: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {"old_adsets": {}, "slots": {}}
    cookies, _ = MK.load_fb_cookies(force_refresh=False)
    if not cookies:
        raise SystemExit("Không tìm thấy cookie Facebook")

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await MK._open_session_and_auth(br, cookies)
        if not auth or not auth.get("tok") or page is None:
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
                    for (const [k, v] of Object.entries(body || {})) {
                        fd.set(k, typeof v === "string" ? v : JSON.stringify(v));
                    }
                    return await (await fetch(url, {method: "POST", credentials: "include", body: fd})).json();
                }""",
                {"ep": ep, "method": method, "body": body, "tok": auth["tok"], "dtsg": auth["dtsg"]},
            )
            if "error" in res:
                raise RuntimeError(f"Graph API error [{method} {ep}]: {json.dumps(res['error'], ensure_ascii=False)}")
            return res

        if mode == "hoan-tac":
            for sk, rec in st.get("slots", {}).items():
                if rec.get("adset_id"):
                    print("Tắt nhóm mới", sk, rec["adset_id"], await api("POST", rec["adset_id"], {"status": "PAUSED"}))
            for oid, prev_st in st.get("old_adsets", {}).items():
                if prev_st == "ACTIVE":
                    print("Bật lại nhóm cũ", oid, await api("POST", oid, {"status": "ACTIVE"}))
            await br.close()
            return

        # Ghi nhận trạng thái trước khi sửa của 3 nhóm cũ để hoàn tác chuẩn xác
        for oid in OLD_ACTIVE_ADSETS:
            if oid not in st["old_adsets"]:
                inf = await api("GET", f"{oid}?fields=id,status")
                st["old_adsets"][oid] = inf.get("status", "ACTIVE")
        save_state(st)

        raw_tg = (await api("GET", f"{OLD_ACTIVE_ADSETS[0]}?fields=targeting"))["targeting"]
        tg = {
            "age_min": raw_tg.get("age_min", 25),
            "age_max": raw_tg.get("age_max", 65),
            "geo_locations": raw_tg["geo_locations"],
            "excluded_custom_audiences": [{"id": x["id"]} for x in (raw_tg.get("excluded_custom_audiences") or [])],
            "targeting_automation": raw_tg.get("targeting_automation", {"advantage_audience": 1, "individual_setting": {"geo": 0}}),
        }

        chosen_ev = event_type
        for it in SLOTS:
            rec = st["slots"].setdefault(it["slot"], {})
            if not rec.get("adset_id"):
                try:
                    res_as = await api("POST", f"{ACC}/adsets", {
                        "name": it["adset_name"],
                        "campaign_id": CAMPAIGN_ID,
                        "daily_budget": it["daily_budget"],
                        "billing_event": "IMPRESSIONS",
                        "optimization_goal": "OFFSITE_CONVERSIONS",
                        "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                        "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": chosen_ev},
                        "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                        "targeting": tg,
                        "status": "PAUSED",
                    })
                except Exception as err:
                    if chosen_ev == "LEAD":
                        print(f"[FALLBACK] LEAD bị từ chối ({err}), chuyển sang PURCHASE")
                        chosen_ev = "PURCHASE"
                        res_as = await api("POST", f"{ACC}/adsets", {
                            "name": it["adset_name"],
                            "campaign_id": CAMPAIGN_ID,
                            "daily_budget": it["daily_budget"],
                            "billing_event": "IMPRESSIONS",
                            "optimization_goal": "OFFSITE_CONVERSIONS",
                            "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                            "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": chosen_ev},
                            "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                            "targeting": tg,
                            "status": "PAUSED",
                        })
                    else:
                        raise
                rec["adset_id"] = res_as["id"]
                rec["event_type"] = chosen_ev
                save_state(st)

            if not rec.get("creative_id"):
                vd = {
                    "video_id": it["video_id"],
                    "image_hash": it["image_hash"],
                    "title": TITLE,
                    "link_description": LINK_DESC,
                    "message": it["message"],
                    "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                }
                res_cr = await api("POST", f"{ACC}/adcreatives", {
                    "name": f"Cr_{it['ad_name']}_V4_px1308",
                    "object_story_spec": {"page_id": PAGE_ID, "video_data": vd},
                    "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={it['utm_content']}",
                })
                rec["creative_id"] = res_cr["id"]
                save_state(st)

            if not rec.get("ad_id"):
                res_ad = await api("POST", f"{ACC}/ads", {
                    "name": it["ad_name"],
                    "adset_id": rec["adset_id"],
                    "creative": {"creative_id": rec["creative_id"]},
                    "status": "PAUSED",
                })
                rec["ad_id"] = res_ad["id"]
                save_state(st)
            print(f"[1/2 CREATED PAUSED] {it['slot']}: {rec}")

        # Bước 2: Bật 3 nhóm + 3 bài mới & Tắt 3 nhóm cũ trong cùng một phiên
        for it in SLOTS:
            rec = st["slots"][it["slot"]]
            await api("POST", rec["ad_id"], {"status": "ACTIVE"})
            await api("POST", rec["adset_id"], {"status": "ACTIVE"})
            rec["status"] = "ACTIVE"
            save_state(st)
            print(f"[2/2 ACTIVATED] {it['slot']} adset={rec['adset_id']} ad={rec['ad_id']}")

        for oid in OLD_ACTIVE_ADSETS:
            await api("POST", oid, {"status": "PAUSED"})
            print(f"[2/2 PAUSED OLD] {oid}")

        st["switched_at_event"] = chosen_ev
        save_state(st)
        await br.close()
        print("=== HOÀN TẤT BẬT 3 NHÓM MỚI (PIXEL 1308) & TẮT 3 NHÓM CŨ ===")


def main() -> None:
    mode = sys.argv[1] if len(sys.argv) > 1 else "--dry"
    ev = sys.argv[2] if len(sys.argv) > 2 else "LEAD"
    if mode == "--dry":
        print(f"DRY RUN: Pixel={PIXEL_ID} | Event={ev} | Old={OLD_ACTIVE_ADSETS}")
        for it in SLOTS:
            print(f"  {it['slot']}: {it['adset_name']} ({it['daily_budget']}đ) -> {it['ad_name']} ({len(it['message'].split())} tiếng)")
        return
    if mode not in ("ap-dung", "hoan-tac"):
        raise SystemExit("Dùng: --dry | ap-dung [LEAD|PURCHASE] | hoan-tac")
    asyncio.run(run_async(mode, ev))


if __name__ == "__main__":
    main()
