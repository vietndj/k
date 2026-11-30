#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_guardrail.py — Bộ theo dõi & cầu chì an toàn quảng cáo K5 (VNCreative 01 · 120252834436340283).
Lịch launchd: 09:05, 13:05, 19:45 hằng ngày.
- PAUSED: kiểm cookie buổi sáng xong thì im lặng thoát ngay (trừ khi chạy --dry-run giả lập ACTIVE).
- ACTIVE: ghép Meta (lifetime + hôm nay + freq 7d) với CRM LED theo utm_content = tên bài.
- Xuất k5_evening_digest.json lúc 19:45 để nha_may_suc_khoe.py gộp vào bản tin tối 20:17 (Bot 1, không chuông).
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import subprocess
import traceback
from pathlib import Path

from k5_crm_meta import (
    ACCOUNT_ID,
    CAMPAIGN_SPEND_CAP,
    HERE,
    K5_CAMPAIGN_ID,
    K5_CLASS_DATE,
    K5_MAIN_ADSET_ID,
    K5_START_DATE,
    META_K5_SCRIPT,
    PYTHON_BIN,
    RUNTIME_IDS_FILE,
    TELEGRAM_SCRIPT,
    WRONG_PIXEL_ADSET_ID,
    extract_action,
    fetch_led_k5_crm,
    fetch_meta_bundle,
    fresh_check_and_pause_ad,
    parse_insight_row,
    quick_check_campaign,
    record_machine_issue,
    short_ad_label,
)

ACTION_LOG_FILE = HERE / "k5_action_log.jsonl"
STATE_FILE = HERE / "k5_guardrail_state.json"
PROPOSALS_FILE = HERE / "k5_pending_proposals.json"
DIGEST_FILE = HERE / "k5_evening_digest.json"

MAX_AUTO_PAUSE_PER_DAY = 2
MAX_URGENT_PER_DAY = 2


def fmt_k(vnd: int | float) -> str:
    v = int(round(vnd or 0))
    if v <= 0:
        return "0đ"
    if v < 1_000_000:
        return f"{max(1, round(v / 1000))}k"
    return fmt_tr(v)


def fmt_tr(vnd: int | float) -> str:
    v = float(vnd or 0) / 1_000_000.0
    if v <= 0:
        return "0tr"
    rounded = round(v, 1)
    if abs(rounded - round(rounded)) < 1e-6:
        return f"{int(round(rounded))}tr"
    return f"{rounded:.1f}".replace(".", ",") + "tr"


def load_json(path: Path, default):
    if path.exists():
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            pass
    return default


def save_json(path: Path, data) -> None:
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def log_action(entry: dict) -> None:
    rec = {"ts": dt.datetime.now().isoformat(timespec="seconds"), **entry}
    with open(ACTION_LOG_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")


def send_telegram(bot: str, msg: str, silent: bool = True, buttons: list | None = None, dry_run: bool = False) -> bool:
    if dry_run:
        print(f"\n[DRY-RUN TELEGRAM -> Bot {bot} | silent={silent}]\n{msg}")
        return True
    cmd = [PYTHON_BIN, str(TELEGRAM_SCRIPT), "--bot", str(bot), "--force", "--msg", msg]
    if silent:
        cmd.append("--silent")
    else:
        cmd.append("--loud")
    if buttons:
        cmd.extend(["--buttons-json", json.dumps(buttons, ensure_ascii=False)])
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=60, check=False)
    return proc.returncode == 0


