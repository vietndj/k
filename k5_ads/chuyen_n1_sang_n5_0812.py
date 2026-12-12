#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Triển khai cấu hình chốt Vòng 3 (390.000đ/ngày · 08/12/2026):
- Giữ nguyên 100% N2 (150k · vid05 Bật máy) và N3 (50k · vid06 Người thứ hai).
- Mở N5-Video (100k · vid07 Thuê ngoài · tệp lạnh Hà Nội loại trừ 3 tệp ấm).
- Mở N5-Ảnh (90k · KB_12 Báo giá Đã xem + KB_24 Làm nghề 10 năm · Hà Nội không loại trừ tệp ấm · chỉ Feed).
- Tắt N1 (Sân cỏ + Showcase 58s) và N4 (Video 7p49s).
Hỗ trợ: --dry | ap-dung | hoan-tac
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

STATE_FILE = HERE / "state_n5_0812.json"
ACC = "act_1165709932387415"
CAMPAIGN_ID = "120252834436340283"
PIXEL_ID = "1308452894697686"
PAGE_ID = "839755019212216"
LANDING_URL = "https://offline.fedu.vn/"

ADSET_N1 = "120253020271240283"
ADSET_N4 = "120253031142040283"

VID07_PATH = HERE / "vids" / "K5_vid07_1ngay_v2.mp4"
VID07_HASH = "5ced0103f43942095cc72f5e0722425c"
IMG_KB12 = HERE / "banners" / "out" / "kb_12_v3_price.jpg"
IMG_KB24 = HERE / "banners" / "out" / "kb_24_v3_price.jpg"

WARM_IDS = ["120250312923210437", "120251308976830437", "120252635542830437"]
BASE_EXCL_IDS = ["120245052124480437", "120251674201300437"]

MSG_KB12 = (
    "Gửi báo giá xong.\nKhách bấm xem.\nRồi im.\n\n"
    "Con số trên báo giá thì khách đọc được.\n"
    "Tay nghề đứng sau con số đó thì khách chưa thấy.\n\n"
    "Lớp trực tiếp 1 ngày tại Hà Nội, Chủ nhật 20/12 (9h–17h).\n"
    "Anh chị mang cảnh công việc ở chỗ làm đến chọn góc mở đầu, rồi tập nói trước điện thoại như đang nói với khách quen, không cầm giấy.\n"
    "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình mà không phải ngồi cắt ghép tới khuya.\n\n"
    "Chiều Chủ nhật 27/12, từ 14h: gặp lại tại lớp, mang bài tự quay trong tuần đến mình sửa cùng.\n"
    "Sửa xong mới về, không đặt giờ kết thúc.\n\n"
    "Học phí 5.000.000đ (đi 2 người cùng cơ sở, người thứ hai 4.500.000đ).\n"
    "Để lại số ở link dưới, mình gọi hỏi nghề trước. Cọc 1 triệu khi chốt suất, 4 triệu còn lại trả lúc 12h trưa ngày 20/12.\n"
    "Học hết buổi sáng thấy không đáng tiền thì về, mình hoàn đủ 1 triệu cọc:\n"
    "https://offline.fedu.vn/?utm_content=k5_n5_img_kb12_baogia"
)

