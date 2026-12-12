#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_alert_actions.py — Bộ Phương Án Thực Thi 1-Chạm & Tự Mở Luồng Xử Lý Cảnh Báo Quảng Cáo K5.
Kiến trúc Hybrid 2 Tầng (Hội ý Gemini × Quân 2 Opus 5.5 · 09/12/2026):
  - Tầng 1: Cảnh báo rõ hành động (tắt bài chạm ngưỡng, lệch Pixel/LED khớp đúng 1 khách thiếu UTM cùng ngày)
            -> Chẩn đoán sẵn + gắn nút Inline Keyboard 1-chạm trên Bot 2 (SQLite atomic, chống bấm đúp, có hoàn tác).
  - Tầng 2: Cảnh báo chưa rõ / lỗi duyệt / kẹt 0đ / vượt tiêu / lỗi hệ thống sau tự cứu cookie
            -> Gộp mở tối đa 1 luồng Antigravity gắn thẳng dưới tin cảnh báo (user_msg_id=alert_msg_id, Read-Only).
  - Chặn cứng Ranh Giới Đỏ #1: Máy tuyệt đối không tự sửa/tắt bài Meta Ads khi anh Việt chưa bấm nút duyệt.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import html
import json
import os
import re
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

QUANGIA_DIR = "/Users/vietmac/Documents/CODE/Quản gia"
if QUANGIA_DIR not in sys.path:
    sys.path.insert(0, QUANGIA_DIR)

from quangia_v2 import config as qg_config  # noqa: E402
from quangia_v2 import store as qg_store    # noqa: E402
from quangia_v2 import tg as qg_tg          # noqa: E402
import telegram_notify as tn                # noqa: E402

from k5_crm_meta import (                   # noqa: E402
    ACCOUNT_ID,
    HERE,
    LED_PIN,
    META_K5_SCRIPT,
    PYTHON_BIN,
    VN_TZ,
    _parse_json_safe,
    parse_insight_row,
    run_meta_multi,
)
import meta_k5                              # noqa: E402

OWNER_CHAT_ID = int(qg_config.OWNER_CHAT_ID)
BARE_LP_URL_RE = re.compile(r"https?://(?:www\.)?offline\.fedu\.vn[^\s\"'<>]*", re.IGNORECASE)


def _esc(val: object) -> str:
    return html.escape(str(val or ""))


def safe_truncate_html(msg: str, limit: int = 3850) -> str:
    """Cắt tin theo ranh giới dòng để không bao giờ cắt vỡ thẻ HTML giữa chừng."""
    text = str(msg or "").strip()
    if len(text) <= limit:
        return text
    lines = text.splitlines()
    kept: list[str] = []
    cur_len = 0
    suffix = "\n<i>… (xem chi tiết trên ads.fedu.vn)</i>"
    budget = max(200, limit - len(suffix))
    for ln in lines:
        add_len = len(ln) + (1 if kept else 0)
        if cur_len + add_len > budget:
            if not kept:
                cut = ln[:budget]
                lt_idx = cut.rfind("<")
                gt_idx = cut.rfind(">")
                if lt_idx > gt_idx:
                    cut = cut[:lt_idx]
                kept.append(cut)
            break
        kept.append(ln)
        cur_len += add_len
    return "\n".join(kept) + suffix


def send_bot2_rich(
    msg: str,
    cfg: dict,
    buttons: list | None = None,
    silent: bool = False,
    reply_to: int | None = None,
    dry_run: bool = False,
) -> int:
    """Gửi tin Bot 2 kèm Inline Keyboard Buttons và trả về message_id thật (>0 nếu thành công, 0 nếu lỗi)."""
    safe_msg = safe_truncate_html(msg, limit=3850)
    bot_key = str(cfg.get("telegram_bot", "2") or "2").strip()
    if dry_run:
        print(f"\n=== [DRY-RUN BOT {bot_key} | silent={silent} | reply_to={reply_to}] ===\n{safe_msg}")
        if buttons:
            print(f"--- [BUTTONS] ---\n{json.dumps(buttons, ensure_ascii=False, indent=2)}")
        print("===============================")
        return 999999
    try:
        with qg_tg.bot_scope(bot_key):
            res = qg_tg.send_text(
                OWNER_CHAT_ID,
                safe_msg,
                reply_to=reply_to,
                buttons=buttons,
                silent=silent,
                bot_key=bot_key,
            )
        mid = int((res or {}).get("message_id") or 0) if isinstance(res, dict) else 0
        if mid > 0:
            try:
                b_lbl = (tn.BOTS.get(bot_key) or {}).get("name", f"Bot {bot_key}")
                tn._record_send_audit(bot_key, b_lbl, "msg", silent, safe_msg)
            except Exception:
                pass
        return mid
    except Exception as e:
        print(f"[k5_alert_actions] Lỗi gửi Bot {bot_key}: {e}")
        return 0


