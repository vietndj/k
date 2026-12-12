#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Công cụ K5 trên VNCreative 01 qua phiên Facebook của Chrome (cookie). Mọi thứ tạo ra để PAUSED.
  python3 meta_k5.py status
  python3 meta_k5.py call GET  "<endpoint>"
  python3 meta_k5.py call POST "<endpoint>" '<json body>'
  python3 meta_k5.py multi <in.json> <out.json>
  python3 meta_k5.py upload_image <file.jpg>
  python3 meta_k5.py execute_proposal <proposal_id>
"""
from __future__ import annotations

import asyncio
import base64
from concurrent.futures import ThreadPoolExecutor
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ACC = "act_1165709932387415"
RT = Path("/Users/vietmac/Documents/CODE/meta-ads-manager/db/k5_runtime_ids.json")
PERSIST_COOKIE_FILE = Path.home() / ".config" / "meta_k5_cookies.json"
PERSIST_TOKEN_FILE = Path.home() / ".config" / "meta_k5_token_cache.json"
PATTERNS_FILE = Path("/Users/vietmac/Documents/CODE/analyze-video/channel_patterns.json")
LEGACY_COOKIE_FILE = Path("/tmp/fb_cookies_khamkenh.txt")
COOKIE_TTL_SEC = 12 * 3600
TOKEN_TTL_SEC = 6 * 3600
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


def _save_token_cache(auth: dict) -> None:
    tok = str((auth or {}).get("tok") or "").strip()
    if not tok.startswith("EAA"):
        return
    PERSIST_TOKEN_FILE.parent.mkdir(parents=True, exist_ok=True)
    payload = {"tok": tok, "dtsg": str((auth or {}).get("dtsg") or ""), "ts": time.time()}
    tmp = PERSIST_TOKEN_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    os.chmod(tmp, 0o600)
    tmp.replace(PERSIST_TOKEN_FILE)


def _load_token_cache() -> dict | None:
    if not PERSIST_TOKEN_FILE.exists():
        return None
    try:
        data = json.loads(PERSIST_TOKEN_FILE.read_text(encoding="utf-8"))
        tok = str((data or {}).get("tok") or "").strip()
        ts = float((data or {}).get("ts") or 0)
        if tok.startswith("EAA") and (time.time() - ts) <= TOKEN_TTL_SEC:
            return {"tok": tok, "dtsg": str(data.get("dtsg") or "")}
    except Exception:
        pass
    return None


def _is_auth_expired_resp(obj: object) -> bool:
    if not isinstance(obj, dict) or "error" not in obj:
        return False
    err = obj.get("error") or {}
    if not isinstance(err, dict):
        return False
    code = int(err.get("code") or 0)
    msg = str(err.get("message") or "").lower()
    return code in (190, 102) or "access token" in msg or "session has expired" in msg


def _is_transient_rate_err(obj: object) -> bool:
    if not isinstance(obj, dict) or "error" not in obj:
        return False
    err = obj.get("error") or {}
    if not isinstance(err, dict):
        return False
    code = int(err.get("code") or 0)
    return bool(err.get("is_transient")) or code in (1, 2, 4, 17, 32, 613)


def _direct_rest_call(ep: str, auth: dict, cookies: list[dict], method: str = "GET", body=None, retries: int = 3) -> dict:
    tok = auth["tok"]
    dtsg = auth.get("dtsg") or ""
    cookie_hdr = "; ".join(f"{c['name']}={c['value']}" for c in cookies if c.get("name") and c.get("value"))
    base_url = "https://adsmanager-graph.facebook.com/v21.0/" + ep.lstrip("/")
    headers = {
        "User-Agent": USER_AGENT,
        "Cookie": cookie_hdr,
        "Origin": "https://adsmanager.facebook.com",
        "Referer": "https://adsmanager.facebook.com/",
    }
    for attempt in range(max(1, retries)):
        try:
            if method.upper() == "GET":
                sep = "&" if "?" in base_url else "?"
                url = f"{base_url}{sep}access_token={urllib.parse.quote(tok)}"
                req = urllib.request.Request(url, headers=headers, method="GET")
            else:
                form: dict[str, str] = {"access_token": tok}
                if dtsg:
                    form["fb_dtsg"] = dtsg
                for k, v in (body or {}).items():
                    form[str(k)] = v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
                data_bytes = urllib.parse.urlencode(form).encode("utf-8")
                h_post = {**headers, "Content-Type": "application/x-www-form-urlencoded"}
                req = urllib.request.Request(base_url, data=data_bytes, headers=h_post, method="POST")
            with urllib.request.urlopen(req, timeout=25) as resp:
                parsed = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            raw = e.read().decode("utf-8", errors="ignore")
            try:
                parsed = json.loads(raw)
            except Exception:
                parsed = {"error": {"code": e.code, "message": raw[:240] or str(e)}}
        except Exception as e:
            parsed = {"error": {"code": -1, "message": str(e), "is_transient": True}}

        if _is_transient_rate_err(parsed) and attempt < retries - 1:
            time.sleep(5 * (attempt + 1))
            continue
        return parsed
    return parsed


def _run_direct_cmd(argv: list[str], auth: dict, cookies: list[dict]) -> tuple[bool, object]:
    """Thực thi thẳng qua REST API (0% mở Chromium). Trả (need_reauth, output_or_none)."""
    cmd = argv[0]
    if cmd == "upload_video":
        return True, None
    if cmd == "status":
        rt = json.loads(RT.read_text(encoding="utf-8"))
        eps = {
            "account": f"{ACC}?fields=name,account_status,balance,amount_spent,funding_source_details",
            "campaigns": f"{ACC}/campaigns?fields=id,name,status,effective_status,daily_budget&limit=30",
            "k5_adset": f"{rt['adset_id']}?fields=name,status,effective_status,daily_budget,targeting,promoted_object,optimization_goal,billing_event",
            "k5_ads": f"{rt['adset_id']}/ads?fields=id,name,status,effective_status,creative{{id,title,body,object_story_spec}}",
        }
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {k: ex.submit(_direct_rest_call, ep, auth, cookies) for k, ep in eps.items()}
            out = {k: f.result() for k, f in futs.items()}
        if any(_is_auth_expired_resp(v) for v in out.values()):
            return True, None
        return False, out
    if cmd == "call":
        body = json.loads(argv[3]) if len(argv) > 3 else None
        res = _direct_rest_call(argv[2], auth, cookies, method=argv[1], body=body)
        if _is_auth_expired_resp(res):
            return True, None
        return False, res
    if cmd == "multi":
        eps = json.loads(Path(argv[1]).read_text(encoding="utf-8"))
        with ThreadPoolExecutor(max_workers=3) as ex:
            futs = {k: ex.submit(_direct_rest_call, ep, auth, cookies) for k, ep in eps.items()}
            res = {k: f.result() for k, f in futs.items()}
        if any(_is_auth_expired_resp(v) for v in res.values()):
            return True, None
        Path(argv[2]).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
        return False, f"ok {len(res)}"
    if cmd == "upload_image":
        b64 = base64.b64encode(Path(argv[1]).read_bytes()).decode()
        res = _direct_rest_call(f"{ACC}/adimages", auth, cookies, method="POST", body={"bytes": b64, "name": Path(argv[1]).name})
        if _is_auth_expired_resp(res):
            return True, None
        return False, res
    if cmd == "execute_proposal":
        prop = _verify_executing_pause_proposal(argv[1])
        ad_id = prop["target_id"]
        cur_ad = _direct_rest_call(f"{ad_id}?fields=id,name,status,effective_status", auth, cookies, method="GET")
        if _is_auth_expired_resp(cur_ad):
            return True, None
        if "error" in cur_ad:
            return False, {"ok": False, "error": cur_ad["error"], "ad_id": ad_id}
        cur_st = str(cur_ad.get("status") or "")
        cur_eff = str(cur_ad.get("effective_status") or "")
        if cur_st == "PAUSED" or cur_eff == "PAUSED":
            return False, {"ok": True, "already_paused": True, "ad_id": ad_id, "ad_name": cur_ad.get("name", ""), "prev_status": cur_st}
        res = _direct_rest_call(ad_id, auth, cookies, method="POST", body={"status": "PAUSED"})
        if _is_auth_expired_resp(res):
            return True, None
        if isinstance(res, dict) and res.get("success"):
            return False, {"ok": True, "already_paused": False, "ad_id": ad_id, "ad_name": cur_ad.get("name", ""), "prev_status": cur_st}
        return False, {"ok": False, "error": res, "ad_id": ad_id}
    return True, None


QUANGIA_DB_FILE = Path("/Users/vietmac/Documents/CODE/Quản gia/quangia_v2/quangia.db")


def _enforce_red_line_1(argv: list[str]) -> None:
    """Chặn cứng Ranh Giới Đỏ #1: Luồng tự động (ADS_ALERT_READONLY=1) tuyệt đối không được gọi lệnh ghi Meta Ads."""
    if os.environ.get("ADS_ALERT_READONLY") != "1":
        return
    if not argv:
        return
    cmd = argv[0]
    is_write = cmd in ("upload_video", "upload_image", "execute_proposal") or (
        cmd == "call" and len(argv) >= 2 and str(argv[1]).upper() != "GET"
    )
    if is_write:
        print(json.dumps({
            "error": "red_line_1_blocked",
            "reason": "Ranh Giới Đỏ #1: Luồng cảnh báo tự động bị khóa Read-Only, chỉ được đề xuất phương án chờ anh Việt duyệt.",
        }, ensure_ascii=False))
        raise SystemExit(3)