MSG_KB24 = (
    "Làm nghề mười năm mà kênh vẫn im ắng.\n"
    "Khách lướt mạng thấy cơ sở mới mở ngày nào cũng có bài giải thích rõ ràng, thế là họ nhắn hỏi bên đó.\n\n"
    "Tay nghề lâu năm không tự hiện lên màn hình được nếu anh chị chưa nói ra.\n\n"
    "Lớp trực tiếp 1 ngày tại Hà Nội, Chủ nhật 20/12 (9h–17h).\n"
    "Anh chị tự cầm điện thoại nói lại đúng những câu chỉ người làm nghề lâu năm mới biết, ghép cùng cảnh làm việc thật ở cơ sở.\n"
    "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình mà không phải ngồi cắt từng câu.\n\n"
    "Chiều Chủ nhật 27/12, từ 14h: gặp lại tại lớp, mang bài đã quay trong tuần đến mình sửa tiếp.\n"
    "Sửa xong mới về, không đặt giờ kết thúc.\n\n"
    "Học phí 5.000.000đ (đi 2 người cùng cơ sở, người thứ hai 4.500.000đ).\n"
    "Để lại số ở link dưới, mình gọi hỏi nghề trước. Cọc 1 triệu khi chốt suất, 4 triệu còn lại trả lúc 12h trưa ngày 20/12.\n"
    "Học hết buổi sáng thấy không đáng tiền thì về, mình hoàn đủ 1 triệu cọc:\n"
    "https://offline.fedu.vn/?utm_content=k5_n5_img_kb24_10nam"
)

MSG_VID07 = (
    "Mỗi tháng trả 15 đến 30 triệu thuê người quay dựng.\nHình đẹp.\nKhách xem xong vẫn im.\n\n"
    "Câu chỉ người trực tiếp bán hàng và làm nghề mới nói được, người quay thuê không nói thay được.\n\n"
    "Lớp trực tiếp 1 ngày tại Hà Nội, Chủ nhật 20/12 (9h–17h).\n"
    "Anh chị tự cầm điện thoại nói đúng những điều khách thật hay cân nhắc trước khi mua, kèm cảnh làm việc thật ở cơ sở.\n"
    "Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình mà không phải ngồi cắt tới khuya.\n\n"
    "Chiều Chủ nhật 27/12, từ 14h: gặp lại tại lớp, mang bài tự làm trong tuần đến mình sửa cùng. Sửa xong mới về.\n\n"
    "Học phí 5.000.000đ (đi 2 người cùng cơ sở, người thứ hai 4.500.000đ).\n"
    "Để lại số ở link dưới, mình gọi hỏi nghề trước. Cọc 1 triệu khi chốt suất, 4 triệu còn lại trả lúc 12h trưa ngày 20/12.\n"
    "Học hết buổi sáng thấy không đáng tiền thì về, mình hoàn đủ 1 triệu cọc:\n"
    "https://offline.fedu.vn/?utm_content=k5_n5_vid07_thuengoai"
)


def save_state(st: dict) -> None:
    STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")


def tg_n5_video() -> dict:
    return {
        "age_min": 25,
        "age_max": 65,
        "geo_locations": {
            "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "radius": 45}],
            "location_types": ["frequently_in", "home", "recent"],
        },
        "excluded_custom_audiences": [{"id": x} for x in (BASE_EXCL_IDS + WARM_IDS)],
        "targeting_automation": {"advantage_audience": 1, "individual_setting": {"geo": 0}},
    }


def tg_n5_image(with_ig: bool) -> dict:
    tg = {
        "age_min": 25,
        "age_max": 65,
        "geo_locations": {
            "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "radius": 45}],
            "location_types": ["frequently_in", "home", "recent"],
        },
        "excluded_custom_audiences": [{"id": x} for x in BASE_EXCL_IDS],
        "targeting_automation": {"advantage_audience": 1, "individual_setting": {"geo": 0}},
        "device_platforms": ["mobile", "desktop"],
        "publisher_platforms": ["facebook", "instagram"] if with_ig else ["facebook"],
        "facebook_positions": ["feed"],
    }
    if with_ig:
        tg["instagram_positions"] = ["stream"]
    return tg