def try_self_heal_meta_cookie() -> bool:
    """Tự làm mới cookie Facebook từ Chrome và kiểm tra lại kết nối trước khi báo lỗi hệ thống cho anh Việt."""
    try:
        cookies, src = meta_k5.load_fb_cookies(force_refresh=True)
        if not cookies:
            return False
        if meta_k5.PERSIST_TOKEN_FILE.exists():
            try:
                meta_k5.PERSIST_TOKEN_FILE.unlink()
            except OSError:
                pass
        proc = subprocess.run(
            [PYTHON_BIN, str(META_K5_SCRIPT), "call", "GET", f"{ACCOUNT_ID}?fields=id,account_status"],
            capture_output=True,
            text=True,
            timeout=95,
            check=False,
        )
        out = (proc.stdout or "").strip()
        if not out or "no_token" in out:
            return False
        parsed = json.loads(out)
        return bool(isinstance(parsed, dict) and parsed.get("id") and "error" not in parsed)
    except Exception:
        return False


def inspect_ad_pixel_mismatch(ad_item: dict, crm: dict) -> dict:
    """Tra ngày nổ Pixel form thật trên Meta + kiểm link trần thiếu UTM trong bài + lọc ứng viên form_no_utm đúng ngày."""
    ad_id = str(ad_item.get("ad_id") or "").strip()
    lead_dates: list[str] = []
    has_bare_body_link = False
    url_tags = ""
    created_date = ""
    if ad_id:
        try:
            res = run_meta_multi(
                {
                    "ad": f"{ad_id}?fields=id,name,created_time,creative{{id,url_tags,object_story_spec}}",
                    "ins_14d": f"{ad_id}/insights?date_preset=last_14d&time_increment=1&fields=date_start,actions",
                    "ins_td": f"{ad_id}/insights?date_preset=today&fields=date_start,actions",
                },
                timeout_sec=60,
                retries=1,
            )
            ad_obj = res.get("ad") or {}
            created_date = str(ad_obj.get("created_time") or "")[:10]
            cr = ad_obj.get("creative") or {}
            url_tags = str(cr.get("url_tags") or "")
            spec = cr.get("object_story_spec") or {}
            body_msg = str(
                ((spec.get("video_data") or {}).get("message"))
                or ((spec.get("link_data") or {}).get("message"))
                or ((spec.get("photo_data") or {}).get("caption"))
                or ""
            )
            for m_url in BARE_LP_URL_RE.findall(body_msg):
                if "utm_" not in m_url.lower():
                    has_bare_body_link = True
                    break
            rows = ((res.get("ins_14d") or {}).get("data") or []) + ((res.get("ins_td") or {}).get("data") or [])
            for r in rows:
                p_row = parse_insight_row(r)
                d_iso = str(r.get("date_start") or "")[:10]
                if d_iso and int(p_row.get("pixel_forms") or 0) > 0 and d_iso not in lead_dates:
                    lead_dates.append(d_iso)
            lead_dates.sort()
        except Exception:
            pass

    no_utm_list = list((crm.get("groups") or {}).get("form_no_utm") or [])
    if lead_dates:
        cands = [x for x in no_utm_list if str(x.get("created_date") or "") in lead_dates]
    elif created_date:
        cands = [x for x in no_utm_list if str(x.get("created_date") or "") >= created_date]
    else:
        cands = [x for x in no_utm_list if str(x.get("created_date") or "") == str(crm.get("today_iso") or "")]
    return {
        "lead_dates": lead_dates,
        "url_tags": url_tags,
        "has_bare_body_link": has_bare_body_link,
        "candidates": cands,
    }


