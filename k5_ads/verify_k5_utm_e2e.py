#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Nghiệm thu E2E đường ghi UTM từ form offline.fedu.vn -> LED + Telegram, sau đó tự dọn sạch dòng test."""
from __future__ import annotations

import asyncio
import json
import os
import re
import time
import urllib.request
from pathlib import Path

TEST_URL = "https://offline.fedu.vn/?utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=TEST_K5_UTM"
TEST_NAME = "TEST K5 UTM — xoá"
TEST_PHONE = "0999999555"
TEST_JOB = "TEST không gọi"
LED_PIN = "0070"
OUT_JSON = Path("/Users/vietmac/Documents/CODE/k/k5_ads/utm_e2e_result.json")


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


async def run_e2e() -> dict:
    from playwright.async_api import async_playwright

    # 1. HTTP 200 check
    ua_hdr = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"}
    with urllib.request.urlopen(urllib.request.Request("https://offline.fedu.vn/", headers=ua_hdr), timeout=15) as r0:
        home_status = r0.status

    api_resp_json = {}
    api_status = 0
    page_errors: list[str] = []
    final_url = ""

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx = await br.new_context()
        # Chặn Pixel Meta trong lúc test để không làm bẩn số liệu Purchase của chiến dịch
        await ctx.route("**/*fbevents.js*", lambda route: route.abort())
        await ctx.route("**/facebook.com/tr*", lambda route: route.abort())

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

    # 2. Kiểm tra LED có dòng mới mang TEST_K5_UTM
    led_search = led_req(f"contacts?search={TEST_PHONE}&limit=10")
    matched = [c for c in (led_search.get("contacts") or []) if TEST_PHONE in str(c.get("phone") or "")]
    led_row = matched[0] if matched else {}
    notes_str = str(led_row.get("notes") or "")
    has_utm_in_led = (
        "utm_content=TEST_K5_UTM" in notes_str
        and "utm_campaign=viet_chay_k5" in notes_str
        and "utm_source=fb_ads" in notes_str
    )

    # 3. Đánh dấu test / dọn sạch trong LED (cả dòng TEST_PHONE vừa tạo lẫn dòng TEST 0999999999 cũ nếu còn ở stage new)
    archived_ids = []
    for ph in (TEST_PHONE, "0999999999"):
        sr = led_req(f"contacts?search={ph}&limit=10")
        for c in sr.get("contacts") or []:
            cid = c.get("id")
            if cid and str(c.get("stage") or "") == "new" and "test" in str(c.get("name") or "").lower():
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
        "home_http_status_before": home_status,
        "home_http_status_after": post_home_status,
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
    res = asyncio.run(run_e2e())
    print(json.dumps(res, ensure_ascii=False, indent=2))