def build_replacement_copy(ad_name: str, creative: dict, fix_kind: str) -> dict:
    spec = (creative.get("object_story_spec") or {}).get("video_data") or {}
    old_title = str(spec.get("title") or creative.get("title") or "").strip()
    old_msg = str(spec.get("message") or creative.get("body") or "").strip()
    if fix_kind == "weak_copy_cta":
        new_title = "Giữ chỗ trước, chưa cần chuyển khoản · Chủ nhật 20/12"
        head = old_msg.split("\n\n")[0] if old_msg else "Tự quay câu chuyện làm nghề thật bằng điện thoại, phần cắt ghép để máy làm."
        new_msg = (
            f"{head}\n\n"
            "Anh chị bấm Đăng ký giữ chỗ trước (chưa thu tiền). Mình gọi hỏi đúng nghề của anh chị xem lớp có hợp không rồi mới nhận:\n"
            "• Chủ nhật 20/12 · 9h–17h tại Long Biên, Hà Nội.\n"
            "• Học phí 5.000.000đ · Hoàn đủ 100% nếu học hết buổi sáng thấy không hợp.\n"
            "https://offline.fedu.vn/"
        )
    else:
        new_title = f"[Mở đầu mới] {old_title[:42]}" if old_title else "3 giây đầu vào thẳng câu khách hay hỏi"
        new_msg = old_msg or "Lớp Offline K5 tại Hà Nội (Chủ nhật 20/12). Giữ chỗ trước, chưa cần chuyển khoản: https://offline.fedu.vn/"
    return {"new_title": new_title, "new_msg": new_msg, "old_title": old_title}


