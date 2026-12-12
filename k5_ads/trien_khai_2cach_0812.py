#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Triển khai nguyên tử 2 Cách tiếp cận K5 (390.000đ/ngày · 08/12/2026 · 0 chữ Long Biên):
- N1 (120253020271240283): 150k -> 130k/ngày + loại trừ 3 tệp ấm + thêm mẫu 2 Video B Showcase 58s (k5_b_show58_lanh).
- N2 (120253020272860283): giữ 150k/ngày + loại trừ 3 tệp ấm.
- N3 (120253020274680283): 100k -> 50k/ngày + loại trừ 3 tệp ấm.
- N4 (Mới): 60k/ngày, gộp tệp ấm lọc Hà Nội + 40km, KHÔNG loại người đã giữ chỗ, chỉ Facebook Feed & Video Feeds, chạy Video A 7p49s (k5_a_full749_am).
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

STATE_FILE = HERE / "state_2cach_0812.json"
ACC = "act_1165709932387415"
CAMPAIGN_ID = "120252834436340283"
PIXEL_ID = "1308452894697686"
PAGE_ID = "839755019212216"
LANDING_URL = "https://offline.fedu.vn/"

ADSET_N1 = "120253020271240283"
ADSET_N2 = "120253020272860283"
ADSET_N3 = "120253020274680283"

VIDEO_A = Path("/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/_work/v3_hub/r2_ready/K5_Full_V3_Intro3D_7p49s_60fps.mp4")
POSTER_A = Path("/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/_work/v3_hub/r2_ready/poster_full_7p49s.jpg")
VIDEO_B = Path("/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/_work/v3_hub/r2_ready/K5_Showcase_7Nhip_V3_60fps.mp4")
POSTER_B = Path("/Volumes/1TB/01_KHO_FOOTAGE_VA_BROLL/YAP/_work/v3_hub/r2_ready/poster_showcase_7nhip.jpg")

WARM_IDS = ["120250312923210437", "120251308976830437", "120252635542830437"]
BASE_EXCL_IDS = ["120245052124480437", "120251674201300437"]

COPY_A = (
    "Khách mua sản phẩm hay dịch vụ giá cao hiếm khi để lại bình luận dưới bài đăng.\n"
    "Họ âm thầm xem của anh chị năm bảy video ở nhiều thời điểm khác nhau, gửi riêng link qua Zalo cho người nhà xem cùng, thấy rõ tay nghề và con người đứng sau đàng hoàng rồi mới nhắn hỏi giá.\n\n"
    "Phần lớn kênh của người làm nghề bị đứt quãng trước khi khách kịp đủ tin. Lý do không phải vì hết chuyện nghề để kể, mà vì mỗi bài tự quay rồi tự ngồi cắt ghép mất ba bốn tiếng, làm được vài bài là đuối sức.\n\n"
    "Lớp làm video trực tiếp ở Hà Nội (Chủ nhật 20/12, học phí 5 triệu) giải quyết trọn mạch này để anh chị giữ được nhịp lên bài đều mà không bị kiệt thời gian:\n\n"
    "Trước ngày học, mình gọi riêng xem kênh và nghe anh chị kể về dịch vụ đang bán, mức giá cùng những điều khách hay cân nhắc trước khi mua. Mình nhặt sẵn hướng bài đầu tiên để sáng Chủ nhật đến lớp là bắt tay vào làm ngay.\n\n"
    "Trong ngày 20/12 tại lớp, mình cùng anh chị làm kỹ phần máy không thay được: chọn cảnh công việc thật mở đầu để giữ mắt người lạ trong 3 giây đầu, hiểu rõ vì sao đặt góc cận hay góc rộng ở từng nhịp, và chọn cách lên hình vừa sức. Chưa quen máy thì chưa cần lộ mặt hoặc chỉ nói hai câu ngắn; quen hơn thì ngồi chia sẻ tại bàn hoặc cầm máy đi bộ nói một mạch không cần học thuộc kịch bản.\n\n"
    "Toàn bộ phần cắt ghép tốn giờ phía sau được giao cho quy trình AI đã tối ưu trước theo phong cách riêng của từng anh chị. Mọi thông tin anh chị trao đổi với AI và kho cảnh quay ở chỗ làm đều được lưu lại, nên càng làm về sau máy càng hiểu đúng việc của anh chị, video ra nhanh mà nhìn vẫn đúng là mình.\n\n"
    "Cuối ngày 20/12, anh chị cầm về video hoàn chỉnh đầu tiên kèm danh sách bài cho tuần tiếp theo. Anh chị về tự quay và tự cho máy dựng một tuần để lộ hết những chỗ còn lúng túng khi làm một mình. Chiều Chủ nhật 27/12 từ 14h mình gặp lại tại lớp, ngồi xem và sửa tiếp từng bài cùng anh chị, không đặt giờ về.\n\n"
    "Xem chi tiết lịch học và đăng ký tại: https://offline.fedu.vn/?utm_content=k5_a_full749_am"
)

