#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tầng dữ liệu & khóa an toàn Meta + CRM LED cho bộ theo dõi quảng cáo K5."""
from __future__ import annotations

import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
PYTHON_BIN = sys.executable or "/Library/Frameworks/Python.framework/Versions/3.14/bin/python3"
META_K5_SCRIPT = HERE / "meta_k5.py"
TELE_LOC_SCRIPT = Path("/Users/vietmac/Documents/CODE/Quản gia/tele_loc.py")
TELEGRAM_SCRIPT = Path("/Users/vietmac/Documents/CODE/Quản gia/telegram_notify.py")
RUNTIME_IDS_FILE = Path("/Users/vietmac/Documents/CODE/meta-ads-manager/db/k5_runtime_ids.json")

ACCOUNT_ID = "act_1165709932387415"
K5_CAMPAIGN_ID = "120252834436340283"
K5_MAIN_ADSET_ID = "120252874590030283"
WRONG_PIXEL_ADSET_ID = "120252834512500283"
CAMPAIGN_SPEND_CAP = 7_500_000
TICKET_PRICE_VND = 5_000_000
K5_START_DATE = dt.date(2026, 11, 27)
K5_CLASS_DATE = dt.date(2026, 12, 20)
LED_PIN = os.environ.get("LED_PIN", "0070")

SHORT_AD_LABELS = {
    "K5_01_vid07_thue_ngoai": "Video 07",
    "K5_02_vid05_bat_may_do": "Video 05",
    "K5_03_reel_san_co_50s": "Reel 50s",
}


def short_ad_label(ad_name: str) -> str:
    if ad_name in SHORT_AD_LABELS:
        return SHORT_AD_LABELS[ad_name]
    if ad_name.startswith("K5_IMG_"):
        return "Ảnh " + ad_name[len("K5_IMG_"):][:16]
    s = re.sub(r"^K5_\d+_", "", ad_name or "").strip("_")
    return s[:22] if s else (ad_name or "Bài QC")


def record_machine_issue(desc: str, key: str = "k5_guardrail") -> None:
    if TELE_LOC_SCRIPT.exists():
        subprocess.run(
            [PYTHON_BIN, str(TELE_LOC_SCRIPT), "ghi", key, desc[:550], "k5_guardrail.py"],
            capture_output=True, text=True, timeout=30, check=False,
        )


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
    v3s = extract_action(actions, ("video_view",))
    if v3s == 0:
        v3s = extract_action(r.get("video_play_actions") or [], ("video_view",))
    hook_pct = round(v3s / impr * 100.0, 1) if impr > 0 else 0.0
    pixel_forms = extract_action(actions, ("offsite_conversion.fb_pixel_purchase", "omni_purchase", "purchase"))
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
        "page_messages": page_messages,
        "lpv": lpv,
        "frequency": freq,
    }


def run_meta_multi(endpoints: dict[str, str], timeout_sec: int = 120) -> dict:
    import time
    last_err = ""
    for attempt in range(2):
        with tempfile.TemporaryDirectory(prefix="k5_meta_") as td:
            in_p = Path(td) / "eps.json"
            out_p = Path(td) / "res.json"
            in_p.write_text(json.dumps(endpoints, ensure_ascii=False), encoding="utf-8")
            proc = subprocess.run(
                [PYTHON_BIN, str(META_K5_SCRIPT), "multi", str(in_p), str(out_p)],
                capture_output=True, text=True, timeout=timeout_sec, check=False,
            )
            stdout_s = (proc.stdout or "").strip()
            stderr_s = (proc.stderr or "").strip()
            if "no_token" not in stdout_s and out_p.exists():
                data = json.loads(out_p.read_text(encoding="utf-8"))
                api_err = None
                for k, val in data.items():
                    if isinstance(val, dict) and "error" in val:
                        api_err = f"Meta API lỗi ở '{k}': {json.dumps(val['error'], ensure_ascii=False)[:260]}"
                        break
                if not api_err:
                    return data
                last_err = api_err
            else:
                last_err = f"Cookie Meta hết hạn hoặc timeout tải Ads Manager (rc={proc.returncode}, out={stdout_s[-160:]}, err={stderr_s[-260:]})"
        if attempt == 0:
            time.sleep(3)
    raise RuntimeError(last_err)


