#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Thay chữ mới cho YAP14 Ngại người quen ở nhóm N7-Lạnh (anh Việt duyệt 11/12 21:47).
ap-dung : tạo creative mới (cùng video + poster) + bài mới ACTIVE trong N7, tạm dừng bài chữ cũ.
hoan-tac: tạm dừng bài mới, bật lại bài chữ cũ.
"""
from __future__ import annotations
import asyncio, json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402
import trien_khai_ban11_quan2_1112 as B  # noqa: E402

ACC = "act_1165709932387415"
ADSET_N7 = "120253085130170283"
AD_OLD = "120253085130530283"
VIDEO_ID = "1171104135704524"
POSTER_HASH = "d1c2937493d94be9189722c6ea748e27"
STATE = HERE / "state_yap14_chu_moi_1112.json"
NAME = "k5_n7_lanh_yap14_chumoi_1112"


async def run(mode: str) -> None:
    from playwright.async_api import async_playwright
    st = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {}
    cookies, _ = MK.load_fb_cookies(force_refresh=False)
    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await MK._open_session_and_auth(br, cookies)
        if not auth or not auth.get("tok") or page is None:
            await br.close()
            raise SystemExit(f"Lỗi xác thực Meta: {auth}")

        async def api(method, ep, body=None):
            res = await page.evaluate(
                """async ({ep, method, body, tok, dtsg}) => {
                    const url = "https://adsmanager-graph.facebook.com/v21.0/" + ep.replace(/^\\//, "");
                    if (method === "GET") { const s = url.includes("?") ? "&" : "?";
                        return await (await fetch(url + s + "access_token=" + encodeURIComponent(tok), {credentials: "include"})).json(); }
                    const fd = new URLSearchParams(); fd.set("access_token", tok); if (dtsg) fd.set("fb_dtsg", dtsg);
                    for (const [k, v] of Object.entries(body || {})) fd.set(k, typeof v === "string" ? v : JSON.stringify(v));
                    return await (await fetch(url, {method: "POST", credentials: "include", body: fd})).json();
                }""",
                {"ep": ep, "method": method, "body": body, "tok": auth["tok"], "dtsg": auth["dtsg"]},
            )
            if "error" in res:
                raise RuntimeError(f"Graph API [{method} {ep}]: {json.dumps(res['error'], ensure_ascii=False)}")
            return res

        def save():
            STATE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        if mode == "hoan-tac":
            if st.get("ad_new_id"):
                await api("POST", st["ad_new_id"], {"status": "PAUSED"})
            await api("POST", AD_OLD, {"status": "ACTIVE"})
            await br.close()
            print("[HOAN_TAC_OK]")
            return

        if not st.get("creative_id"):
            cr = await api("POST", f"{ACC}/adcreatives", {
                "name": f"Cr_{NAME}",
                "object_story_spec": {"page_id": B.PAGE_ID, "video_data": {
                    "video_id": VIDEO_ID, "image_hash": POSTER_HASH, "title": B.TITLE_Y,
                    "link_description": B.DESC_Y, "message": B.MSG_Y,
                    "call_to_action": {"type": "SIGN_UP", "value": {"link": B.LANDING_URL}}}},
                "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={NAME}&utm_id={{{{ad.id}}}}",
            })
            st["creative_id"] = cr["id"]; save()
        if not st.get("ad_new_id"):
            ad = await api("POST", f"{ACC}/ads", {
                "name": NAME, "adset_id": ADSET_N7, "creative": {"creative_id": st["creative_id"]},
                "tracking_specs": [{"action.type": ["offsite_conversion"], "fb_pixel": [B.PIXEL_ID]}],
                "status": "ACTIVE",
            })
            st["ad_new_id"] = ad["id"]; save()
        await api("POST", AD_OLD, {"status": "PAUSED"})
        st["old_paused"] = True; save()
        await br.close()
        print(json.dumps(st, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    asyncio.run(run(sys.argv[1] if len(sys.argv) > 1 else "ap-dung"))
