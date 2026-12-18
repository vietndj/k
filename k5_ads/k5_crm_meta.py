#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tầng dữ liệu Meta + Đối soát CRM LED 3 nguồn (chuẩn hóa cho K5 Report & Guardrail)."""
from __future__ import annotations

import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG_FILE = HERE / "k5_config.json"
PYTHON_BIN = sys.executable or "/Library/Frameworks/Python.framework/Versions/3.14/bin/python3"
META_K5_SCRIPT = HERE / "meta_k5.py"
TELE_LOC_SCRIPT = Path("/Users/vietmac/Documents/CODE/Quản gia/tele_loc.py")
TELEGRAM_SCRIPT = Path("/Users/vietmac/Documents/CODE/Quản gia/telegram_notify.py")
RUNTIME_IDS_FILE = Path("/Users/vietmac/Documents/CODE/meta-ads-manager/db/k5_runtime_ids.json")

VN_TZ = dt.timezone(dt.timedelta(hours=7))
LED_PIN = os.environ.get("LED_PIN", "0070")


def load_k5_config() -> dict:
    if CONFIG_FILE.exists():
        try:
            return json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {}


_CFG = load_k5_config()
ACCOUNT_ID = _CFG.get("account_id", "act_1165709932387415")
K5_CAMPAIGN_ID = _CFG.get("campaign_id", "120252834436340283")
K5_MAIN_ADSET_ID = _CFG.get("main_adset_id", "120252874590030283")
WRONG_PIXEL_ADSET_ID = _CFG.get("wrong_pixel_adset_id", "120252834512500283")
CAMPAIGN_SPEND_CAP = int(_CFG.get("campaign_spend_cap_vnd", 7_500_000))
TICKET_PRICE_VND = int(_CFG.get("ticket_price_vnd", 5_000_000))
K5_START_DATE = dt.date.fromisoformat(_CFG.get("campaign_launch_date", "2026-11-30"))
K5_STOP_ADS_DATE = dt.date.fromisoformat(_CFG.get("ads_stop_target_date", "2026-12-18"))
K5_CLASS_DATE = dt.date.fromisoformat(_CFG.get("class_date", "2026-12-20"))

SHORT_AD_LABELS = {
    "K5_01_vid07_thue_ngoai": "Video 07 (Thuê ngoài)",
    "K5_02_vid05_bat_may_do": "Video 05 (Bật máy đơ)",
    "K5_03_reel_san_co_50s": "Reel 50s (Sân cỏ)",
    "K5_04_vid08_cau_chao_1ngay": "Video 08 (Câu chào)",
    "K5_05_vid05_bat_may_do_solo": "Bật máy đơ (V4)",
    "K5_06_yap03c": "Yap 03c",
    "K5_07_vid06_cau_tra_loi_1ngay": "Người thứ hai (V4)",
    "k5_n5_vid07_thuengoai": "Thuê ngoài 15–30tr (N5 cũ)",
    "k5_n5_img_kb12_baogia": "Ảnh Báo giá đã xem (N5 cũ)",
    "k5_n5_img_kb24_10nam": "Ảnh Làm nghề 10 năm (N5 cũ)",
    "k5_n5_vid07_clean_1012": "Thuê ngoài 15–30tr (N5)",
    "k5_n5_img_kb12_clean_1012": "Ảnh Báo giá kèm video (N5)",
    "k5_n5_img_kb24_pa1_1012": "Ảnh Khách quen vs Khách mới (N5)",
    "k5_n5_img_kb24_pa3_1012": "Ảnh Người ngồi cạnh (N5 dự bị)",
    "k5_a_full749_am": "YAP 7p49s tệp ấm (N4)",
    "k5_b_show58_lanh": "Showcase 58s tệp lạnh (N1)",
}


def short_ad_label(ad_name: str) -> str:
    if ad_name in SHORT_AD_LABELS:
        return SHORT_AD_LABELS[ad_name]
    low_map = {k.lower(): v for k, v in SHORT_AD_LABELS.items()}
    if (ad_name or "").lower() in low_map:
        return low_map[(ad_name or "").lower()]
    if (ad_name or "").upper().startswith("K5_IMG_"):
        return "Ảnh " + ad_name[len("K5_IMG_"):][:16]
    s = re.sub(r"(?i)^k5_(?:\d+_|n\d+_)?", "", ad_name or "").strip("_")
    return s[:22] if s else (ad_name or "Bài QC")


def is_image_ad(ad_name: str, creative: dict | None = None) -> bool:
    low_name = (ad_name or "").lower()
    if low_name.startswith("k5_img_") or "_img_" in low_name:
        return True
    story = ((creative or {}).get("object_story_spec") or {})
    if story.get("video_data"):
        return False
    if story.get("link_data") or story.get("photo_data"):
        return True
    return False