def _make_prop_id(prefix: str, seed: str) -> str:
    h = hashlib.md5(f"{seed}:{time.time_ns()}".encode("utf-8")).hexdigest()[:8]
    return f"{prefix}_{h}"


def _build_ads_thread_prompt(items: list[dict], mode: str) -> str:
    bullets = "\n".join(f"- [{it.get('category', 'alert')}] {it.get('detail', '')}" for it in items)
    return (
        f"[CẢNH BÁO QUẢNG CÁO K5 TỰ ĐỘNG · ca={mode}]\n"
        f"Các cảnh báo vừa phát sinh trên Bot 2 cần điều tra gốc rễ và đưa phương án thực thi ngay cho anh Việt:\n"
        f"{bullets}\n\n"
        "YÊU CẦU THỰC THI (0 MA SÁT — BẮT BUỘC TUÂN THỦ):\n"
        "1. Đọc ngay `/Users/vietmac/Documents/CODE/k/k5_ads/k5_snapshot.json` (trích bằng python/jq, không read_file tràn >60KB) "
        "và kiểm tra trực tiếp Meta API / LED CRM nếu cần. Khi chạy mọi lệnh shell tới `meta_k5.py`, BẮT BUỘC đặt `ADS_ALERT_READONLY=1`.\n"
        "2. TUYỆT ĐỐI CẤM tự bật/tắt/đổi ngân sách/sửa quảng cáo trên Meta Ads (Ranh Giới Đỏ #1) và CẤM gọi `telegram_notify.py` "
        "(hệ thống sẽ tự gửi câu trả lời cuối của em thẳng dưới tin cảnh báo trên Bot 2).\n"
        "3. Mở đầu bằng 1–2 dòng kết luận nguyên nhân thật (kèm số đo), sau đó đưa 1 Phương án thực thi tối ưu + 1 Nhánh dự phòng "
        "rõ ràng để anh Việt chỉ cần nhắn lại 1 chữ ('duyệt' / 'làm PA1') ngay tại luồng này là thực thi."
    )


