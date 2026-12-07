#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Nghiệm thu E2E đường ghi UTM từ form offline.fedu.vn -> LED + Telegram, sau đó tự dọn sạch dòng test."""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import time
import urllib.request
from pathlib import Path

TEST_URL = "https://offline.fedu.vn/?utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=K5_03_reel_san_co_50s"
TEST_NAME = "TEST K5 UTM — xoá"
TEST_PHONE = "0999999555"
TEST_JOB = "TEST không gọi"
LED_PIN = "0070"
OUT_JSON = Path("/Users/vietmac/Documents/CODE/k/k5_ads/utm_e2e_result.json")
FB_MOBILE_UA = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Mobile/21F79 [FBAN/FBIOS;FBAV/465.0.0.41.107]"
)


def led_req(path: str, method: str = "GET", body: dict | None = None) -> dict:
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(
        f"https://led.fedu.vn/api/{path.lstrip('/')}",
        method=method,
        data=data,
        headers={
            "X-LED-PIN": LED_PIN,
            "Content-Type": "application/json",
            "User-Agent": "FEDU-K5-E2E/1.0",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))


def clean_google_sheets_test_rows() -> dict:
    """Xoá dòng TEST K5 UTM — xoá vừa sinh trong Course Sheet & Master Sheet."""
    cleaned = {}
    env_path = Path("/Users/vietmac/Documents/CODE/offline/.env")
    if not env_path.exists():
        return {"skipped": "no .env"}
    try:
        from dotenv import dotenv_values
        from google.oauth2 import service_account
        from googleapiclient.discovery import build

        cfg = dotenv_values(str(env_path))
        email = cfg.get("GOOGLE_CLIENT_EMAIL") or ""
        pkey = (cfg.get("GOOGLE_PRIVATE_KEY") or "").replace("\\n", "\n")
        if not email or not pkey:
            return {"skipped": "missing sa"}
        creds = service_account.Credentials.from_service_account_info(
            {"type": "service_account", "client_email": email, "private_key": pkey, "token_uri": "https://oauth2.googleapis.com/token"},
            scopes=["https://www.googleapis.com/auth/spreadsheets"],
        )
        svc = build("sheets", "v4", credentials=creds, cache_discovery=False)
        targets = [
            ("courseSheet", "1PaHkFMdY615FasQDcqqeia94L1662YKES7cPuFIpKhg", "Danh Sách Học Viên"),
            ("primarySheet", "15-y9kJzgdgZH1gwXGAVOFuYQkyyVyi6j85-s2n87FUk", "Offline-VideoEdu"),
            ("masterSheet", "1J9ZrjLxTba9R-wuet1n_J_hKcL0PVtQDD_ag65Ewx04", "Offline FEDU"),
        ]
        for key, sid, tab in targets:
            meta = svc.spreadsheets().get(spreadsheetId=sid).execute()
            gid = next((s["properties"]["sheetId"] for s in meta["sheets"] if s["properties"]["title"] == tab), None)
            if gid is None:
                continue
            rows = svc.spreadsheets().values().get(spreadsheetId=sid, range=f"'{tab}'!A1:F1000").execute().get("values", [])
            del_indices = [idx for idx, r in enumerate(rows) if any(TEST_PHONE in str(c) or "TEST K5 UTM" in str(c) for c in r)]
            for idx in sorted(del_indices, reverse=True):
                svc.spreadsheets().batchUpdate(
                    spreadsheetId=sid,
                    body={"requests": [{"deleteDimension": {"range": {"sheetId": gid, "dimension": "ROWS", "startIndex": idx, "endIndex": idx + 1}}}]},
                ).execute()
            cleaned[key] = len(del_indices)
    except Exception as e:
        cleaned["error"] = str(e)
    return cleaned