async def execute_meta(mode: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {"paused_old": {}}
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

        if mode == "hoan-tac":
            for k in ("ad_vid07_id", "adset_n5_vid_id", "ad_kb12_id", "ad_kb24_id", "adset_n5_img_id"):
                if st.get(k):
                    print("Đã PAUSED", k, st[k], await api("POST", st[k], {"status": "PAUSED"}))
            for oid, prev_st in st.get("paused_old", {}).items():
                if prev_st == "ACTIVE":
                    print("Đã bật lại", oid, await api("POST", oid, {"status": "ACTIVE"}))
            await br.close()
            return

        # 1. Ghi nhận trạng thái cũ của N1 và N4
        for oid in (ADSET_N1, ADSET_N4):
            if oid not in st["paused_old"]:
                inf = await api("GET", f"{oid}?fields=status")
                st["paused_old"][oid] = inf.get("status", "ACTIVE")
                save_state(st)

        # 2. Upload 2 ảnh mới KB_12, KB_24 và Video vid07_v2 sạch
        for key_img, p_img in (("hash_kb12", IMG_KB12), ("hash_kb24", IMG_KB24)):
            if not st.get(key_img):
                b64 = base64.b64encode(p_img.read_bytes()).decode()
                img_res = await api("POST", f"{ACC}/adimages", {"bytes": b64, "name": p_img.name})
                st[key_img] = next(iter(img_res["images"].values()))["hash"]
                save_state(st)
                print(f"[+] Uploaded {p_img.name} -> {st[key_img]}")

        if not st.get("vid07_id"):
            print(f"[*] Uploading {VID07_PATH.name} ({round(VID07_PATH.stat().st_size/1048576, 1)} MB)...")
            r = await ctx.request.post(
                f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                timeout=600000,
                multipart={
                    "access_token": auth["tok"],
                    "title": "K5_vid07_thuengoai_v2_0812",
                    "source": {"name": VID07_PATH.name, "mimeType": "video/mp4", "buffer": VID07_PATH.read_bytes()},
                },
            )
            rj = await r.json()
            if "id" not in rj:
                raise RuntimeError(f"Upload vid07 lỗi: {rj}")
            st["vid07_id"] = rj["id"]
            save_state(st)
            print(f"[+] Uploaded vid07 -> {st['vid07_id']}")

        for _ in range(6):
            v_inf = await api("GET", f"{st['vid07_id']}?fields=status")
            if ((v_inf.get("status") or {}).get("video_status") or "").lower() == "ready":
                break
            await page.wait_for_timeout(3000)

        # 3. Tạo Nhóm N5-Video (100k/ngày · Tệp lạnh Hà Nội loại trừ 3 tệp ấm) + Mẫu vid07
        if not st.get("adset_n5_vid_id"):
            res_v = await api("POST", f"{ACC}/adsets", {
                "name": "viet_k5_V4_N5_vid07_thuengoai_100k_px1308",
                "campaign_id": CAMPAIGN_ID,
                "daily_budget": "100000",
                "billing_event": "IMPRESSIONS",
                "optimization_goal": "OFFSITE_CONVERSIONS",
                "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": "PURCHASE"},
                "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                "targeting": tg_n5_video(),
                "status": "PAUSED",
            })
            st["adset_n5_vid_id"] = res_v["id"]
            save_state(st)

        if not st.get("cr_vid07_id"):
            cr_v = await api("POST", f"{ACC}/adcreatives", {
                "name": "Cr_k5_n5_vid07_thuengoai_0812",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": st["vid07_id"],
                        "image_hash": VID07_HASH,
                        "title": "Thuê quay đẹp, khách xem vẫn im",
                        "link_description": "CN 20/12 & chiều 27/12 tại Hà Nội · Cọc 1tr giữ suất",
                        "message": MSG_VID07,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": "utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=k5_n5_vid07_thuengoai",
            })
            st["cr_vid07_id"] = cr_v["id"]
            save_state(st)

        if not st.get("ad_vid07_id"):
            ad_v = await api("POST", f"{ACC}/ads", {
                "name": "k5_n5_vid07_thuengoai",
                "adset_id": st["adset_n5_vid_id"],
                "creative": {"creative_id": st["cr_vid07_id"]},
                "status": "ACTIVE",
            })
            st["ad_vid07_id"] = ad_v["id"]
            save_state(st)

        # 4. Tạo Nhóm N5-Ảnh (90k/ngày · Không loại trừ tệp ấm · Chỉ Feed FB & IG, tắt Reels) + 2 mẫu KB_12, KB_24
        if not st.get("adset_n5_img_id"):
            for try_ig in (True, False):
                try:
                    res_i = await api("POST", f"{ACC}/adsets", {
                        "name": "viet_k5_V4_N5_anh_baogia_90k_px1308",
                        "campaign_id": CAMPAIGN_ID,
                        "daily_budget": "90000",
                        "billing_event": "IMPRESSIONS",
                        "optimization_goal": "OFFSITE_CONVERSIONS",
                        "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                        "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": "PURCHASE"},
                        "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                        "targeting": tg_n5_image(try_ig),
                        "status": "PAUSED",
                    })
                    st["adset_n5_img_id"] = res_i["id"]
                    st["n5_img_with_ig"] = try_ig
                    save_state(st)
                    break
                except Exception as err:
                    print(f"[!] Thử N5-Ảnh with_ig={try_ig} chưa khớp ({err}), fallback...")
            if not st.get("adset_n5_img_id"):
                raise RuntimeError("Không tạo được N5-Ảnh")

        for cr_k, ad_k, ad_nm, h_k, ttl, msg in (
            ("cr_kb12_id", "ad_kb12_id", "k5_n5_img_kb12_baogia", "hash_kb12", "Cho khách thấy làm kỹ trước khi báo giá", MSG_KB12),
            ("cr_kb24_id", "ad_kb24_id", "k5_n5_img_kb24_10nam", "hash_kb24", "Tay nghề 10 năm, đừng để kênh im ắng", MSG_KB24),
        ):
            if not st.get(cr_k):
                cr_i = await api("POST", f"{ACC}/adcreatives", {
                    "name": f"Cr_{ad_nm}_0812",
                    "object_story_spec": {
                        "page_id": PAGE_ID,
                        "link_data": {
                            "link": LANDING_URL,
                            "image_hash": st[h_k],
                            "name": ttl,
                            "description": "CN 20/12 & chiều 27/12 tại Hà Nội · Cọc 1tr giữ suất",
                            "message": msg,
                            "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                        },
                    },
                    "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={ad_nm}",
                })
                st[cr_k] = cr_i["id"]
                save_state(st)
            if not st.get(ad_k):
                ad_i = await api("POST", f"{ACC}/ads", {
                    "name": ad_nm,
                    "adset_id": st["adset_n5_img_id"],
                    "creative": {"creative_id": st[cr_k]},
                    "status": "ACTIVE",
                })
                st[ad_k] = ad_i["id"]
                save_state(st)

        # 5. Bật N5-Video + N5-Ảnh và tắt đồng thời N1 + N4 (KHÔNG ĐỤNG N2, N3)
        await api("POST", st["adset_n5_vid_id"], {"status": "ACTIVE"})
        await api("POST", st["adset_n5_img_id"], {"status": "ACTIVE"})
        await api("POST", ADSET_N1, {"status": "PAUSED"})
        await api("POST", ADSET_N4, {"status": "PAUSED"})
        st["deployed_status"] = "ACTIVE_N2_N3_N5VID_N5IMG_390K"
        save_state(st)
        await br.close()
        print("=== HOÀN TẤT BẬT N5-VIDEO (100K) + N5-ẢNH (90K) & TẮT N1 + N4 ===")
        print(json.dumps(st, ensure_ascii=False, indent=2))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", nargs="?", default="dry", choices=["dry", "ap-dung", "hoan-tac"])
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()
    if args.dry or args.mode == "dry":
        print(json.dumps({
            "dry_run": True,
            "total_daily_budget_vnd": 390000,
            "vid07_exists": VID07_PATH.exists(),
            "kb12_exists": IMG_KB12.exists(),
            "kb24_exists": IMG_KB24.exists(),
            "long_bien_anywhere": any("Long Biên" in x for x in (MSG_KB12, MSG_KB24, MSG_VID07)),
        }, ensure_ascii=False, indent=2))
        return
    asyncio.run(execute_meta(args.mode))


if __name__ == "__main__":
    main()