def prepare_alert_plan(ev: dict, crm: dict, cfg: dict, mode: str, dry_run: bool = False) -> dict:
    """
    Thu gom cảnh báo hành động cho cả 4 ca (morning/watch/noon/night).
    Trả về: {plan_lines, buttons, proposal_ids, thread_items, has_new_actionables}.
    """
    plan_lines: list[str] = []
    buttons: list[list[dict]] = []
    proposal_ids: list[str] = []
    thread_items: list[dict] = []
    is_periodic = mode in ("noon", "night")
    cooldown = 21600.0  # 6 giờ chống lặp đề xuất / luồng

    # 1. Đề nghị tắt bài (EARLY_TECH / PROB_CUT) -> Phương án rõ + Nút tắt 1 chạm (không tự mở luồng)
    ad_map = {str(a.get("ad_id") or ""): a for a in (ev.get("ads") or [])}
    for rec_c in (ev.get("cut_records") or []):
        aid = str(rec_c.get("ad_id") or "").strip()
        tier = str(rec_c.get("tier") or "CUT").strip()
        if not aid:
            continue
        sig = f"cut:{aid}:{tier}"
        if qg_store.is_ads_sig_suppressed(sig, cooldown_sec=cooldown):
            continue
        a_obj = ad_map.get(aid) or {}
        lbl = str(a_obj.get("label") or aid)
        aname = str(a_obj.get("ad_name") or aid)
        summary = str(rec_c.get("summary") or lbl)
        pid = _make_prop_id("cut", sig)
        if not dry_run:
            qg_store.create_ads_proposal(
                prop_id=pid,
                sig=sig,
                kind="pause_ad",
                target_id=aid,
                target_label=lbl,
                payload={"ad_id": aid, "ad_name": aname, "ad_label": lbl, "tier": tier, "summary": summary},
                ttl_sec=172800.0,
            )
        proposal_ids.append(pid)
        plan_lines.append(
            f"👉 <b>Phương án ({_esc(lbl)}):</b> Chuyển bài sang <code>PAUSED</code> để giữ ngân sách ({_esc(summary)}). Bấm nút dưới để duyệt tắt 1 chạm."
        )
        buttons.append([
            {"text": f"⏸️ Duyệt TẮT {lbl[:16]}", "callback_data": f"ads_act:{pid}"},
            {"text": "⏳ Hoãn 24h", "callback_data": f"ads_snooze:{pid}"},
            {"text": "💬 Mở luồng", "callback_data": f"ads_thread:{pid}"},
        ])

    # 2. Lệch Pixel/LED -> Tra ngày nổ Pixel thật; đúng 1 ứng viên thì nút gắn UTM 1 chạm, 0 hoặc >=2 ứng viên thì tự mở luồng
    for a in (ev.get("ads") or []):
        px_lt = int(a.get("pixel_forms_lt") or 0)
        led_lt = int(a.get("led_holds_lt") or 0)
        if px_lt <= led_lt:
            continue
        aid = str(a.get("ad_id") or "").strip()
        lbl = str(a.get("label") or aid)
        aname = str(a.get("ad_name") or aid)
        sig = f"mm:{aid}:{px_lt}:{led_lt}"
        if qg_store.is_ads_sig_suppressed(sig, cooldown_sec=cooldown):
            continue
        diag = inspect_ad_pixel_mismatch(a, crm)
        cands = diag["candidates"]
        dates_s = ", ".join(diag["lead_dates"]) if diag["lead_dates"] else "gần nhất"
        cause_s = (
            "nút CTA có UTM nhưng link trần <code>offline.fedu.vn</code> cuối bài chữ không gắn UTM (sửa chữ bài đang chạy sẽ bị duyệt lại)"
            if diag["has_bare_body_link"]
            else "khách vào lại bằng trình duyệt ngoài hoặc rớt tham số UTM"
        )
        if len(cands) == 1:
            c0 = cands[0]
            pid = _make_prop_id("utm", sig)
            if not dry_run:
                qg_store.create_ads_proposal(
                    prop_id=pid,
                    sig=sig,
                    kind="link_utm",
                    target_id=str(c0["id"]),
                    target_label=str(c0["name"]),
                    payload={
                        "contact_id": int(c0["id"]),
                        "contact_name": str(c0["name"]),
                        "phone": str(c0.get("phone") or ""),
                        "ad_id": aid,
                        "ad_name": aname,
                        "ad_label": lbl,
                        "lead_dates": diag["lead_dates"],
                    },
                    ttl_sec=172800.0,
                )
            proposal_ids.append(pid)
            plan_lines.append(
                f"👉 <b>Phương án ({_esc(lbl)}):</b> Pixel nổ ngày <b>{_esc(dates_s)}</b> khớp đúng 1 khách thiếu UTM là "
                f"<b>{_esc(c0['name'])}</b> (<code>{_esc(c0.get('phone', ''))}</code> · ĐK {_esc(c0.get('created_hm', ''))}) — do {cause_s}. "
                f"Đề nghị gắn UTM bài này vào sổ LED của khách (0 đụng bài QC đang chạy)."
            )
            short_person = str(c0["name"]).split("(")[0].strip()[:14] or "khách"
            buttons.append([
                {"text": f"🔗 Gắn UTM cho {short_person}", "callback_data": f"ads_act:{pid}"},
                {"text": "⏭️ Bỏ qua", "callback_data": f"ads_ign:{pid}"},
                {"text": "💬 Mở luồng", "callback_data": f"ads_thread:{pid}"},
            ])
        else:
            pid = _make_prop_id("inv", sig)
            detail = (
                f"Lệch Pixel/LED ở {lbl} (`{aname}`, ad_id={aid}): Pixel={px_lt} > LED={led_lt}, "
                f"ngày Pixel={dates_s}, số ứng viên thiếu UTM cùng ngày={len(cands)}, bare_link_in_body={diag['has_bare_body_link']}."
            )
            if not dry_run:
                qg_store.create_ads_proposal(pid, sig, "investigate", target_id=aid, target_label=lbl, payload={"detail": detail}, ttl_sec=86400.0)
            proposal_ids.append(pid)
            plan_lines.append(
                f"👉 <b>Phương án ({_esc(lbl)}):</b> Lệch Pixel ({px_lt}) > LED ({led_lt}) ngày {_esc(dates_s)} có {len(cands)} ứng viên thiếu UTM — "
                f"em tự mở luồng kiểm tra sâu ngay dưới tin này."
            )
            thread_items.append({"category": "pixel_mismatch", "sig": sig, "detail": detail})

    # 3. Cảnh báo kỹ thuật / vận hành chưa rõ hành động đơn -> Tự gộp mở 1 luồng điều tra
    extra_checks: list[tuple[str, str, str]] = []
    for iss in (ev.get("urgent_issues") or []):
        h_iss = hashlib.md5(iss.encode("utf-8")).hexdigest()[:10]
        extra_checks.append(("urgent", f"urg:{h_iss}", iss))
    for st_lbl in (ev.get("stalled_ads") or []):
        extra_checks.append(("stalled_0d", f"stall:{st_lbl}:{crm.get('today_iso', '')}", f"Nhóm riêng {st_lbl} đang bật nhưng kẹt 0đ phân phối hôm nay."))
    if not is_periodic:
        for sv_lbl in (ev.get("starved_ads") or []):
            extra_checks.append(("starved", f"starv:{sv_lbl}:{crm.get('today_iso', '')}", f"Bài {sv_lbl} chỉ số tốt nhưng bị bài cùng nhóm giành hết ngân sách hôm nay."))

    for cat, sig, detail in extra_checks:
        if qg_store.is_ads_sig_suppressed(sig, cooldown_sec=cooldown):
            continue
        pid = _make_prop_id("inv", sig)
        if not dry_run:
            qg_store.create_ads_proposal(pid, sig, "investigate", target_id=cat, target_label=cat, payload={"detail": detail}, ttl_sec=86400.0)
        proposal_ids.append(pid)
        thread_items.append({"category": cat, "sig": sig, "detail": detail})

    if thread_items:
        plan_lines.append("🧠 <i>Hệ thống đang tự mở 1 luồng Antigravity điều tra &amp; trả phương án thực thi ngay dưới tin này.</i>")

    return {
        "plan_lines": plan_lines,
        "buttons": buttons[:8],
        "proposal_ids": proposal_ids,
        "thread_items": thread_items,
        "has_new_actionables": bool(plan_lines or buttons or thread_items),
    }