async def run_e2e(silent: bool = False) -> dict:
    from playwright.async_api import async_playwright

    # 1. HTTP 200 check
    ua_hdr = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"}
    with urllib.request.urlopen(urllib.request.Request("https://offline.fedu.vn/", headers=ua_hdr), timeout=15) as r0:
        home_status = r0.status

    api_resp_json = {}
    api_status = 0
    page_errors: list[str] = []
    final_url = ""
    mobile_ux = {}

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx = await br.new_context(
            viewport={"width": 390, "height": 844},
            user_agent=FB_MOBILE_UA,
            is_mobile=True,
            has_touch=True,
        )
        # Chặn Pixel Meta trong lúc test để không làm bẩn số liệu Purchase của chiến dịch
        await ctx.route("**/*fbevents.js*", lambda route: route.abort())
        await ctx.route("**/facebook.com/tr*", lambda route: route.abort())

        if silent:
            async def inject_silent_mode(route):
                req = route.request
                if req.method == "POST":
                    try:
                        payload = json.loads(req.post_data or "{}")
                        payload["testMode"] = "silent_e2e"
                        await route.continue_(post_data=json.dumps(payload, ensure_ascii=False))
                        return
                    except Exception:
                        pass
                await route.continue_()

            await ctx.route("**/api/register*", inject_silent_mode)

        page = await ctx.new_page()
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        async def on_response(resp):
            nonlocal api_resp_json, api_status
            if "/api/register" in resp.url and resp.request.method == "POST":
                api_status = resp.status
                try:
                    api_resp_json = await resp.json()
                except Exception:
                    pass

        page.on("response", on_response)
        await page.goto(TEST_URL, wait_until="networkidle", timeout=35000)

        # Kiểm chứng Mobile UX: H1 khớp góc bài + bấm CTA đưa ô nhập vào ngay trong viewport
        hero_cta = page.locator("#hero button", has_text="Giữ chỗ").first
        await hero_cta.click()
        await page.wait_for_timeout(1500)
        mobile_ux = await page.evaluate("""() => {
            const h1 = document.querySelector('h1')?.innerText?.trim() || '';
            const form = document.querySelector('#dang-ky form').getBoundingClientRect();
            const firstInput = document.querySelector('#dang-ky form input').getBoundingClientRect();
            const sticky = document.querySelector('div.fixed.bottom-0');
            return {
                h1,
                formTopInViewport: Math.round(form.top),
                firstInputTopInViewport: Math.round(firstInput.top),
                isFormVisibleInViewport: form.top < window.innerHeight && form.bottom > 0,
                isInputVisibleInViewport: firstInput.top >= 0 && firstInput.top < window.innerHeight,
                stickyHiddenOnForm: sticky ? sticky.className.includes('translate-y-full') : null,
            };
        }""")

        # Điền form K5 thật trên trang
        form = page.locator("#dang-ky form").first
        inputs = form.locator("input")
        await inputs.nth(0).fill(TEST_NAME)
        await inputs.nth(1).fill(TEST_PHONE)
        if await inputs.count() >= 3:
            await inputs.nth(2).fill(TEST_JOB)
        await form.locator('button:not([type="button"])').first.click()

        await page.wait_for_url("**/success**", timeout=20000)
        final_url = page.url
        await br.close()

    await asyncio.sleep(1.5)

    # 2. Kiểm tra LED có dòng mới mang K5_03_reel_san_co_50s
    led_search = led_req(f"contacts?search={TEST_PHONE}&limit=10")
    matched = [c for c in (led_search.get("contacts") or []) if TEST_PHONE in str(c.get("phone") or "")]
    led_row = matched[0] if matched else {}
    notes_str = str(led_row.get("notes") or "")
    has_utm_in_led = (
        "utm_content=K5_03_reel_san_co_50s" in notes_str
        and "utm_campaign=viet_chay_k5" in notes_str
        and "utm_source=fb_ads" in notes_str
    )

    # 3. Đánh dấu test / dọn sạch trong LED (cả dòng TEST vừa tạo lẫn dòng TEST cũ còn sót ở stage new)
    archived_ids = []
    for kw in (TEST_PHONE, "0999999999", "TEST K5"):
        sr = led_req(f"contacts?search={urllib.request.quote(kw)}&limit=15")
        for c in sr.get("contacts") or []:
            cid = c.get("id")
            nm_low = str(c.get("name") or "").lower()
            if cid and str(c.get("stage") or "") == "new" and "test" in nm_low and ("xoa" in nm_low or "xoá" in nm_low or "utm" in nm_low):
                led_req(
                    f"contacts/{cid}/stage",
                    method="PUT",
                    body={
                        "stage": "archived_test",
                        "tags": ["🧪 TEST_XOÁ"],
                        "note": "[Đã nghiệm thu UTM xong — đánh dấu xoá bản ghi test]",
                        "author": "K5 Guardrail Verify",
                    },
                )
                archived_ids.append(cid)

    # 4. Xoá dòng test trong Google Sheets
    sheets_cleaned = clean_google_sheets_test_rows()

    # 5. Kiểm tra lại trang vẫn 200 sau tất cả
    with urllib.request.urlopen(urllib.request.Request("https://offline.fedu.vn/", headers=ua_hdr), timeout=15) as r2:
        post_home_status = r2.status

    result = {
        "verified_at": time.strftime("%Y-%m-%d %H:%M:%S"),
        "silent_mode": silent,
        "home_http_status_before": home_status,
        "home_http_status_after": post_home_status,
        "mobile_ux": mobile_ux,
        "register_api_status": api_status,
        "redirected_to_success": "/success" in final_url,
        "final_url": final_url,
        "page_js_errors": page_errors,
        "api_sync": api_resp_json.get("sync"),
        "api_item_utm": {
            "utmSource": (api_resp_json.get("item") or {}).get("utmSource"),
            "utmMedium": (api_resp_json.get("item") or {}).get("utmMedium"),
            "utmCampaign": (api_resp_json.get("item") or {}).get("utmCampaign"),
            "utmContent": (api_resp_json.get("item") or {}).get("utmContent"),
        },
        "led_contact_id": led_row.get("id"),
        "led_contact_name": led_row.get("name"),
        "led_notes_raw": notes_str,
        "has_utm_in_led": has_utm_in_led,
        "led_archived_test_ids": archived_ids,
        "sheets_cleaned": sheets_cleaned,
    }
    OUT_JSON.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--silent", action="store_true", help="Chạy kiểm chứng E2E 3 Sheets + LED ban đêm mà không gửi tin Telegram/Email")
    args = ap.parse_args()
    res = asyncio.run(run_e2e(silent=args.silent))
    print(json.dumps(res, ensure_ascii=False, indent=2))