def quick_check_campaign() -> dict:
    res = run_meta_multi({"campaign": f"{K5_CAMPAIGN_ID}?fields=id,name,status,effective_status,spend_cap"}, timeout_sec=90)
    return res.get("campaign") or {}


def fetch_meta_bundle() -> dict:
    ins_f = "ad_id,ad_name,adset_id,adset_name,spend,impressions,reach,frequency,inline_link_click_ctr,outbound_clicks_ctr,actions,video_play_actions"
    eps = {
        "account": f"{ACCOUNT_ID}?fields=name,account_status,disable_reason,balance,amount_spent,spend_cap,funding_source_details",
        "campaign": f"{K5_CAMPAIGN_ID}?fields=id,name,status,effective_status,spend_cap,start_time,updated_time,issues_info",
        "adsets": f"{K5_CAMPAIGN_ID}/adsets?fields=id,name,status,effective_status,daily_budget,optimization_goal,promoted_object,issues_info&limit=20",
        "ads": f"{K5_CAMPAIGN_ID}/ads?fields=id,name,status,effective_status,configured_status,adset_id,created_time,updated_time,issues_info,ad_review_feedback,creative{{id,name,title,body,url_tags,object_story_spec}}&limit=50",
        "ins_lifetime": f"{K5_CAMPAIGN_ID}/insights?level=ad&date_preset=maximum&limit=100&fields={ins_f}",
        "ins_today": f"{K5_CAMPAIGN_ID}/insights?level=ad&date_preset=today&limit=100&fields={ins_f}",
        "ins_7d": f"{K5_CAMPAIGN_ID}/insights?level=ad&date_preset=last_7d&limit=100&fields=ad_id,ad_name,adset_id,spend,impressions,reach,frequency,actions",
        "camp_lifetime": f"{K5_CAMPAIGN_ID}/insights?date_preset=maximum&fields=spend,impressions,reach,actions",
        "camp_today": f"{K5_CAMPAIGN_ID}/insights?date_preset=today&fields=spend,impressions,reach,actions",
    }
    return run_meta_multi(eps)


def _parse_json_safe(raw, default):
    if not raw:
        return default
    if isinstance(raw, (dict, list)):
        return raw
    try:
        return json.loads(raw)
    except Exception:
        return default


def _is_test_contact(c: dict, notes_text: str) -> bool:
    name_low = str(c.get("name") or "").lower()
    ind_low = str(c.get("industry") or "").lower()
    phone = str(c.get("phone") or "").strip()
    stage = str(c.get("stage") or "").lower()
    tags_raw = str(c.get("tags") or "").lower()
    if stage in ("archived_test", "unqualified", "archived_unqualified"):
        return True
    if "test_xoá" in tags_raw or "test_xoa" in tags_raw or "🧪 test" in tags_raw:
        return True
    if phone in ("0999999999", "0999999555", "0900000000"):
        return True
    if "test" in name_low and ("xoa" in name_low or "xoá" in name_low or "utm" in name_low or "nhà máy" in name_low or "kiem tra" in name_low):
        return True
    if "test" in ind_low and ("khong goi" in ind_low or "không gọi" in ind_low):
        return True
    return False


def _extract_utm_field(blob: str, field: str) -> str:
    m = re.search(rf"{field}=([^\s|\]\"'&,;]+)", blob)
    return m.group(1).strip() if m else ""