def _spawn_ads_job(alert_msg_id: int, prompt: str, bot_key: str = "2", ack_text: str = "🎯 Đang mở luồng kiểm tra sâu & lên phương án thực thi...") -> int:
    ack_id = 0
    if not getattr(qg_config, "QUIET_PROGRESS", True):
        try:
            with qg_tg.bot_scope(bot_key):
                ack_res = qg_tg.send_text(OWNER_CHAT_ID, ack_text, reply_to=alert_msg_id, silent=True, bot_key=bot_key)
                if isinstance(ack_res, dict):
                    ack_id = int(ack_res.get("message_id") or 0)
        except Exception:
            ack_id = 0
    jid = qg_store.create_job(
        intent="ads_alert",
        skill="ads-radar",
        icon="🎯",
        label="Phương án Ads",
        content=prompt,
        media_json=None,
        user_msg_id=int(alert_msg_id),
        ack_msg_id=ack_id,
        continue_conv=None,
        turns=0,
        bot_key=bot_key,
    )
    return int(jid or 0)


def finalize_after_send(alert_msg_id: int, plan: dict, cfg: dict, mode: str, dry_run: bool = False) -> int:
    """Sau khi gửi tin thành công (alert_msg_id > 0): gắn msg_id cho các nút đề xuất và mở tối đa 1 luồng điều tra nếu cần."""
    if dry_run or alert_msg_id <= 0:
        return 0
    for pid in (plan.get("proposal_ids") or []):
        qg_store.attach_ads_proposal_delivery(pid, tg_msg_id=alert_msg_id)
    t_items = plan.get("thread_items") or []
    if not t_items:
        return 0
    max_daily = int(cfg.get("max_auto_ads_threads_24h", 4))
    if qg_store.count_ads_alert_jobs_24h() >= max_daily:
        return 0
    bot_key = str(cfg.get("telegram_bot", "2") or "2").strip()
    prompt = _build_ads_thread_prompt(t_items, mode)
    jid = _spawn_ads_job(alert_msg_id, prompt, bot_key=bot_key)
    for pid in (plan.get("proposal_ids") or []):
        qg_store.attach_ads_proposal_delivery(pid, job_id=jid)
    return jid