def probe_k5_landing_health() -> dict:
    hdrs = {"User-Agent": "FEDU-K5Report/2.0"}
    out = {"ok": False, "home_status": 0, "api_status": 0, "api_healthy": False, "error": ""}
    try:
        with urllib.request.urlopen(urllib.request.Request("https://offline.fedu.vn/", headers=hdrs), timeout=12) as r_h:
            out["home_status"] = r_h.status
        with urllib.request.urlopen(urllib.request.Request("https://offline.fedu.vn/api/register", headers=hdrs), timeout=12) as r_a:
            out["api_status"] = r_a.status
            j = json.loads(r_a.read().decode("utf-8"))
            out["api_healthy"] = (j.get("status") == "healthy")
        out["ok"] = (out["home_status"] == 200 and out["api_status"] == 200 and out["api_healthy"])
    except Exception as e:
        out["error"] = str(e)[:180]
    return out


def extract_action(actions: list | None, action_types: tuple[str, ...]) -> int:
    if not actions:
        return 0
    for t in action_types:
        for item in actions:
            if item.get("action_type") == t:
                try:
                    return int(float(item.get("value", 0)))
                except (ValueError, TypeError):
                    pass
    return 0


def parse_insight_row(r: dict) -> dict:
    if not isinstance(r, dict):
        return {}
    spend = round(float(r.get("spend") or 0))
    impr = int(r.get("impressions") or 0)
    ctr = float(r.get("inline_link_click_ctr") or 0.0)
    if ctr == 0.0 and isinstance(r.get("outbound_clicks_ctr"), list) and r["outbound_clicks_ctr"]:
        try:
            ctr = float(r["outbound_clicks_ctr"][0].get("value") or 0.0)
        except (ValueError, TypeError):
            ctr = 0.0
    actions = r.get("actions") or []
    v3s = extract_action(actions, ("video_view",)) or extract_action(r.get("video_play_actions") or [], ("video_view",))
    hook_pct = round(v3s / impr * 100.0, 1) if impr > 0 else 0.0
    px_purchase = extract_action(actions, ("offsite_conversion.fb_pixel_purchase", "omni_purchase", "purchase"))
    px_lead = extract_action(
        actions,
        ("offsite_conversion.fb_pixel_lead", "omni_complete_registration", "offsite_conversion.fb_pixel_complete_registration", "lead"),
    )
    pixel_forms = max(px_purchase, px_lead)
    page_messages = extract_action(
        actions,
        ("onsite_conversion.messaging_conversation_started_7d", "onsite_conversion.total_messaging_connection"),
    )
    lpv = extract_action(actions, ("landing_page_view", "omni_landing_page_view"))
    freq = round(float(r.get("frequency") or 0.0), 2)
    return {
        "ad_id": str(r.get("ad_id") or ""),
        "ad_name": str(r.get("ad_name") or ""),
        "adset_id": str(r.get("adset_id") or ""),
        "spend": spend,
        "impressions": impr,
        "link_ctr": round(ctr, 2),
        "views_3s": v3s,
        "hook_pct": hook_pct,
        "pixel_forms": pixel_forms,
        "pixel_purchase": px_purchase,
        "pixel_lead": px_lead,
        "page_messages": page_messages,
        "lpv": lpv,
        "frequency": freq,
    }


class MetaFetchError(RuntimeError):
    def __init__(
        self,
        message: str,
        is_network_disconnect: bool = False,
        is_cookie_expired: bool = False,
        is_rate_limited: bool = False,
    ):
        super().__init__(message)
        self.is_network_disconnect = is_network_disconnect
        self.is_cookie_expired = is_cookie_expired
        self.is_rate_limited = is_rate_limited