COPY_B = (
    "Những mẫu câu lệnh và khung dựng AI chia sẻ sẵn trên mạng là kinh nghiệm của người viết ra mẫu đó, hợp với việc của họ. Khi nhiều người cùng tải về dùng nguyên như vậy, hàng loạt kênh cùng ngành bắt đầu giống hệt nhau từ câu mở đầu cho tới nhịp cắt.\n\n"
    "Khách mua dịch vụ vài triệu đến vài chục triệu nhìn qua vài giây là nhận ra video làm theo khuôn có sẵn. Khi chưa thấy mặt thật, giọng thật và cảnh làm việc thật ở cơ sở, họ rất khó đặt niềm tin để nhắn hỏi riêng hay gửi bài đó cho người nhà bàn cùng.\n\n"
    "Ở lớp làm video trực tiếp tại Hà Nội (Chủ nhật 20/12, học phí 5 triệu), mình cùng anh chị thiết lập quy trình để AI gánh phần việc nặng mà video đăng lên vẫn giữ nguyên con người và uy tín làm nghề của anh chị:\n\n"
    "Về phần nói và hình ảnh gốc, anh chị không đọc lại kịch bản do AI viết hộ để biến thành giọng đọc bài. Mình cùng anh chị lấy chất liệu từ chính những tin nhắn khách hỏi mỗi ngày, những bảng báo giá và ca làm thực tế tại chỗ làm để nói ra bằng đúng lời anh chị vẫn tiếp khách ngoài đời.\n\n"
    "Về phần dựng, phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình. Từ một đoạn anh chị đi bộ hoặc ngồi nói thô một mạch như bản gốc trên màn hình, máy tự lọc bỏ chỗ vấp và chỗ lặp, đặt đúng cảnh làm nghề thực tế vào từng ý đang nói và lên chữ hoàn chỉnh. Chỗ nào muốn đổi một câu chữ hay thay một cảnh lẻ sau khi máy dựng xong, anh chị vẫn mở ra sửa lại được ngay.\n\n"
    "Hết ngày Chủ nhật 20/12, anh chị cầm về video hoàn chỉnh đầu tiên trên máy tính của mình. Sau một tuần tự bấm máy và tự vận hành quy trình ở nhà, chiều Chủ nhật 27/12 từ 14h mình gặp lại tại lớp, ngồi sửa trực tiếp trên các bài anh chị vừa làm đến khi chạy vững mới về.\n\n"
    "Xem chi tiết lịch học và đăng ký tại: https://offline.fedu.vn/?utm_content=k5_b_show58_lanh"
)


def save_state(st: dict) -> None:
    STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")


def cold_targeting(excl_ids: list[str]) -> dict:
    return {
        "age_min": 25,
        "age_max": 65,
        "geo_locations": {
            "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "radius": 45}],
            "location_types": ["frequently_in", "home", "recent"],
        },
        "excluded_custom_audiences": [{"id": x} for x in excl_ids],
        "targeting_automation": {"advantage_audience": 1, "individual_setting": {"geo": 0}},
    }


def n4_targeting(warm_ids: list[str], positions: list[str] | None) -> dict:
    tg = {
        "age_min": 25,
        "age_max": 65,
        "geo_locations": {
            "cities": [{"country": "VN", "distance_unit": "kilometer", "key": "2590028", "radius": 40}],
            "location_types": ["home", "recent"],
        },
        "custom_audiences": [{"id": x} for x in warm_ids],
        "targeting_automation": {"advantage_audience": 0},
        "targeting_relaxation_types": {"custom_audience": 0, "lookalike": 0},
    }
    if positions:
        tg["device_platforms"] = ["mobile", "desktop"]
        tg["publisher_platforms"] = ["facebook"]
        tg["facebook_positions"] = positions
    return tg