def spawn_system_error_thread(alert_msg_id: int, err_key: str, err_msg: str, cfg: dict) -> int:
    if alert_msg_id <= 0 or qg_store.count_ads_alert_jobs_24h() >= int(cfg.get("max_auto_ads_threads_24h", 4)):
        return 0
    sig = f"syserr:{err_key}:{dt.datetime.now(VN_TZ):%Y-%m-%d-%H}"
    if qg_store.is_ads_sig_suppressed(sig, cooldown_sec=10800.0):
        return 0
    pid = _make_prop_id("err", sig)
    qg_store.create_ads_proposal(pid, sig, "investigate", target_id=err_key, target_label=err_key, payload={"err": err_msg[:300]}, ttl_sec=43200.0)
    qg_store.attach_ads_proposal_delivery(pid, tg_msg_id=alert_msg_id)
    items = [{"category": f"system_error:{err_key}", "detail": f"Lỗi hệ thống báo cáo K5 (tự làm mới cookie chưa qua): {err_msg[:350]}"}]
    jid = _spawn_ads_job(alert_msg_id, _build_ads_thread_prompt(items, "system_error"), bot_key=str(cfg.get("telegram_bot", "2") or "2"))
    qg_store.attach_ads_proposal_delivery(pid, job_id=jid)
    return jid


def _execute_link_utm(prop: dict) -> tuple[bool, str, dict]:
    payload = json.loads(prop.get("payload_json") or "{}")
    cid = int(payload.get("contact_id") or prop.get("target_id") or 0)
    ad_name = str(payload.get("ad_name") or "").strip()
    ad_label = str(payload.get("ad_label") or ad_name)
    if not cid or not ad_name:
        return False, "Thiếu contact_id hoặc ad_name trong đề xuất.", {}
    req = urllib.request.Request("https://led.fedu.vn/api/contacts?limit=800", headers={"X-LED-PIN": LED_PIN, "User-Agent": "FEDU-K5Alert/1.0"})
    contacts = (json.loads(urllib.request.urlopen(req, timeout=15).read().decode("utf-8")) or {}).get("contacts") or []
    row = next((c for c in contacts if int(c.get("id") or 0) == cid), None)
    if not row:
        return False, f"Không tìm thấy khách #{cid} trên LED.", {}
    prev_ov = _parse_json_safe(row.get("radar_override"), {})
    if not isinstance(prev_ov, dict):
        prev_ov = {}
    undo_data = {"contact_id": cid, "stage": row.get("stage") or "new", "prev_radar_override": json.loads(json.dumps(prev_ov))}
    new_ov = dict(prev_ov)
    new_ov["utm_source"] = "fb_ads"
    new_ov["utm_campaign"] = "viet_chay_k5"
    new_ov["utm_content"] = ad_name
    new_ov["utm_linked_by"] = f"telegram_1tap:{prop['id']}"
    body = {
        "stage": row.get("stage") or "new",
        "note": f"🔗 [Gắn UTM 1 chạm] Đối khớp về bài {ad_label} ({ad_name})",
        "radar_override": new_ov,
        "author": "Anh Việt",
    }
    r_put = urllib.request.Request(
        f"https://led.fedu.vn/api/contacts/{cid}/stage",
        method="PUT",
        data=json.dumps(body, ensure_ascii=False).encode("utf-8"),
        headers={"X-LED-PIN": LED_PIN, "Content-Type": "application/json", "User-Agent": "FEDU-K5Alert/1.0"},
    )
    urllib.request.urlopen(r_put, timeout=15).read()
    return True, f"Đã gắn UTM bài <b>{_esc(ad_label)}</b> cho khách <b>{_esc(row.get('name'))}</b> (#{cid}).", undo_data