def run_meta_multi(
    endpoints: dict[str, str],
    timeout_sec: int = 150,
    retries: int = 3,
    retry_sleep: int = 20,
    soft_keys: set[str] | None = None,
) -> dict:
    soft = set(soft_keys or ())
    collected: dict = {}
    pending_eps: dict[str, str] = dict(endpoints)
    failed_errors: dict[str, dict] = {}
    last_err = ""
    net_disc = False
    cookie_exp = False
    rate_lim = False

    for attempt in range(max(1, retries)):
        if not pending_eps:
            break
        with tempfile.TemporaryDirectory(prefix="k5_meta_") as td:
            in_p = Path(td) / "eps.json"
            out_p = Path(td) / "res.json"
            in_p.write_text(json.dumps(pending_eps, ensure_ascii=False), encoding="utf-8")
            env = dict(os.environ)
            try:
                proc = subprocess.run(
                    [PYTHON_BIN, str(META_K5_SCRIPT), "multi", str(in_p), str(out_p)],
                    capture_output=True, text=True, timeout=timeout_sec, check=False, env=env,
                )
            except subprocess.TimeoutExpired as te:
                net_disc = True
                cookie_exp = False
                last_err = f"Timeout {timeout_sec}s khi gọi Meta API (lần {attempt + 1}/{retries}): {te}"
                if attempt < retries - 1:
                    time.sleep(retry_sleep)
                continue
            stdout_s = (proc.stdout or "").strip()
            stderr_s = (proc.stderr or "").strip()
            combined = f"{stdout_s}\n{stderr_s}"
            if "no_token" not in stdout_s and out_p.exists():
                data = json.loads(out_p.read_text(encoding="utf-8"))
                failed_errors = {}
                rate_lim = False
                for k, val in data.items():
                    if isinstance(val, dict) and "error" in val:
                        err_obj = val.get("error") or {}
                        ecode = int(err_obj.get("code") or 0) if isinstance(err_obj, dict) else 0
                        if ecode in (4, 17, 32, 613) or (isinstance(err_obj, dict) and err_obj.get("is_transient")):
                            rate_lim = True
                        failed_errors[k] = err_obj if isinstance(err_obj, dict) else {"message": str(err_obj)}
                    else:
                        collected[k] = val
                        pending_eps.pop(k, None)
                if not pending_eps:
                    return collected
                hard_failed = [k for k in pending_eps if k not in soft]
                err_key_sample = (hard_failed[0] if hard_failed else next(iter(pending_eps)))
                last_err = f"Meta API lỗi ở '{err_key_sample}': {json.dumps(failed_errors.get(err_key_sample, {}), ensure_ascii=False)[:240]}"
                if not hard_failed and attempt >= 1:
                    break
            else:
                net_disc = any(x in combined for x in ("ERR_INTERNET_DISCONNECTED", "ERR_NAME_NOT_RESOLVED", "ERR_NETWORK_CHANGED", "ERR_TIMED_OUT"))
                cookie_exp = ("no_token" in stdout_s or "login_redirect" in combined or "checkpoint" in combined) and not net_disc
                last_err = f"Lỗi lấy Meta (lần {attempt + 1}/{retries}): out={stdout_s[-140:]} err={stderr_s[-220:]}"
        if attempt < retries - 1 and pending_eps:
            time.sleep(retry_sleep)

    if pending_eps and all(k in soft for k in pending_eps) and collected:
        for k in list(pending_eps.keys()):
            collected[k] = {"_soft_error": failed_errors.get(k) or last_err}
        return collected

    raise MetaFetchError(last_err, is_network_disconnect=net_disc, is_cookie_expired=cookie_exp, is_rate_limited=rate_lim)


def quick_check_campaign() -> dict:
    res = run_meta_multi({"campaign": f"{K5_CAMPAIGN_ID}?fields=id,name,status,effective_status,spend_cap"}, timeout_sec=90, retries=2, retry_sleep=10)
    return res.get("campaign") or {}


def fetch_meta_bundle(retries: int = 3, retry_sleep: int = 20) -> dict:
    ins_f = "ad_id,ad_name,adset_id,adset_name,spend,impressions,reach,frequency,inline_link_click_ctr,outbound_clicks_ctr,actions,video_play_actions"
    eps = {
        "account": f"{ACCOUNT_ID}?fields=name,account_status,disable_reason,balance,amount_spent,spend_cap,funding_source_details",
        "campaign": f"{K5_CAMPAIGN_ID}?fields=id,name,status,effective_status,spend_cap,start_time,updated_time,issues_info",
        "adsets": f"{K5_CAMPAIGN_ID}/adsets?fields=id,name,status,effective_status,daily_budget,optimization_goal,promoted_object,issues_info&limit=20",
        "ads": f"{K5_CAMPAIGN_ID}/ads?fields=id,name,status,effective_status,configured_status,adset_id,created_time,updated_time,issues_info,ad_review_feedback,creative{{id,name,title,body,url_tags,object_story_spec}}&limit=50",
        "ins_lifetime": f"{K5_CAMPAIGN_ID}/insights?level=ad&date_preset=maximum&limit=100&fields={ins_f}",
        "ins_today": f"{K5_CAMPAIGN_ID}/insights?level=ad&date_preset=today&limit=100&fields={ins_f}",
        "ins_7d": f"{K5_CAMPAIGN_ID}/insights?level=ad&date_preset=last_7d&limit=100&fields={ins_f}",
        "camp_lifetime": f"{K5_CAMPAIGN_ID}/insights?date_preset=maximum&fields=spend,impressions,reach,actions",
        "camp_today": f"{K5_CAMPAIGN_ID}/insights?date_preset=today&fields=spend,impressions,reach,actions",
        "camp_7d": f"{K5_CAMPAIGN_ID}/insights?date_preset=last_7d&fields=spend,impressions,reach,actions",
    }
    return run_meta_multi(eps, retries=retries, retry_sleep=retry_sleep, soft_keys={"account"})


