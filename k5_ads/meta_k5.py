#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Công cụ K5 trên VNCreative 01 qua phiên Facebook của Chrome (cookie). Mọi thứ tạo ra để PAUSED.
  python3 meta_k5.py status
  python3 meta_k5.py call GET  "<endpoint>"
  python3 meta_k5.py call POST "<endpoint>" '<json body>'
  python3 meta_k5.py multi <in.json> <out.json>
  python3 meta_k5.py upload_image <file.jpg>
"""
from __future__ import annotations

import asyncio
import base64
import json
import os
import sys
import time
from pathlib import Path

ACC = "act_1165709932387415"
RT = Path("/Users/vietmac/Documents/CODE/meta-ads-manager/db/k5_runtime_ids.json")
PERSIST_COOKIE_FILE = Path.home() / ".config" / "meta_k5_cookies.json"
PATTERNS_FILE = Path("/Users/vietmac/Documents/CODE/analyze-video/channel_patterns.json")
LEGACY_COOKIE_FILE = Path("/tmp/fb_cookies_khamkenh.txt")
COOKIE_TTL_SEC = 12 * 3600
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def _has_fb_session(cookies: list[dict]) -> bool:
    names = {
        c.get("name")
        for c in cookies
        if isinstance(c, dict) and "facebook.com" in str(c.get("domain") or "") and c.get("value")
    }
    return "c_user" in names and "xs" in names


def _save_cookie_cache(cookies: list[dict]) -> None:
    PERSIST_COOKIE_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = PERSIST_COOKIE_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(cookies, ensure_ascii=False, indent=2), encoding="utf-8")
    os.chmod(tmp, 0o600)
    tmp.replace(PERSIST_COOKIE_FILE)


def _load_cookie_cache(ignore_ttl: bool = False) -> list[dict]:
    if not PERSIST_COOKIE_FILE.exists():
        return []
    try:
        if not ignore_ttl and (time.time() - PERSIST_COOKIE_FILE.stat().st_mtime) > COOKIE_TTL_SEC:
            return []
        data = json.loads(PERSIST_COOKIE_FILE.read_text(encoding="utf-8"))
        if isinstance(data, list) and _has_fb_session(data):
            return data
    except Exception:
        pass
    return []


def _extract_chrome_fb_cookies() -> list[dict]:
    from yt_dlp.cookies import extract_cookies_from_browser

    raw_profiles = ["chrome:Profile 1", "chrome:Default"]
    if PATTERNS_FILE.exists():
        try:
            cfg = json.loads(PATTERNS_FILE.read_text(encoding="utf-8"))
            custom = cfg.get("platforms", {}).get("facebook", {}).get("cookie_profiles") or []
            for p in custom:
                if p not in raw_profiles:
                    raw_profiles.insert(0, p)
        except Exception:
            pass

    for spec in raw_profiles:
        browser_name, _, prof_name = spec.partition(":")
        browser_name = browser_name.strip() or "chrome"
        prof_name = prof_name.strip() or None
        try:
            jar = extract_cookies_from_browser(browser_name, profile=prof_name)
            fb_cookies = [
                {
                    "name": str(c.name),
                    "value": str(c.value),
                    "domain": str(c.domain),
                    "path": str(c.path or "/"),
                    "secure": bool(c.secure),
                }
                for c in jar
                if "facebook.com" in str(c.domain or "") and c.name and c.value is not None
            ]
            if _has_fb_session(fb_cookies):
                _save_cookie_cache(fb_cookies)
                return fb_cookies
        except Exception:
            continue
    return []


def _load_legacy_netscape_cookies(cookie_path: Path) -> list[dict]:
    if not cookie_path.exists():
        return []
    cookies = []
    for line in cookie_path.read_text(encoding="utf-8", errors="ignore").splitlines():
        if line.startswith("#") or not line.strip():
            continue
        parts = line.strip().split("\t")
        if len(parts) >= 7 and "facebook.com" in parts[0]:
            cookies.append({
                "name": parts[5],
                "value": parts[6],
                "domain": parts[0],
                "path": parts[2] or "/",
                "secure": parts[3].upper() == "TRUE",
            })
    return cookies if _has_fb_session(cookies) else []


def load_fb_cookies(force_refresh: bool = False) -> tuple[list[dict], str]:
    if not force_refresh:
        cached = _load_cookie_cache(ignore_ttl=False)
        if cached:
            return cached, "cache"
    fresh = _extract_chrome_fb_cookies()
    if fresh:
        return fresh, "chrome"
    stale = _load_cookie_cache(ignore_ttl=True)
    if stale:
        return stale, "stale_cache"
    legacy = _load_legacy_netscape_cookies(LEGACY_COOKIE_FILE)
    if legacy:
        return legacy, "legacy_tmp"
    return [], "none"


async def _open_session_and_auth(br, cookies: list[dict]):
    ctx = await br.new_context(user_agent=USER_AGENT)
    await ctx.add_cookies(cookies)
    page = await ctx.new_page()
    target = f"https://adsmanager.facebook.com/adsmanager/manage/campaigns?act={ACC[4:]}"
    await page.goto(target, wait_until="domcontentloaded", timeout=90000)

    for step in range(25):
        await page.wait_for_timeout(1500 if step == 0 else 1000)
        cur_url = (page.url or "").lower()
        if step >= 2 and ("/login" in cur_url or "checkpoint" in cur_url):
            await ctx.close()
            return None, None, {"tok": "", "dtsg": "", "reason": "login_redirect", "url": page.url[:160]}
        try:
            auth = await page.evaluate(
                """() => {
                    const m = document.documentElement.innerHTML.match(/EAA[a-zA-Z0-9]{20,}/);
                    let d = "";
                    try { d = require("DTSGInitialData").token || ""; } catch (e) {}
                    return { tok: window.__accessToken || (m ? m[0] : ""), dtsg: d };
                }"""
            )
            if auth and auth.get("tok"):
                return ctx, page, auth
        except Exception:
            continue

    last_url = (page.url or "")[:160]
    await ctx.close()
    return None, None, {"tok": "", "dtsg": "", "reason": "timeout_no_token", "url": last_url}


async def main(argv: list[str]) -> None:
    from playwright.async_api import async_playwright

    cookies, src = load_fb_cookies(force_refresh=False)
    if not cookies:
        print(json.dumps({"error": "no_token", "reason": "no_fb_cookie_in_chrome"}))
        return

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await _open_session_and_auth(br, cookies)
        if (not auth or not auth.get("tok")) and src != "chrome":
            fresh_cookies, src2 = load_fb_cookies(force_refresh=True)
            if fresh_cookies:
                src = src2
                ctx, page, auth = await _open_session_and_auth(br, fresh_cookies)

        if not auth or not auth.get("tok") or page is None or ctx is None:
            await br.close()
            print(json.dumps({
                "error": "no_token",
                "reason": (auth or {}).get("reason", "unknown"),
                "source": src,
                "url": (auth or {}).get("url", ""),
            }))
            return

        async def call(ep: str, method: str = "GET", body=None):
            return await page.evaluate(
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

        cmd = argv[0]
        if cmd == "status":
            rt = json.loads(RT.read_text(encoding="utf-8"))
            out = {
                "account": await call(f"{ACC}?fields=name,account_status,balance,amount_spent,funding_source_details"),
                "campaigns": await call(f"{ACC}/campaigns?fields=id,name,status,effective_status,daily_budget&limit=30"),
                "k5_adset": await call(f"{rt['adset_id']}?fields=name,status,effective_status,daily_budget,targeting,promoted_object,optimization_goal,billing_event"),
                "k5_ads": await call(f"{rt['adset_id']}/ads?fields=id,name,status,effective_status,creative{{id,title,body,object_story_spec}}"),
            }
            print(json.dumps(out, ensure_ascii=False, indent=1))
        elif cmd == "call":
            body = json.loads(argv[3]) if len(argv) > 3 else None
            print(json.dumps(await call(argv[2], argv[1], body), ensure_ascii=False, indent=1))
        elif cmd == "multi":
            eps = json.loads(Path(argv[1]).read_text(encoding="utf-8"))
            res = {}
            for k, ep in eps.items():
                res[k] = await call(ep)
            Path(argv[2]).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
            print("ok", len(res))
        elif cmd == "upload_video":
            fp = Path(argv[1])
            r = await ctx.request.post(
                f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                timeout=900000,
                multipart={
                    "access_token": auth["tok"],
                    "title": argv[2] if len(argv) > 2 else fp.stem,
                    "source": {"name": fp.name, "mimeType": "video/mp4", "buffer": fp.read_bytes()},
                },
            )
            print(json.dumps(await r.json(), ensure_ascii=False))
        elif cmd == "upload_image":
            b64 = base64.b64encode(Path(argv[1]).read_bytes()).decode()
            print(json.dumps(await call(f"{ACC}/adimages", "POST", {"bytes": b64, "name": Path(argv[1]).name}), ensure_ascii=False))
        await br.close()


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1:]))