def _undo_link_utm(prop: dict) -> tuple[bool, str]:
    undo = json.loads(prop.get("undo_json") or "{}")
    cid = int(undo.get("contact_id") or 0)
    if not cid or "prev_radar_override" not in undo:
        return False, "Không có dữ liệu hoàn tác."
    body = {
        "stage": undo.get("stage") or "new",
        "note": "↩️ [Hoàn tác] Gỡ gắn UTM 1 chạm về trạng thái trước đó",
        "radar_override": undo["prev_radar_override"],
        "author": "Anh Việt",
    }
    r_put = urllib.request.Request(
        f"https://led.fedu.vn/api/contacts/{cid}/stage",
        method="PUT",
        data=json.dumps(body, ensure_ascii=False).encode("utf-8"),
        headers={"X-LED-PIN": LED_PIN, "Content-Type": "application/json", "User-Agent": "FEDU-K5Alert/1.0"},
    )
    urllib.request.urlopen(r_put, timeout=15).read()
    return True, f"Đã hoàn tác gắn UTM cho khách #{cid} về trạng thái cũ."


def _execute_pause_ad(prop: dict) -> tuple[bool, str, dict]:
    pid = str(prop["id"])
    proc = subprocess.run(
        [PYTHON_BIN, str(META_K5_SCRIPT), "execute_proposal", pid],
        capture_output=True,
        text=True,
        timeout=95,
        check=False,
    )
    out = (proc.stdout or "").strip()
    try:
        res = json.loads(out) if out else {}
    except Exception:
        res = {"ok": False, "error": out[-200:] or (proc.stderr or "")[-200:]}
    if not res.get("ok"):
        return False, f"Lỗi tắt bài trên Meta: {_esc(str(res.get('error') or out)[:180])}", {}
    lbl = _esc(prop.get("target_label") or res.get("ad_name") or prop.get("target_id"))
    if res.get("already_paused"):
        return True, f"Bài <b>{lbl}</b> đã ở trạng thái <code>PAUSED</code> từ trước.", {"ad_id": res.get("ad_id")}
    return True, f"Đã chuyển bài <b>{lbl}</b> (<code>{res.get('ad_id')}</code>) sang <code>PAUSED</code> trên Meta Ads.", {"ad_id": res.get("ad_id"), "prev_status": res.get("prev_status")}