async def execute_meta(mode: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {"prev": {}}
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
            for k in ("ad_a_id", "adset_n4_id", "ad_b_id"):
                if st.get(k):
                    print("Đã PAUSED", k, st[k], await api("POST", st[k], {"status": "PAUSED"}))
            for aid, old_info in st.get("prev", {}).items():
                await api("POST", aid, {
                    "daily_budget": str(old_info["daily_budget"]),
                    "targeting": cold_targeting(old_info["excl_ids"]),
                })
                print("Đã khôi phục ngân sách & targeting cũ cho", aid)
            await br.close()
            return

        # 1. Lưu trạng thái cũ của N1, N2, N3 để hoàn tác 1 chạm
        for aid in (ADSET_N1, ADSET_N2, ADSET_N3):
            if aid not in st["prev"]:
                inf = await api("GET", f"{aid}?fields=daily_budget,targeting")
                excl = [x["id"] for x in ((inf.get("targeting") or {}).get("excluded_custom_audiences") or [])]
                st["prev"][aid] = {"daily_budget": inf["daily_budget"], "excl_ids": excl or BASE_EXCL_IDS}
                save_state(st)

        # 2. Thử tạo thêm tệp khách đã vào offline.fedu.vn 30 ngày trên Pixel 1308 để gộp vào N4 ấm
        if not st.get("web_warm_aud_id"):
            try:
                rule_obj = {
                    "inclusions": {
                        "operator": "or",
                        "rules": [{
                            "event_sources": [{"id": PIXEL_ID, "type": "pixel"}],
                            "retention_seconds": 30 * 86400,
                            "filter": {"operator": "and", "filters": [{"field": "url", "operator": "i_contains", "value": "offline.fedu.vn"}]},
                        }],
                    }
                }
                aud_res = await api("POST", f"{ACC}/customaudiences", {
                    "name": "vietnd - Vao offline.fedu.vn 30d (px1308)",
                    "rule": json.dumps(rule_obj),
                    "prefill": "true",
                })
                st["web_warm_aud_id"] = aud_res["id"]
                save_state(st)
                print("[+] Đã tạo tệp ấm khách vào offline.fedu.vn:", st["web_warm_aud_id"])
            except Exception as exc:
                print("[!] Bỏ qua tạo tệp web mới, dùng 3 tệp ấm gốc:", exc)

        # 3. Upload Poster & Video B (Showcase 58s - 31MB) + Poster & Video A (Full 7p49s - 239MB)
        for key_img, p_img in (("hash_b", POSTER_B), ("hash_a", POSTER_A)):
            if not st.get(key_img):
                b64 = base64.b64encode(p_img.read_bytes()).decode()
                img_res = await api("POST", f"{ACC}/adimages", {"bytes": b64, "name": p_img.name})
                st[key_img] = next(iter(img_res["images"].values()))["hash"]
                save_state(st)
                print(f"[+] Uploaded {p_img.name} -> {st[key_img]}")

        for key_vid, p_vid, v_title, r2_url in (
            ("video_b_id", VIDEO_B, "K5_Showcase_7Nhip_58s_0812", "https://media.fedu.vn/k5_ads/yap_v3/K5_Showcase_7Nhip_V3_60fps.mp4"),
            ("video_a_id", VIDEO_A, "K5_Full_Intro3D_7p49s_0812", "https://media.fedu.vn/k5_ads/yap_v3/K5_Full_V3_Intro3D_7p49s_60fps.mp4"),
        ):
            if not st.get(key_vid):
                mb = round(p_vid.stat().st_size / 1048576, 1)
                print(f"[*] Uploading {p_vid.name} ({mb} MB)...")
                if mb > 80:
                    r = await ctx.request.post(
                        f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                        timeout=300000,
                        form={"access_token": auth["tok"], "title": v_title, "file_url": r2_url},
                    )
                    rj = await r.json()
                else:
                    r = await ctx.request.post(
                        f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                        timeout=900000,
                        multipart={
                            "access_token": auth["tok"],
                            "title": v_title,
                            "source": {"name": p_vid.name, "mimeType": "video/mp4", "buffer": p_vid.read_bytes()},
                        },
                    )
                    rj = await r.json()
                if "id" not in rj:
                    raise RuntimeError(f"Upload video lỗi: {rj}")
                st[key_vid] = rj["id"]
                save_state(st)
                print(f"[+] Uploaded {p_vid.name} -> video_id={st[key_vid]}")

        # 4. Chờ ngắn để Meta khởi tạo video_id trước khi gắn Creative
        for vid_id in (st["video_b_id"], st["video_a_id"]):
            for _ in range(4):
                v_inf = await api("GET", f"{vid_id}?fields=status")
                v_st = ((v_inf.get("status") or {}).get("video_status") or "").lower()
                if v_st == "ready":
                    break
                await page.wait_for_timeout(3000)

        # 5. Tạo Nhóm N4 ấm (60k/ngày) + Mẫu Video A 7p49s
        warm_all = list(dict.fromkeys(WARM_IDS + ([st["web_warm_aud_id"]] if st.get("web_warm_aud_id") else [])))
        if not st.get("adset_n4_id"):
            for pos_try in (["feed", "video_feeds"], ["feed"], None):
                try:
                    res_n4 = await api("POST", f"{ACC}/adsets", {
                        "name": "viet_k5_V4_warm_full749_60k_px1308",
                        "campaign_id": CAMPAIGN_ID,
                        "daily_budget": "60000",
                        "billing_event": "IMPRESSIONS",
                        "optimization_goal": "OFFSITE_CONVERSIONS",
                        "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                        "promoted_object": {"pixel_id": PIXEL_ID, "custom_event_type": "PURCHASE"},
                        "attribution_spec": [{"event_type": "CLICK_THROUGH", "window_days": 7}],
                        "targeting": n4_targeting(warm_all, pos_try),
                        "status": "PAUSED",
                    })
                    st["adset_n4_id"] = res_n4["id"]
                    st["n4_positions"] = pos_try or ["advantage_plus"]
                    save_state(st)
                    break
                except Exception as err:
                    print(f"[!] Thử vị trí {pos_try} chưa khớp ({err}), chuyển phương án kế tiếp...")
            if not st.get("adset_n4_id"):
                raise RuntimeError("Không tạo được nhóm N4.")

        if not st.get("cr_a_id"):
            cr_a = await api("POST", f"{ACC}/adcreatives", {
                "name": "Cr_k5_a_full749_am_0812",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": st["video_a_id"],
                        "image_hash": st["hash_a"],
                        "title": "Lớp làm video trực tiếp · Hà Nội 20/12",
                        "link_description": "Chủ nhật 20/12 & chiều 27/12 · Học phí 5 triệu",
                        "message": COPY_A,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": "utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=k5_a_full749_am",
            })
            st["cr_a_id"] = cr_a["id"]
            save_state(st)

        if not st.get("ad_a_id"):
            ad_a = await api("POST", f"{ACC}/ads", {
                "name": "k5_a_full749_am",
                "adset_id": st["adset_n4_id"],
                "creative": {"creative_id": st["cr_a_id"]},
                "status": "ACTIVE",
            })
            st["ad_a_id"] = ad_a["id"]
            save_state(st)

        # 6. Tạo Mẫu số 2 (Video B Showcase 58s) trong Nhóm N1 lạnh
        if not st.get("cr_b_id"):
            cr_b = await api("POST", f"{ACC}/adcreatives", {
                "name": "Cr_k5_b_show58_lanh_0812",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": st["video_b_id"],
                        "image_hash": st["hash_b"],
                        "title": "AI dựng, video vẫn đúng là mình",
                        "link_description": "Lớp trực tiếp Hà Nội · CN 20/12 & 27/12 · 5 triệu",
                        "message": COPY_B,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": "utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=k5_b_show58_lanh",
            })
            st["cr_b_id"] = cr_b["id"]
            save_state(st)

        if not st.get("ad_b_id"):
            ad_b = await api("POST", f"{ACC}/ads", {
                "name": "k5_b_show58_lanh",
                "adset_id": ADSET_N1,
                "creative": {"creative_id": st["cr_b_id"]},
                "status": "ACTIVE",
            })
            st["ad_b_id"] = ad_b["id"]
            save_state(st)

        # 7. Cập nhật đồng bộ ngân sách + loại trừ 3 tệp ấm trên N1, N2, N3 và bật ACTIVE Nhóm N4
        new_excl = list(dict.fromkeys(BASE_EXCL_IDS + WARM_IDS))
        for aid, new_b in ((ADSET_N1, "130000"), (ADSET_N2, "150000"), (ADSET_N3, "50000")):
            await api("POST", aid, {"daily_budget": new_b, "targeting": cold_targeting(new_excl)})
            print(f"[+] Đã cập nhật {aid}: budget={new_b}đ + loại trừ 3 tệp ấm")

        await api("POST", st["ad_a_id"], {"status": "ACTIVE"})
        await api("POST", st["adset_n4_id"], {"status": "ACTIVE"})
        await api("POST", st["ad_b_id"], {"status": "ACTIVE"})
        st["deployed_status"] = "ACTIVE_390K"
        save_state(st)
        await br.close()
        print("=== ĐÃ BẬT CHẠY ĐỒNG BỘ 4 NHÓM (390.000đ/NGÀY) ===")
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
            "video_a_exists": VIDEO_A.exists(),
            "video_b_exists": VIDEO_B.exists(),
            "copy_a_words": len(COPY_A.split()),
            "copy_b_words": len(COPY_B.split()),
            "long_bien_in_copy_a": "Long Biên" in COPY_A,
            "long_bien_in_copy_b": "Long Biên" in COPY_B,
        }, ensure_ascii=False, indent=2))
        return
    asyncio.run(execute_meta(args.mode))


if __name__ == "__main__":
    main()