def _parse_json_safe(raw, default):
    if not raw:
        return default
    if isinstance(raw, (dict, list)):
        return raw
    try:
        return json.loads(raw)
    except Exception:
        return default


def normalize_phone(raw_phone: str) -> str:
    raw = str(raw_phone or "").strip()
    digits = re.sub(r"\D", "", raw)
    if digits.startswith("84") and len(digits) in (11, 12):
        digits = "0" + digits[2:]
    if len(digits) >= 9:
        return digits
    return raw.upper()


def parse_vn_dt(ts_str: str | None) -> dt.datetime | None:
    if not ts_str:
        return None
    s = str(ts_str).strip().replace("Z", "+00:00")
    try:
        d = dt.datetime.fromisoformat(s)
        if d.tzinfo is None:
            return d.replace(tzinfo=VN_TZ)
        return d.astimezone(VN_TZ)
    except Exception:
        try:
            return dt.datetime.strptime(s[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=VN_TZ)
        except Exception:
            return None


def _vnd(x) -> int:
    if isinstance(x, (int, float)):
        return max(0, int(x))
    try:
        return max(0, int(float(x)))
    except (TypeError, ValueError):
        s = re.sub(r"\D", "", str(x or ""))
        return int(s) if s else 0


def _is_test_contact(c: dict, notes_text: str, tags_text: str) -> bool:
    stage = str(c.get("stage") or "").lower()
    if stage in ("archived_test", "archived_unqualified"):
        return True
    phone = normalize_phone(c.get("phone") or "")
    if phone in ("0999999999", "0999999555", "0900000000", "0900000999", "0900000123") or phone.startswith("0900000") or phone.startswith("0999999"):
        return True
    main_blob = f"{c.get('name') or ''} | {c.get('industry') or ''} | {tags_text}"
    if re.search(r"(?i)\btest\b|test_x[oó][aá]|🧪\s*test|sẽ\s*x[oó]a|x[oó]a\s*ngay|không\s*gọi", main_blob):
        return True
    if re.search(r"(?i)test_x[oó][aá]|🧪\s*test", notes_text or ""):
        return True
    return False


def _extract_utm_field(blob: str, field: str) -> str:
    m = re.search(rf"{field}=([^\s|\]\"'&,;]+)", blob)
    return m.group(1).strip() if m else ""


def _canonical_person_name(name: str) -> str:
    s = (name or "").lower().strip()
    s = re.sub(r"^(offline\s*\d+\s*-\s*|k\d+\s*-\s*|ts\.?bs\.?\s*|bs\.?\s*|ds\.?\s*|chị\s+|anh\s+)+", "", s)
    s = re.sub(r"\(.*?\)", "", s)
    s = re.sub(r"\s+", " ", s).strip(" -·")
    # Chuẩn hóa y/i cuối cho Thân Văn Sỹ / Sĩ
    s = re.sub(r"\bsỹ\b", "si", s)
    s = re.sub(r"\bsĩ\b", "si", s)
    return s


def _extract_industry_and_obstacle(c: dict, notes_list: list) -> tuple[str, str]:
    ind = str(c.get("industry") or "").strip()
    clean_ind = ind if (ind and ind.lower() not in ("chưa điền", "không rõ", "none", "null")) else ""
    obstacle = ""
    for n in notes_list:
        if not isinstance(n, dict):
            continue
        txt = str(n.get("text") or "").strip()
        if not clean_ind:
            m_bio = re.search(r"Zalo Bio:\s*([^|\n]+)", txt)
            if m_bio and m_bio.group(1).strip():
                clean_ind = f"Zalo: {m_bio.group(1).strip()[:55]}"
        if n.get("source") == "landing_register" and not obstacle:
            cleaned = re.sub(r"\[UTM:.*?\]", "", txt).strip(" |")
            if cleaned and cleaned.lower() not in ("chưa điền", "none"):
                obstacle = cleaned[:75]
    return (clean_ind or "Chưa rõ ngành"), obstacle


def _extract_call_timing(c: dict, notes_list: list, ov: dict, created_dt: dt.datetime | None, now_vn: dt.datetime, sla_min: int = 60) -> dict:
    stage = str(c.get("stage") or "new").strip().lower()
    call_times: list[dt.datetime] = []
    has_real_call_note = False
    for n in notes_list:
        if not isinstance(n, dict):
            continue
        nsrc = str(n.get("source") or "").lower()
        ntxt = str(n.get("text") or "")
        if nsrc in ("call", "telesale", "zalo_personal"):
            if "đổi tên & cập nhật danh bạ" in ntxt.lower() and "đã gọi" not in ntxt.lower():
                continue
            has_real_call_note = True
            ndt = parse_vn_dt(n.get("timestamp"))
            if ndt and (not created_dt or ndt >= created_dt - dt.timedelta(minutes=5)):
                call_times.append(ndt)

    ov_name_called = "đã gọi" in str(ov.get("name") or "").lower()
    is_called = stage in ("contacted", "negotiating", "enrolled", "unqualified") or has_real_call_note or ov_name_called
    first_call_dt = min(call_times) if call_times else None
    call_delay_min = round((first_call_dt - created_dt).total_seconds() / 60.0, 1) if (first_call_dt and created_dt) else None

    wait_min = round(max(0.0, (now_vn - created_dt).total_seconds() / 60.0), 1) if (created_dt and not is_called) else 0.0
    wait_hours = round(wait_min / 60.0, 1)
    is_overnight = bool(created_dt and (created_dt.hour >= 21 or created_dt.hour < 8))
    sla_breached = False
    if not is_called and created_dt:
        if is_overnight:
            deadline = created_dt.replace(hour=9, minute=30, second=0, microsecond=0)
            if created_dt.hour >= 21:
                deadline += dt.timedelta(days=1)
            sla_breached = now_vn > deadline
        else:
            sla_breached = wait_min > sla_min

    return {
        "is_called": is_called,
        "first_call_at": first_call_dt.isoformat(timespec="minutes") if first_call_dt else None,
        "call_delay_minutes": call_delay_min,
        "wait_minutes": wait_min,
        "wait_hours": wait_hours,
        "is_overnight": is_overnight,
        "sla_breached": sla_breached,
    }


LED_CLOUD_REPO = Path("/Users/vietmac/Documents/CODE/led-fedu-cloud")


def _fetch_led_contacts_d1_r2_fallback() -> list[dict]:
    """Fallback đọc trực tiếp D1 led_cloud_db + merge R2 contact_patches_v14.json khi HTTP Worker gặp 5xx."""
    env = dict(os.environ)
    for _p in ("/opt/homebrew/bin", "/usr/local/bin"):
        if _p not in env.get("PATH", "").split(":"):
            env["PATH"] = f"{_p}:{env.get('PATH', '/usr/bin:/bin')}"

    d1_proc = subprocess.run(
        [
            "npx", "wrangler", "d1", "execute", "led_cloud_db",
            "--remote", "--json",
            "--command", "SELECT * FROM contacts ORDER BY id DESC LIMIT 2000;",
        ],
        cwd=str(LED_CLOUD_REPO),
        capture_output=True, text=True, timeout=60, check=True, env=env,
    )
    d1_payload = json.loads(d1_proc.stdout)
    raw_rows = ((d1_payload[0] if isinstance(d1_payload, list) and d1_payload else {}) or {}).get("results") or []

    patches_map: dict[int, dict] = {}
    with tempfile.TemporaryDirectory(prefix="led_r2_patch_") as td:
        patch_file = Path(td) / "contact_patches_v14.json"
        r2_proc = subprocess.run(
            [
                "npx", "wrangler", "r2", "object", "get",
                "fedu/led-state/contact_patches_v14.json",
                "--file", str(patch_file), "--remote",
            ],
            cwd=str(LED_CLOUD_REPO),
            capture_output=True, text=True, timeout=45, check=False, env=env,
        )
        if r2_proc.returncode == 0 and patch_file.exists():
            r2_data = json.loads(patch_file.read_text(encoding="utf-8"))
            for k, v in ((r2_data or {}).get("patches") or {}).items():
                try:
                    cid = int(k)
                except (TypeError, ValueError):
                    continue
                if cid and isinstance(v, dict) and v.get("stage") != "archived_stu":
                    patches_map[cid] = v

    seen_ids: set[int] = set()
    seen_phones: set[str] = set()
    merged_list: list[dict] = []
    for r in raw_rows:
        if not isinstance(r, dict):
            continue
        cid = int(r.get("id") or 0)
        patch = patches_map.get(cid)
        item = {**r, **patch} if patch else dict(r)
        if cid:
            seen_ids.add(cid)
        ph = str(item.get("phone") or "").strip()
        if ph:
            seen_phones.add(ph)
        merged_list.append(item)

    for cid, patch in patches_map.items():
        if cid in seen_ids:
            continue
        ph = str(patch.get("phone") or "").strip()
        if not ph and patch.get("zalo_url"):
            m = re.search(r"(0\d{9})", str(patch.get("zalo_url")))
            if m:
                ph = m.group(1)
        if ph and ph not in seen_phones:
            merged_list.append({"id": cid, **patch, "phone": ph})
            seen_ids.add(cid)
            seen_phones.add(ph)

    return merged_list


def _fetch_led_contacts_with_source(retries: int = 2, retry_sleep: float = 5.0) -> tuple[list[dict], str]:
    last_exc: Exception | None = None
    total_attempts = max(1, int(retries) + 1)
    should_fallback_d1 = False
    for attempt in range(total_attempts):
        req = urllib.request.Request(
            "https://led.fedu.vn/api/contacts?limit=800",
            headers={"X-LED-PIN": LED_PIN, "User-Agent": "FEDU-K5Report/2.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                return ((json.loads(resp.read().decode("utf-8")) or {}).get("contacts") or []), "http"
        except urllib.error.HTTPError as e:
            last_exc = e
            if e.code >= 500:
                should_fallback_d1 = True
            if e.code < 500 or attempt >= total_attempts - 1:
                break
        except (urllib.error.URLError, TimeoutError, OSError) as e:
            last_exc = e
            should_fallback_d1 = True
            if attempt >= total_attempts - 1:
                break
        time.sleep(retry_sleep)

    if should_fallback_d1 and LED_CLOUD_REPO.exists():
        try:
            fallback_rows = _fetch_led_contacts_d1_r2_fallback()
            if fallback_rows:
                return fallback_rows, "d1_fallback"
        except Exception:
            pass

    if last_exc:
        raise last_exc
    return [], "http"


def _fetch_led_contacts_raw(retries: int = 2, retry_sleep: float = 5.0) -> list[dict]:
    rows, _ = _fetch_led_contacts_with_source(retries=retries, retry_sleep=retry_sleep)
    return rows


def fetch_led_k5_crm(cfg: dict | None = None) -> dict:
    cfg = cfg or load_k5_config()
    launch_iso = cfg.get("campaign_launch_date", "2026-11-30")
    sla_min = int(cfg.get("call_sla_minutes", 60))
    led_retries = int(cfg.get("led_fetch_retries", 2))
    led_retry_sleep = float(cfg.get("led_fetch_retry_sleep_sec", 5))
    now_vn = dt.datetime.now(VN_TZ)
    today_iso = now_vn.date().isoformat()
    week_ago_iso = (now_vn.date() - dt.timedelta(days=7)).isoformat()
    three_days_ago_iso = (now_vn.date() - dt.timedelta(days=3)).isoformat()

    contacts, led_data_source = _fetch_led_contacts_with_source(retries=led_retries, retry_sleep=led_retry_sleep)

    def _sort_priority(c: dict) -> tuple:
        ov = _parse_json_safe(c.get("radar_override"), {})
        paid = _vnd((ov if isinstance(ov, dict) else {}).get("tuition_paid"))
        st = str(c.get("stage") or "").lower()
        return (1 if st == "enrolled" else 0, paid, str(c.get("created_at") or ""))

    contacts_sorted = sorted(contacts, key=_sort_priority, reverse=True)
    seen_phones: set[str] = set()
    seen_org_names: set[str] = set()

    groups: dict[str, list[dict]] = {"ads_utm": [], "form_no_utm": [], "page_after_camp": [], "organic_carryover": []}
    by_utm: dict[str, dict] = {}

    for c in contacts_sorted:
        notes_list = _parse_json_safe(c.get("notes"), [])
        if not isinstance(notes_list, list):
            notes_list = []
        notes_blob = " | ".join(str(n.get("text") or "") for n in notes_list if isinstance(n, dict))
        tags_blob = str(c.get("tags") or "")
        if _is_test_contact(c, notes_blob, tags_blob):
            continue
        if re.search(r"(?i)tránh cộng trùng doanh thu|đã nối sang.*sđt thật", notes_blob):
            continue

        ov = _parse_json_safe(c.get("radar_override"), {})
        if not isinstance(ov, dict):
            ov = {}
        if ov.get("merged_into"):
            continue
        full_blob = f"{notes_blob} | {tags_blob} | {json.dumps(ov, ensure_ascii=False)}"

        cls = str(c.get("class_name") or "").strip()
        course_code = str(ov.get("course_code") or "").strip()
        created_raw = str(c.get("created_at") or "")
        created_date = created_raw[:10]
        src = str(c.get("source") or "").strip()

        utm_content = str(c.get("utm_content") or ov.get("utm_content") or _extract_utm_field(full_blob, "utm_content")).strip()
        utm_campaign = str(c.get("utm_campaign") or ov.get("utm_campaign") or _extract_utm_field(full_blob, "utm_campaign")).strip()
        utm_source = str(c.get("utm_source") or ov.get("utm_source") or _extract_utm_field(full_blob, "utm_source")).strip()

        is_ads_utm = created_date >= launch_iso and (
            utm_campaign == "viet_chay_k5" or utm_content.lower().startswith("k5_") or utm_source == "fb_ads"
        )
        is_form_no_utm = (not is_ads_utm) and created_date >= launch_iso and src == "offline.fedu.vn" and ("Offline 4" not in cls)
        is_page_after_camp = (
            (not is_ads_utm) and (not is_form_no_utm)
            and (ov.get("source_group_hint") == "page_after_camp" or (created_date >= "2026-12-01" and src == "facebook" and str(c.get("phone") or "").strip() and not str(c.get("phone") or "").startswith("FB_")))
        )
        is_org_k5 = (not is_ads_utm) and (not is_form_no_utm) and (not is_page_after_camp) and ("Offline 5" in cls or course_code == "OFF-K5")
        if not (is_ads_utm or is_form_no_utm or is_page_after_camp or is_org_k5):
            continue

        p_key = normalize_phone(c.get("phone") or "") or f"ID_{c.get('id')}"
        if p_key in seen_phones:
            continue
        cname_key = _canonical_person_name(c.get("name") or "")
        if is_org_k5 and cname_key and len(cname_key) >= 5 and cname_key in seen_org_names:
            continue
        seen_phones.add(p_key)
        if is_org_k5 and cname_key:
            seen_org_names.add(cname_key)

        created_dt = parse_vn_dt(created_raw)
        call_info = _extract_call_timing(c, notes_list, ov, created_dt, now_vn, sla_min=sla_min)
        actual_paid = _vnd(ov.get("tuition_paid") or ov.get("tuition_paid_vnd"))
        refunded = _vnd(ov.get("tuition_refunded"))
        net_paid = max(0, actual_paid - refunded)
        tuition_status = str(ov.get("tuition_status") or "").lower().strip()
        stage = str(c.get("stage") or "new").strip().lower()
        refund_flag = (
            tuition_status in ("refunded", "refund", "full_refund", "hoan_tien", "cancelled")
            or stage in ("refunded", "cancelled", "dropped")
        )
        committed = stage == "enrolled" and tuition_status in ("deposit", "paid", "paid_full", "full")
        is_paid = (not refund_flag) and (net_paid > 0 or (committed and actual_paid == 0 and refunded == 0))
        ind_clean, obstacle = _extract_industry_and_obstacle(c, notes_list)

        # Kiểm tra contacted nhưng thiếu kết quả (cờ outcome_missing hoặc contacted > 24h chưa có ghi chú kết quả thật)
        outcome_missing = bool(ov.get("outcome_missing"))
        if stage == "contacted" and not outcome_missing and created_dt and (now_vn - created_dt).total_seconds() > 86400:
            has_substantive_note = any(
                isinstance(n, dict) and n.get("source") in ("telesale", "call", "zalo_personal")
                and len(str(n.get("text") or "")) > 60 and "chưa có ghi chú kết quả" not in str(n.get("text") or "").lower()
                for n in notes_list
            )
            if not has_substantive_note:
                outcome_missing = True

        bucket = (
            "ads_utm" if is_ads_utm else
            ("form_no_utm" if is_form_no_utm else
             ("page_after_camp" if is_page_after_camp else "organic_carryover"))
        )
        item = {
            "id": c.get("id"),
            "name": str(c.get("name") or p_key).strip(),
            "phone": p_key if p_key.startswith("0") else str(c.get("phone") or ""),
            "industry": ind_clean,
            "form_obstacle": obstacle,
            "stage": stage,
            "source": src,
            "class_name": cls,
            "is_carryover_k4": ("chuyển từ k4" in cls.lower() or "chuyển từ k4" in tags_blob.lower()),
            "created_at": created_dt.isoformat(timespec="minutes") if created_dt else created_raw[:16],
            "created_date": created_date,
            "created_hm": created_dt.strftime("%H:%M %d/%m") if created_dt else created_raw[:16],
            "utm_source": utm_source,
            "utm_campaign": utm_campaign,
            "utm_content": utm_content,
            "ad_label": short_ad_label(utm_content) if utm_content else ("Form thiếu UTM" if is_form_no_utm else ("Page sau camp" if is_page_after_camp else "Kênh riêng")),
            "actual_paid_vnd": actual_paid,
            "refunded_vnd": refunded,
            "net_after_refund_vnd": max(0, actual_paid - refunded),
            "is_paid": is_paid,
            "tuition_status": tuition_status,
            "outcome_missing": outcome_missing,
            "bucket": bucket,
            **call_info,
        }
        groups[bucket].append(item)
        if utm_content and is_ads_utm:
            b = by_utm.setdefault(utm_content, {"holds": 0, "holds_today": 0, "called": 0, "unqualified": 0, "negotiating": 0, "paid": 0, "paid_vnd": 0, "paid_names": []})
            b["holds"] += 1
            if created_date == today_iso:
                b["holds_today"] += 1
            if item["is_called"]:
                b["called"] += 1
            if stage == "unqualified":
                b["unqualified"] += 1
            if stage in ("negotiating", "enrolled"):
                b["negotiating"] += 1
            if is_paid:
                b["paid"] += 1
                b["paid_vnd"] += net_paid
                b["paid_names"].append(item["name"])

    for k in groups:
        groups[k].sort(key=lambda x: x["created_at"], reverse=True)

    def _summarize(items: list[dict]) -> dict:
        return {
            "total": len(items),
            "today": sum(1 for x in items if x["created_date"] == today_iso),
            "last_7d": sum(1 for x in items if x["created_date"] >= week_ago_iso),
            "called": sum(1 for x in items if x["is_called"]),
            "uncalled": sum(1 for x in items if not x["is_called"]),
            "unqualified_count": sum(1 for x in items if x["stage"] == "unqualified"),
            "negotiating_count": sum(1 for x in items if x["stage"] == "negotiating"),
            "paid_count": sum(1 for x in items if x["is_paid"]),
            "paid_today": sum(1 for x in items if x["is_paid"] and x["created_date"] == today_iso),
            "actual_paid_vnd": sum(x["actual_paid_vnd"] for x in items),
            "refunded_vnd": sum(x["refunded_vnd"] for x in items),
            "net_after_refund_vnd": sum(x["net_after_refund_vnd"] for x in items),
        }

    s_ads = _summarize(groups["ads_utm"])
    s_no_utm = _summarize(groups["form_no_utm"])
    s_page = _summarize(groups["page_after_camp"])
    s_org = _summarize(groups["organic_carryover"])
    ads_leads_all = groups["ads_utm"] + groups["form_no_utm"]
    uncalled_ads = sorted([x for x in ads_leads_all if not x["is_called"]], key=lambda x: x["wait_minutes"], reverse=True)
    outcome_missing_leads = [x for x in (ads_leads_all + groups["page_after_camp"]) if x.get("outcome_missing")]
    hot_closing_leads = [x for g in ("ads_utm", "form_no_utm", "page_after_camp", "organic_carryover") for x in groups[g] if x["stage"] == "negotiating"]
    delays = [x["call_delay_minutes"] for x in ads_leads_all if x["call_delay_minutes"] is not None]
    recent_3d_day_delays = sorted(
        x["call_delay_minutes"]
        for x in ads_leads_all
        if x["call_delay_minutes"] is not None and x["created_date"] >= three_days_ago_iso and not x.get("is_overnight")
    )
    recent_3d_all_delays = sorted(
        x["call_delay_minutes"]
        for x in ads_leads_all
        if x["call_delay_minutes"] is not None and x["created_date"] >= three_days_ago_iso
    )
    med_pool = recent_3d_day_delays or recent_3d_all_delays
    if med_pool:
        mid = len(med_pool) // 2
        recent_3d_median = round(med_pool[mid] if len(med_pool) % 2 == 1 else (med_pool[mid - 1] + med_pool[mid]) / 2.0, 1)
    else:
        recent_3d_median = None

    return {
        "fetched_at": now_vn.isoformat(timespec="seconds"),
        "data_source": led_data_source,
        "today_iso": today_iso,
        "groups": groups,
        "summary": {
            "ads_utm": s_ads,
            "form_no_utm": s_no_utm,
            "page_after_camp": s_page,
            "organic_carryover": s_org,
            "total_enrolled_k5": s_ads["paid_count"] + s_no_utm["paid_count"] + s_page["paid_count"] + s_org["paid_count"],
            "total_negotiating_k5": len(hot_closing_leads),
            "total_actual_paid_vnd": s_ads["actual_paid_vnd"] + s_no_utm["actual_paid_vnd"] + s_page["actual_paid_vnd"] + s_org["actual_paid_vnd"],
            "total_refunded_vnd": s_ads["refunded_vnd"] + s_no_utm["refunded_vnd"] + s_page["refunded_vnd"] + s_org["refunded_vnd"],
            "total_net_after_refund_vnd": s_ads["net_after_refund_vnd"] + s_no_utm["net_after_refund_vnd"] + s_page["net_after_refund_vnd"] + s_org["net_after_refund_vnd"],
            "uncalled_ads_count": len(uncalled_ads),
            "outcome_missing_count": len(outcome_missing_leads),
            "max_wait_hours": max((x["wait_hours"] for x in uncalled_ads), default=0.0),
            "sla_breached_count": sum(1 for x in uncalled_ads if x["sla_breached"]),
            "avg_call_delay_minutes": round(sum(delays) / len(delays), 1) if delays else None,
            "recent_3d_median_call_delay_minutes": recent_3d_median,
        },
        "uncalled_ads_leads": uncalled_ads,
        "outcome_missing_leads": outcome_missing_leads,
        "hot_closing_leads": hot_closing_leads,
        "by_utm": by_utm,
    }