def handle_ads_telegram_callback(cb: dict, bot_key: str = "2") -> None:
    """Xử lý các nút bấm 1 chạm ads_act / ads_snooze / ads_ign / ads_undo / ads_thread từ quangia_v2/daemon.py."""
    cb_id = cb.get("id")
    msg_obj = cb.get("message") or {}
    chat_id = (msg_obj.get("chat") or {}).get("id")
    msg_id = int(msg_obj.get("message_id") or 0)
    orig_txt = _esc(msg_obj.get("text") or "")
    data = str(cb.get("data") or "")
    cmd, _, pid = data.partition(":")
    now_hm = dt.datetime.now(VN_TZ).strftime("%H:%M %d/%m")

    with qg_tg.bot_scope(bot_key):
        prop = qg_store.get_ads_proposal(pid)
        if not prop:
            if cb_id:
                qg_tg.answer_callback(cb_id, "Đề xuất không tồn tại hoặc đã dọn.", show_alert=True)
            return

        if cmd == "ads_thread":
            qg_tg.answer_callback(cb_id, "Đang mở luồng Antigravity...")
            p_data = json.loads(prop.get("payload_json") or "{}")
            detail = p_data.get("summary") or p_data.get("detail") or f"{prop.get('kind')} -> {prop.get('target_label')} ({prop.get('target_id')})"
            prompt = _build_ads_thread_prompt([{"category": prop.get("kind", "ads"), "detail": f"Anh Việt bấm mở luồng bàn sâu cho đề xuất #{pid}: {detail} | Dữ liệu: {json.dumps(p_data, ensure_ascii=False)}"}], "manual_button")
            jid = _spawn_ads_job(msg_id, prompt, bot_key=bot_key, ack_text=f"💬 Đang mở luồng bàn sâu cho <b>{_esc(prop.get('target_label'))}</b>...")
            qg_store.attach_ads_proposal_delivery(pid, job_id=jid)
            return

        if cmd == "ads_snooze":
            qg_store.finish_ads_proposal(pid, status="snoozed", snooze_sec=86400.0)
            qg_tg.answer_callback(cb_id, "Đã hoãn nhắc 24 giờ")
            qg_tg.edit_text(chat_id, msg_id, f"{orig_txt}\n\n⏳ <b>Đã hoãn 24 giờ</b> ({now_hm}) cho <b>{_esc(prop.get('target_label'))}</b>.")
            return

        if cmd == "ads_ign":
            qg_store.finish_ads_proposal(pid, status="ignored")
            qg_tg.answer_callback(cb_id, "Đã bỏ qua cảnh báo này")
            qg_tg.edit_text(chat_id, msg_id, f"{orig_txt}\n\n⏭️ <b>Đã bỏ qua</b> ({now_hm}) cho <b>{_esc(prop.get('target_label'))}</b>.")
            return

        if cmd == "ads_undo":
            claimed_u = qg_store.claim_ads_proposal_undo(pid)
            if not claimed_u:
                qg_tg.answer_callback(cb_id, "Đề xuất này chưa thực thi hoặc đã hoàn tác.", show_alert=True)
                return
            qg_tg.answer_callback(cb_id, "Đang hoàn tác...")
            try:
                ok_u, note_u = _undo_link_utm(claimed_u)
                qg_store.finish_ads_proposal(pid, status="pending" if ok_u else "executed", error="" if ok_u else note_u)
                qg_tg.edit_text(chat_id, msg_id, f"{orig_txt}\n\n↩️ <b>{note_u}</b> ({now_hm})")
            except Exception as e_u:
                qg_store.finish_ads_proposal(pid, status="executed", error=str(e_u))
                qg_tg.answer_callback(cb_id, f"Lỗi hoàn tác: {str(e_u)[:60]}", show_alert=True)
            return

        if cmd == "ads_act":
            claimed = qg_store.claim_ads_proposal_executing(pid)
            if not claimed:
                st_cur = prop.get("status")
                qg_tg.answer_callback(cb_id, f"Đề xuất đã xử lý ({st_cur}) hoặc hết hạn.", show_alert=True)
                return
            qg_tg.answer_callback(cb_id, "Đang thực thi ngay...")
            try:
                if claimed.get("kind") == "pause_ad":
                    ok, note, undo_d = _execute_pause_ad(claimed)
                    r_btns = [[{"text": "📊 Mở ADS.FEDU.VN", "url": "https://ads.fedu.vn/"}]]
                elif claimed.get("kind") == "link_utm":
                    ok, note, undo_d = _execute_link_utm(claimed)
                    r_btns = [[{"text": "↩️ Hoàn tác gắn UTM", "callback_data": f"ads_undo:{pid}"}, {"text": "📒 Mở LED CRM", "url": "https://led.fedu.vn/"}]]
                else:
                    ok, note, undo_d = False, f"Loại tác vụ {claimed.get('kind')} không hỗ trợ bấm nhanh.", {}
                    r_btns = None
                if ok:
                    qg_store.finish_ads_proposal(pid, status="executed", undo_data=undo_d)
                    qg_tg.edit_text(chat_id, msg_id, f"{orig_txt}\n\n✅ <b>{note}</b> ({now_hm})", buttons=r_btns)
                else:
                    qg_store.finish_ads_proposal(pid, status="pending", error=note)
                    qg_tg.edit_text(chat_id, msg_id, f"{orig_txt}\n\n❌ <b>Chưa thực thi được:</b> {note} ({now_hm})")
            except Exception as e_act:
                qg_store.finish_ads_proposal(pid, status="pending", error=str(e_act))
                qg_tg.edit_text(chat_id, msg_id, f"{orig_txt}\n\n❌ <b>Lỗi thực thi:</b> {_esc(str(e_act)[:180])} ({now_hm})")