def _verify_executing_pause_proposal(prop_id: str) -> dict:
    """Xác thực đề xuất tắt bài trong SQLite phải đúng trạng thái executing (anh Việt vừa bấm nút duyệt trên Telegram)."""
    import sqlite3
    db_path = Path(os.environ.get("QUANGIA_DB_OVERRIDE") or str(QUANGIA_DB_FILE))
    if not db_path.exists():
        raise RuntimeError("Không tìm thấy cơ sở dữ liệu quangia.db để xác thực đề xuất.")
    conn = sqlite3.connect(str(db_path), timeout=5.0)
    conn.row_factory = sqlite3.Row
    try:
        row = conn.execute("SELECT * FROM ads_proposals WHERE id=?", (str(prop_id),)).fetchone()
    finally:
        conn.close()
    if not row:
        raise RuntimeError(f"Đề xuất #{prop_id} không tồn tại.")
    d = dict(row)
    if d.get("status") != "executing":
        raise RuntimeError(f"Ranh Giới Đỏ #1: Đề xuất #{prop_id} chưa ở trạng thái executing (hiện tại: {d.get('status')}).")
    if d.get("kind") != "pause_ad" or not str(d.get("target_id") or "").strip():
        raise RuntimeError(f"Đề xuất #{prop_id} không phải tác vụ pause_ad hợp lệ.")
    if float(d.get("expires_at") or 0) <= time.time():
        raise RuntimeError(f"Đề xuất #{prop_id} đã hết hạn hiệu lực.")
    return d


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
    _enforce_red_line_1(argv)
    if argv and argv[0] == "execute_proposal":
        try:
            _verify_executing_pause_proposal(argv[1] if len(argv) > 1 else "")
        except Exception as e_prop:
            print(json.dumps({"ok": False, "error": str(e_prop)}, ensure_ascii=False))
            raise SystemExit(2)
    cookies, src = load_fb_cookies(force_refresh=False)
    if not cookies:
        print(json.dumps({"error": "no_token", "reason": "no_fb_cookie_in_chrome"}))
        return

    # Ưu tiên số 1: gọi thẳng REST API bằng token cache (0% mở Chromium, ~1.5s)
    cached_auth = _load_token_cache()
    if cached_auth and argv and argv[0] != "upload_video":
        need_reauth, direct_out = _run_direct_cmd(argv, cached_auth, cookies)
        if not need_reauth:
            if argv[0] == "multi":
                print(direct_out)
            else:
                print(json.dumps(direct_out, ensure_ascii=False, indent=1))
            return

    from playwright.async_api import async_playwright

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await _open_session_and_auth(br, cookies)
        if (not auth or not auth.get("tok")) and src != "chrome":
            fresh_cookies, src2 = load_fb_cookies(force_refresh=True)
            if fresh_cookies:
                cookies = fresh_cookies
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

        _save_token_cache(auth)
        if argv and argv[0] != "upload_video":
            await br.close()
            need_reauth, direct_out = _run_direct_cmd(argv, auth, cookies)
            if not need_reauth:
                if argv[0] == "multi":
                    print(direct_out)
                else:
                    print(json.dumps(direct_out, ensure_ascii=False, indent=1))
                return
            print(json.dumps({"error": "no_token", "reason": "token_rejected_after_refresh", "source": src}))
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
        elif cmd == "execute_proposal":
            prop = _verify_executing_pause_proposal(argv[1])
            ad_id = prop["target_id"]
            cur_ad = await call(f"{ad_id}?fields=id,name,status,effective_status", "GET")
            cur_st = str(cur_ad.get("status") or "")
            if cur_st == "PAUSED" or str(cur_ad.get("effective_status") or "") == "PAUSED":
                print(json.dumps({"ok": True, "already_paused": True, "ad_id": ad_id, "ad_name": cur_ad.get("name", ""), "prev_status": cur_st}, ensure_ascii=False))
            else:
                res = await call(ad_id, "POST", {"status": "PAUSED"})
                ok = bool(isinstance(res, dict) and res.get("success"))
                print(json.dumps({"ok": ok, "already_paused": False, "ad_id": ad_id, "ad_name": cur_ad.get("name", ""), "prev_status": cur_st, "raw": res}, ensure_ascii=False))
        await br.close()


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1:]))