def fetch_led_k5_crm() -> dict:
    req = urllib.request.Request(
        "https://led.fedu.vn/api/contacts?limit=800",
        headers={"X-LED-PIN": LED_PIN, "User-Agent": "FEDU-K5Guardrail/1.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    contacts = payload.get("contacts") or []

    today_iso = dt.date.today().isoformat()
    week_ago_iso = (dt.date.today() - dt.timedelta(days=7)).isoformat()
    by_utm: dict[str, dict] = {}
    holds_today = holds_7d = holds_total = 0
    called_today = called_total = 0
    paid_today = paid_7d = paid_total = 0
    paid_value_total = 0
    paid_contacts: list[dict] = []
    seen_phones: set[str] = set()

    for c in contacts:
        notes_list = _parse_json_safe(c.get("notes"), [])
        notes_blob = " | ".join(str(n.get("text") or "") for n in notes_list if isinstance(n, dict))
        tags_blob = str(c.get("tags") or "")
        ov = _parse_json_safe(c.get("radar_override"), {})
        if not isinstance(ov, dict):
            ov = {}
        full_blob = f"{notes_blob} | {tags_blob} | {json.dumps(ov, ensure_ascii=False)}"

        if _is_test_contact(c, notes_blob):
            continue

        phone = re.sub(r"\D", "", str(c.get("phone") or ""))
        if phone and phone in seen_phones:
            continue

        cls = str(c.get("class_name") or "").strip()
        course_code = str(ov.get("course_code") or "").strip()
        created_date = str(c.get("created_at") or "")[:10]
        updated_date = str(c.get("updated_at") or "")[:10]
        src = str(c.get("source") or "").strip()

        utm_content = str(c.get("utm_content") or ov.get("utm_content") or _extract_utm_field(full_blob, "utm_content")).strip()
        utm_campaign = str(c.get("utm_campaign") or ov.get("utm_campaign") or _extract_utm_field(full_blob, "utm_campaign")).strip()
        utm_source = str(c.get("utm_source") or ov.get("utm_source") or _extract_utm_field(full_blob, "utm_source")).strip()

        is_k5 = (
            cls == "Offline 5"
            or course_code == "OFF-K5"
            or utm_campaign == "viet_chay_k5"
            or utm_content.startswith("K5_")
            or (src == "offline.fedu.vn" and created_date >= K5_START_DATE.isoformat() and cls in ("", "Offline 5"))
        )
        if not is_k5:
            continue
        if phone:
            seen_phones.add(phone)

        stage = str(c.get("stage") or "new").strip().lower()
        has_call_note = any(
            isinstance(n, dict) and str(n.get("source") or "").lower() in ("call", "telesale", "zalo_personal")
            for n in notes_list
        )
        is_called = stage in ("contacted", "negotiating", "enrolled") or has_call_note or ("đã gọi" in str(ov.get("name") or "").lower())

        tuition_paid = int(ov.get("tuition_paid") or ov.get("tuition_paid_vnd") or 0)
        tuition_total = int(ov.get("tuition_total") or ov.get("tuition_price_vnd") or TICKET_PRICE_VND)
        tuition_status = str(ov.get("tuition_status") or "").lower()
        has_deposit_note = bool(re.search(r"(?i)(?<!chưa\s)(?<!không\s)(đã\s+cọc|đã\s+chuyển\s+khoản|sepay-)", notes_blob))
        is_paid = (stage == "enrolled") or (tuition_paid > 0) or (tuition_status in ("deposit", "paid", "full")) or has_deposit_note

        holds_total += 1
        if created_date == today_iso:
            holds_today += 1
        if created_date >= week_ago_iso:
            holds_7d += 1
        if is_called:
            called_total += 1
            if created_date == today_iso or updated_date == today_iso:
                called_today += 1
        if is_paid:
            paid_total += 1
            fin_date = str(ov.get("finance_updated_at") or updated_date)[:10]
            if fin_date == today_iso or created_date == today_iso:
                paid_today += 1
            if fin_date >= week_ago_iso or created_date >= week_ago_iso:
                paid_7d += 1
            seat_val = tuition_paid if tuition_paid >= 4_000_000 else (tuition_total or TICKET_PRICE_VND)
            paid_value_total += seat_val
            paid_contacts.append({
                "id": c.get("id"),
                "name": c.get("name") or phone,
                "phone": phone,
                "utm_content": utm_content,
                "tuition_paid": tuition_paid,
                "seat_value": seat_val,
                "tuition_status": tuition_status or ("paid" if tuition_paid >= 4_000_000 else "deposit"),
            })

        if utm_content:
            b = by_utm.setdefault(utm_content, {"holds": 0, "called": 0, "paid": 0, "paid_names": []})
            b["holds"] += 1
            if is_called:
                b["called"] += 1
            if is_paid:
                b["paid"] += 1
                b["paid_names"].append(str(c.get("name") or phone))

    return {
        "holds_today": holds_today,
        "holds_7d": holds_7d,
        "holds_total": holds_total,
        "called_today": called_today,
        "called_total": called_total,
        "paid_today": paid_today,
        "paid_7d": paid_7d,
        "paid_total": paid_total,
        "paid_value_total": paid_value_total,
        "paid_contacts": paid_contacts,
        "by_utm": by_utm,
    }


def fresh_check_and_pause_ad(ad_id: str, adset_id: str, dry_run: bool = False) -> dict:
    """Fresh-check trực tiếp Meta + LED ngay trước khi tắt bài (chống tắt nhầm & không tắt bài ACTIVE cuối cùng)."""
    ins_f = "ad_id,ad_name,spend,impressions,inline_link_click_ctr,outbound_clicks_ctr,actions,video_play_actions"
    fresh_meta = run_meta_multi({
        "ad": f"{ad_id}?fields=id,name,status,effective_status,campaign_id,adset_id",
        "siblings": f"{adset_id}/ads?fields=id,name,status,effective_status&limit=30",
        "ins": f"{ad_id}/insights?date_preset=maximum&fields={ins_f}",
    })
    ad_obj = fresh_meta.get("ad") or {}
    camp_id = str(ad_obj.get("campaign_id") or "")
    real_adset_id = str(ad_obj.get("adset_id") or adset_id)
    ad_name = str(ad_obj.get("name") or ad_id)
    if camp_id != K5_CAMPAIGN_ID or real_adset_id == WRONG_PIXEL_ADSET_ID:
        return {"ok": False, "aborted": "wrong_campaign_or_adset", "campaign_id": camp_id, "adset_id": real_adset_id}
    if ad_obj.get("effective_status") != "ACTIVE":
        return {"ok": False, "aborted": "not_active", "effective_status": ad_obj.get("effective_status")}

    sibs = (fresh_meta.get("siblings") or {}).get("data") or []
    other_active = [s for s in sibs if str(s.get("id")) != str(ad_id) and s.get("effective_status") in ("ACTIVE", "IN_PROCESS")]
    if not other_active:
        return {"ok": False, "blocked_last_active": True, "ad_id": ad_id, "ad_name": ad_name}

    ins_rows = (fresh_meta.get("ins") or {}).get("data") or []
    m = parse_insight_row(ins_rows[0]) if ins_rows else {}
    fresh_crm = fetch_led_k5_crm()
    crm_b = fresh_crm["by_utm"].get(ad_name) or {}

    sp = int(m.get("spend") or 0)
    px_forms = int(m.get("pixel_forms") or 0)
    msgs = int(m.get("page_messages") or 0)
    hook = float(m.get("hook_pct") or 0.0)
    crm_holds = int(crm_b.get("holds") or 0)
    crm_paid = int(crm_b.get("paid") or 0)
    forms = max(px_forms, crm_holds)

    still_bad = (sp >= 500_000 and forms == 0 and msgs == 0 and hook < 15.0 and crm_paid == 0)
    if not still_bad:
        return {
            "ok": False,
            "aborted": "fresh_check_changed",
            "fresh_metrics": {"spend": sp, "forms": forms, "messages": msgs, "hook_pct": hook, "crm_paid": crm_paid},
        }

    if not dry_run:
        proc = subprocess.run(
            [PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", str(ad_id), json.dumps({"status": "PAUSED"})],
            capture_output=True, text=True, timeout=90, check=False,
        )
        out_j = _parse_json_safe(proc.stdout, {})
        if not out_j.get("success") and "error" in out_j:
            raise RuntimeError(f"POST PAUSED thất bại cho {ad_id}: {proc.stdout[:240]}")

    return {
        "ok": True,
        "ad_id": ad_id,
        "ad_name": ad_name,
        "adset_id": real_adset_id,
        "fresh_metrics": {"spend": sp, "forms": forms, "messages": msgs, "hook_pct": hook, "crm_paid": crm_paid},
        "dry_run": dry_run,
    }