def stage_paused_replacement(ad: dict, fix_kind: str, dry_run: bool = False) -> dict:
    ad_id = str(ad.get("id") or "")
    ad_name = str(ad.get("name") or ad_id)
    adset_id = str(ad.get("adset_id") or K5_MAIN_ADSET_ID)
    cr = ad.get("creative") or {}
    draft = build_replacement_copy(ad_name, cr, fix_kind)
    rep_name = f"{ad_name}_{'copy2' if fix_kind == 'weak_copy_cta' else 'hook2'}"
    result = {
        "source_ad_id": ad_id,
        "source_ad_name": ad_name,
        "adset_id": adset_id,
        "fix_kind": fix_kind,
        "replacement_name": rep_name,
        "draft": draft,
        "status": "PAUSED",
        "created_ad_id": None,
    }
    if dry_run:
        return result

    story = cr.get("object_story_spec") or {}
    vdata = dict(story.get("video_data") or {})
    page_id = story.get("page_id")
    if page_id and vdata.get("video_id") and fix_kind == "weak_copy_cta":
        vdata["title"] = draft["new_title"]
        vdata["message"] = draft["new_msg"]
        c_body = {
            "name": f"{rep_name}_creative",
            "object_story_spec": {"page_id": page_id, "video_data": vdata},
            "url_tags": "utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={{ad.name}}",
        }
        p1 = subprocess.run(
            [PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", f"{ACCOUNT_ID}/adcreatives", json.dumps(c_body, ensure_ascii=False)],
            capture_output=True, text=True, timeout=90, check=False,
        )
        try:
            cid = (json.loads(p1.stdout or "{}") or {}).get("id")
        except Exception:
            cid = None
        if cid:
            a_body = {
                "name": rep_name,
                "adset_id": adset_id,
                "creative": {"creative_id": cid},
                "status": "PAUSED",
            }
            p2 = subprocess.run(
                [PYTHON_BIN, str(META_K5_SCRIPT), "call", "POST", f"{adset_id}/ads", json.dumps(a_body, ensure_ascii=False)],
                capture_output=True, text=True, timeout=90, check=False,
            )
            try:
                result["created_ad_id"] = (json.loads(p2.stdout or "{}") or {}).get("id")
            except Exception:
                pass
    log_action({"action": "stage_paused_replacement", **result})
    return result


def format_digest_lines(
    day_idx: int,
    total_days: int,
    camp_spend_today: int,
    camp_spend_lt: int,
    spend_cap: int,
    crm: dict,
    green_red_parts: list[str],
    yellow_lines: list[str],
    action_labels: list[str],
    ad_summaries: list[str],
    is_monday: bool = False,
    spend_7d: int = 0,
) -> tuple[str, bool]:
    paid_tot = crm["paid_total"]
    paid_str = f"tổng {paid_tot} = {fmt_tr(crm['paid_value_total'])}" if paid_tot > 0 else "tổng 0"
    line1 = f"K5 · Ngày {day_idx}/{total_days} · Tiêu {fmt_k(camp_spend_today)} (tổng {fmt_tr(camp_spend_lt)} / {fmt_tr(spend_cap)})"
    line2 = (
        f"Giữ chỗ {crm['holds_today']} (tổng {crm['holds_total']}) · "
        f"Đã gọi {crm['called_total']} · "
        f"Chuyển khoản {crm['paid_today']} ({paid_str})"
    )
    lines = [line1, line2]
    if green_red_parts:
        lines.append(" · ".join(green_red_parts[:3]))
    elif ad_summaries:
        lines.append(" · ".join(ad_summaries[:3]))

    if yellow_lines:
        lines.append(yellow_lines[0])
    elif is_monday:
        lines.append(
            f"📅 Tuần qua: tiêu {fmt_k(spend_7d)} · giữ chỗ {crm['holds_7d']} · chuyển khoản {crm['paid_7d']}"
        )

    need_anh = bool(action_labels)
    if need_anh:
        btns_txt = " · ".join(f"[{lbl}]" for lbl in action_labels[:2])
        lines.append(f"👉 Anh bấm: {btns_txt}")

    return "\n".join(lines[:5]), need_anh


def run_guardrail(dry_run: bool = False, send_sample: bool = False, check_cookie_only: bool = False) -> int:
    now = dt.datetime.now()
    today = now.date()
    today_iso = today.isoformat()
    state = load_json(STATE_FILE, {
        "sent_urgent_by_date": {},
        "auto_paused_by_date": {},
        "notified_paid_keys": [],
        "created_paused_replacements": {},
        "last_cookie_check": {},
    })
    proposals = load_json(PROPOSALS_FILE, {})

    try:
        if check_cookie_only or (not dry_run and not send_sample):
            camp_quick = quick_check_campaign()
            state["last_cookie_check"] = {"date": today_iso, "time": now.strftime("%H:%M"), "ok": True}
            if check_cookie_only:
                if not dry_run:
                    save_json(STATE_FILE, state)
                print(f"[{now:%H:%M}] Cookie Meta K5 còn sống OK (status={camp_quick.get('effective_status')}).")
                return 0
            if str(camp_quick.get("effective_status") or "PAUSED") != "ACTIVE":
                save_json(STATE_FILE, state)
                save_json(DIGEST_FILE, {"date": today_iso, "updated_at": now.isoformat(timespec="seconds"), "active": False, "need_anh": False, "text": ""})
                print(f"[{now:%Y-%m-%d %H:%M}] Chiến dịch K5 đang {camp_quick.get('effective_status')} (cookie OK) -> im lặng thoát.")
                return 0
        meta = fetch_meta_bundle()
        state["last_cookie_check"] = {"date": today_iso, "time": now.strftime("%H:%M"), "ok": True}
    except Exception as e:
        err_detail = f"Lỗi đọc Meta (cookie/API) lúc {now:%Y-%m-%d %H:%M}: {e}"
        print(f"[k5_guardrail] {err_detail}")
        if not dry_run:
            record_machine_issue(err_detail, key="k5_guardrail")
        return 1

    camp = meta.get("campaign") or {}
    real_camp_eff = str(camp.get("effective_status") or "PAUSED")

    try:
        crm = fetch_led_k5_crm()
    except Exception as e:
        err_detail = f"Lỗi đọc CRM LED lúc {now:%Y-%m-%d %H:%M}: {e}"
        print(f"[k5_guardrail] {err_detail}")
        if not dry_run:
            record_machine_issue(err_detail, key="k5_guardrail")
        return 1

    simulating_active = (real_camp_eff != "ACTIVE")
    acc = meta.get("account") or {}
    adsets_raw = [a for a in ((meta.get("adsets") or {}).get("data") or []) if str(a.get("id")) != WRONG_PIXEL_ADSET_ID]
    adset_eff_map = {str(a.get("id")): str(a.get("effective_status") or "PAUSED") for a in adsets_raw}
    ads_all = [a for a in ((meta.get("ads") or {}).get("data") or []) if str(a.get("adset_id")) != WRONG_PIXEL_ADSET_ID]

    ins_lt_map = {str(r.get("ad_id")): parse_insight_row(r) for r in ((meta.get("ins_lifetime") or {}).get("data") or [])}
    ins_td_map = {str(r.get("ad_id")): parse_insight_row(r) for r in ((meta.get("ins_today") or {}).get("data") or [])}
    ins_7d_map = {str(r.get("ad_id")): parse_insight_row(r) for r in ((meta.get("ins_7d") or {}).get("data") or [])}

    if simulating_active:
        ads_raw = [a for a in ads_all if str(a.get("adset_id")) == K5_MAIN_ADSET_ID and str(a.get("status")) != "ARCHIVED"]
        if not ads_raw:
            ads_raw = list(ads_all)
    else:
        ads_raw = [
            a for a in ads_all
            if (adset_eff_map.get(str(a.get("adset_id")), "PAUSED") == "ACTIVE" and str(a.get("effective_status")) == "ACTIVE")
            or int((ins_lt_map.get(str(a.get("id"))) or {}).get("spend") or 0) > 0
        ]
    rt_primary_ids: set[str] = set()
    if RUNTIME_IDS_FILE.exists():
        try:
            rt_data = json.loads(RUNTIME_IDS_FILE.read_text(encoding="utf-8"))
            rt_primary_ids = {str(v.get("ad_id")) for v in (rt_data.get("ads") or {}).values() if isinstance(v, dict) and v.get("ad_id")}
        except Exception:
            pass
    ads_raw.sort(
        key=lambda x: (
            int((ins_lt_map.get(str(x.get("id"))) or {}).get("spend") or 0),
            1 if str(x.get("id")) in rt_primary_ids else 0,
        ),
        reverse=True,
    )

    camp_lt_rows = (meta.get("camp_lifetime") or {}).get("data") or []
    camp_td_rows = (meta.get("camp_today") or {}).get("data") or []
    camp_spend_lt = round(float(camp_lt_rows[0].get("spend") or 0)) if camp_lt_rows else sum(v["spend"] for v in ins_lt_map.values())
    camp_spend_td = round(float(camp_td_rows[0].get("spend") or 0)) if camp_td_rows else sum(v["spend"] for v in ins_td_map.values())
    camp_impr_td = int(camp_td_rows[0].get("impressions") or 0) if camp_td_rows else sum(v["impressions"] for v in ins_td_map.values())
    spend_7d = sum(v["spend"] for v in ins_7d_map.values())
    spend_cap = int(camp.get("spend_cap") or CAMPAIGN_SPEND_CAP) or CAMPAIGN_SPEND_CAP

    total_daily_budget = sum(
        int(a.get("daily_budget") or 0)
        for a in adsets_raw
        if simulating_active or a.get("effective_status") == "ACTIVE"
    )

    # ── 1. Kiểm tra Tin KHẨN (Bot 2 · Quan Trọng, có chuông, tối đa 2 tin/ngày) ──
    urgent_candidates: list[tuple[str, str]] = []
    acc_status = int(acc.get("account_status") or 1)
    if acc_status != 1:
        urgent_candidates.append(("payment_error", f"🚨 K5 KHẨN: Tài khoản VNCreative 01 báo lỗi trạng thái/thanh toán (account_status={acc_status})."))
    for a in ads_raw:
        eff = str(a.get("effective_status") or "")
        if eff in ("DISAPPROVED", "WITH_ISSUES"):
            urgent_candidates.append((f"disapproved:{a['id']}", f"🚨 K5 KHẨN: Bài {short_ad_label(a.get('name', ''))} bị từ chối hoặc lỗi duyệt ({eff})."))
    if not simulating_active and now.hour >= 12 and camp_impr_td == 0:
        urgent_candidates.append(("zero_impr_noon", "🚨 K5 KHẨN: Chiến dịch K5 đang bật nhưng 0 hiển thị sau 12h trưa."))
    if not simulating_active and total_daily_budget > 0 and camp_spend_td > int(total_daily_budget * 1.5):
        urgent_candidates.append(("overspend_150pct", f"🚨 K5 KHẨN: Chi tiêu hôm nay ({fmt_k(camp_spend_td)}) vượt 150% ngân sách ngày ({fmt_k(total_daily_budget)})."))

    sent_urg_today: list[str] = state.setdefault("sent_urgent_by_date", {}).setdefault(today_iso, [])
    for u_key, u_msg in urgent_candidates:
        if u_key not in sent_urg_today and len(sent_urg_today) < MAX_URGENT_PER_DAY:
            send_telegram("2", u_msg, silent=False, dry_run=dry_run)
            if not dry_run:
                sent_urg_today.append(u_key)
                log_action({"action": "urgent_alert", "key": u_key, "msg": u_msg})

    # ── 2. Đánh giá từng bài quảng cáo theo 4 màu 🔴 🟢 🟡 🟠 ──
    paused_today: list[str] = state.setdefault("auto_paused_by_date", {}).setdefault(today_iso, [])
    green_red_parts: list[str] = []
    yellow_lines: list[str] = []
    action_labels: list[str] = []
    ad_summaries: list[str] = []

    active_by_adset: dict[str, int] = {}
    for a in ads_raw:
        if simulating_active or a.get("effective_status") == "ACTIVE":
            as_id = str(a.get("adset_id") or "")
            active_by_adset[as_id] = active_by_adset.get(as_id, 0) + 1

    for a in ads_raw:
        ad_id = str(a.get("id") or "")
        ad_name = str(a.get("name") or ad_id)
        lbl = short_ad_label(ad_name)
        as_id = str(a.get("adset_id") or K5_MAIN_ADSET_ID)
        ad_eff = str(a.get("effective_status") or "PAUSED")
        is_active = simulating_active or (ad_eff == "ACTIVE")

        m_lt = ins_lt_map.get(ad_id, {})
        m_7d = ins_7d_map.get(ad_id, {})
        crm_b = crm["by_utm"].get(ad_name) or {}

        sp_lt = int(m_lt.get("spend") or 0)
        impr_lt = int(m_lt.get("impressions") or 0)
        ctr_lt = float(m_lt.get("link_ctr") or 0.0)
        hook_lt = float(m_lt.get("hook_pct") or 0.0)
        px_forms = int(m_lt.get("pixel_forms") or 0)
        msgs = int(m_lt.get("page_messages") or 0)
        lpv = int(m_lt.get("lpv") or 0)
        freq_7d = float(m_7d.get("frequency") or m_lt.get("frequency") or 0.0)

        crm_holds = int(crm_b.get("holds") or 0)
        crm_paid = int(crm_b.get("paid") or 0)
        forms = max(px_forms, crm_holds)

        ad_summaries.append(f"{lbl}: {fmt_k(sp_lt)}, {forms} giữ chỗ")

        # 🟠 Nghi trang đích: LPV nhiều (>= 25) nhưng form ~0 -> ghi phiếu, không tắt bài
        suspect_lp = (lpv >= 25 and forms == 0 and msgs == 0)
        if suspect_lp and not dry_run:
            record_machine_issue(
                f"Nghi trang đích offline.fedu.vn: bài {ad_name} có {lpv} LPV (tiêu {fmt_k(sp_lt)}) nhưng 0 form.",
                key="k5_lp_conversion",
            )

        # 🔴 TỰ TẮT: spend >= 500k & 0 form & 0 tin nhắn Page & Hook < 15% & 0 chuyển khoản CRM
        if is_active and not suspect_lp and sp_lt >= 500_000 and forms == 0 and msgs == 0 and hook_lt < 15.0 and crm_paid == 0:
            if len(paused_today) >= MAX_AUTO_PAUSE_PER_DAY:
                green_red_parts.append(f"🔴 {lbl} chạm cắt ({fmt_k(sp_lt)}, đã đủ trần tắt 2 bài/ngày)")
            elif active_by_adset.get(as_id, 1) <= 1:
                green_red_parts.append(f"🔴 {lbl} ({fmt_k(sp_lt)}, 0 form · giữ bài cuối nhóm)")
                action_labels.append(f"Duyệt tắt bài cuối {lbl}")
                if not dry_run:
                    log_action({"action": "pause_blocked_last_active", "ad_id": ad_id, "ad_name": ad_name, "spend": sp_lt})
            else:
                res = fresh_check_and_pause_ad(ad_id, as_id, dry_run=dry_run)
                if res.get("ok"):
                    active_by_adset[as_id] = max(0, active_by_adset.get(as_id, 1) - 1)
                    if not dry_run:
                        paused_today.append(ad_id)
                        log_action({"action": "auto_pause_ad", **res})
                    green_red_parts.append(f"🔴 {lbl} máy đã tắt ({fmt_k(sp_lt)}, 0 form)")
            continue

        # 🟢 ĐANG ĂN: mỗi form <= 300k hoặc có người chuyển khoản -> đề xuất +20% tiền ngày
        if (forms > 0 and sp_lt / forms <= 300_000) or crm_paid > 0:
            p_txt = f", {crm_paid} chuyển khoản" if crm_paid > 0 else ""
            green_red_parts.append(f"🟢 {lbl}: {forms} giữ chỗ{p_txt}")
            prop_key = f"scale20:{as_id}:{today_iso}"
            if prop_key not in proposals:
                proposals[prop_key] = {
                    "type": "propose_scale_20pct",
                    "adset_id": as_id,
                    "trigger_ad": ad_name,
                    "created_at": now.isoformat(timespec="seconds"),
                    "note": "Đề xuất +20% ngân sách ngày (chờ anh Việt duyệt, máy không tự tăng)",
                }
            if f"Tăng +20% nhóm K5" not in action_labels:
                action_labels.append("Tăng +20% nhóm K5")
            continue

        # 🟡 CẦN SỬA (bài đã >= 300k)
        if is_active and sp_lt >= 300_000:
            if hook_lt >= 18.0 and ctr_lt < 1.0:
                if ad_id not in state.setdefault("created_paused_replacements", {}):
                    rep = stage_paused_replacement(a, "weak_copy_cta", dry_run=dry_run)
                    if not dry_run:
                        state["created_paused_replacements"][ad_id] = rep
                        proposals[f"copy:{ad_id}"] = rep
                yellow_lines.append(f"🟡 {lbl}: Hook {hook_lt:.0f}% nhưng ít người bấm → đã soạn chữ mới, chờ anh")
                action_labels.append(f"Duyệt chữ mới {lbl}")
            elif hook_lt < 15.0 and ctr_lt >= 1.0:
                if ad_id not in state.setdefault("created_paused_replacements", {}):
                    rep = stage_paused_replacement(a, "weak_hook_thumb", dry_run=dry_run)
                    if not dry_run:
                        state["created_paused_replacements"][ad_id] = rep
                        proposals[f"hook:{ad_id}"] = rep
                yellow_lines.append(f"🟡 {lbl}: CTR {ctr_lt:.1f}% ổn nhưng Hook {hook_lt:.0f}% thấp → đã soạn mở đầu mới, chờ anh")
                action_labels.append(f"Duyệt mở đầu mới {lbl}")

    # ── 3. Tin Vui: có người chuyển khoản ghép được với bài quảng cáo (Bot 1, không chuông) ──
    notified_paid: list[str] = state.setdefault("notified_paid_keys", [])
    known_ad_names = {str(a.get("name") or "") for a in ads_raw}
    for pc in crm["paid_contacts"]:
        u_name = pc.get("utm_content") or ""
        p_key = f"{pc.get('phone') or pc.get('id')}:{u_name}"
        if u_name and (u_name in known_ad_names or u_name.startswith("K5_")) and p_key not in notified_paid:
            joy_msg = (
                f"🎉 Tin vui K5: {pc['name']} vừa chuyển khoản ({fmt_tr(pc['tuition_paid'] or pc['seat_value'])}) "
                f"từ bài {short_ad_label(u_name)} ({u_name})."
            )
            send_telegram("1", joy_msg, silent=True, dry_run=dry_run)
            if not dry_run:
                notified_paid.append(p_key)
                log_action({"action": "joy_paid_alert", "contact": pc, "ad_name": u_name})

    # ── 4. Kết xuất Bản tin 5 dòng (gộp vào bản tin tối 20:17) ──
    total_days = max(1, (K5_CLASS_DATE - K5_START_DATE).days + 1)
    day_idx = max(1, min(total_days, (today - K5_START_DATE).days + 1))
    digest_text, need_anh = format_digest_lines(
        day_idx=day_idx,
        total_days=total_days,
        camp_spend_today=camp_spend_td,
        camp_spend_lt=camp_spend_lt,
        spend_cap=spend_cap,
        crm=crm,
        green_red_parts=green_red_parts,
        yellow_lines=yellow_lines,
        action_labels=action_labels,
        ad_summaries=ad_summaries,
        is_monday=(today.weekday() == 0),
        spend_7d=spend_7d,
    )

    print("=== K5 GUARDRAIL DIGEST ===")
    if simulating_active:
        print("(Chế độ giả lập ACTIVE trên dữ liệu thật — chiến dịch thật trên Meta vẫn đang PAUSED)")
    print(digest_text)

    if not dry_run:
        save_json(STATE_FILE, state)
        save_json(PROPOSALS_FILE, proposals)
        save_json(DIGEST_FILE, {
            "date": today_iso,
            "updated_at": now.isoformat(timespec="seconds"),
            "active": True,
            "need_anh": need_anh,
            "action_labels": action_labels,
            "text": digest_text,
        })

    if send_sample:
        sample_msg = f"📋 <b>MẪU — chưa chạy (chiến dịch K5 vẫn đang PAUSED)</b>\n\n{digest_text}"
        send_telegram("1", sample_msg, silent=True, dry_run=False)

    return 0


def main() -> None:
    ap = argparse.ArgumentParser(description="Bộ theo dõi & cầu chì an toàn quảng cáo K5")
    ap.add_argument("--dry-run", action="store_true", help="Chạy thử trên dữ liệu thật (giả lập ACTIVE nếu đang PAUSED), không ghi/tắt thật")
    ap.add_argument("--send-sample", action="store_true", help="Gửi bản tin 5 dòng MẪU (chưa chạy) qua Telegram Bot 1 không chuông")
    ap.add_argument("--check-cookie", action="store_true", help="Chỉ kiểm tra cookie Chrome Meta còn sống")
    args = ap.parse_args()
    try:
        rc = run_guardrail(dry_run=args.dry_run, send_sample=args.send_sample, check_cookie_only=args.check_cookie)
        raise SystemExit(rc)
    except SystemExit:
        raise
    except Exception as e:
        tb = traceback.format_exc()[-400:]
        if not args.dry_run:
            record_machine_issue(f"Uncaught exception trong k5_guardrail: {e}\n{tb}", key="k5_guardrail")
        print(f"[k5_guardrail ERROR] {e}\n{tb}")
        raise SystemExit(1)


if __name__ == "__main__":
    main()
