#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_report.py — Hệ thống Báo Cáo & Cảnh Báo Quảng Cáo K5 (Bot 2 @baoDuLieu_bot + https://ads.fedu.vn).
Kiến trúc chốt cùng Quân 1 (03/12/2026):
  - --lead    : Quét LED mỗi 10 phút (08:00–21:30), có khách Ads mới bắn ngay lên Bot 2 (SLA gọi ≤ 60 phút).
  - --morning : 08:45 (Có điều kiện) — Chỉ báo khi có khách qua đêm chưa gọi hoặc lỗi Cookie/Thẻ/Duyệt bài.
  - --noon    : 12:15 (Cố định #1) — Bản tin giữa ngày & danh sách khách cần gọi nóng + cập nhật ads.fedu.vn.
  - --watch   : 16:30 (Có điều kiện) — Chỉ báo khi có khách chờ > 2 giờ chưa gọi hoặc chạm ngưỡng cắt lỗ/vượt tiêu.
  - --night   : 20:30 (Cố định #2) — Bản tin chốt sổ ngày đủ 5 khối + cập nhật ads.fedu.vn.
"""
from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import os
import subprocess
import time
from pathlib import Path

for _extra_p in ("/usr/local/bin", "/opt/homebrew/bin", "/Library/Frameworks/Python.framework/Versions/3.14/bin"):
    if _extra_p not in os.environ.get("PATH", "").split(":"):
        os.environ["PATH"] = f"{_extra_p}:{os.environ.get('PATH', '/usr/bin:/bin:/usr/sbin:/sbin')}"

from k5_crm_meta import (
    HERE,
    PYTHON_BIN,
    TELEGRAM_SCRIPT,
    VN_TZ,
    MetaFetchError,
    fetch_led_k5_crm,
    fetch_meta_bundle,
    load_k5_config,
)
from k5_guardrail import evaluate_k5_snapshot, fmt_k, fmt_tr
from k5_nhi_nudge import run_nhi_gentle_nudges
from k5_web_builder import deploy_ads_fedu, write_k5_web
from k5_alert_actions import (
    finalize_after_send,
    prepare_alert_plan,
    send_bot2_rich,
    spawn_system_error_thread,
    try_self_heal_meta_cookie,
)

SNAPSHOT_FILE = HERE / "k5_snapshot.json"
LEAD_SEEN_FILE = HERE / "k5_lead_seen.json"
ERR_STATE_FILE = HERE / "k5_error_alert_state.json"
WATCH_STATE_FILE = HERE / "k5_watch_alert_state.json"


def _load_json(path: Path, default):
    if path.exists():
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            pass
    return default


def _save_json(path: Path, data) -> None:
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def _esc(s: object) -> str:
    return html.escape(str(s or ""))


def send_bot2(msg: str, cfg: dict, silent: bool = False, dry_run: bool = False, buttons: list | None = None) -> bool:
    return send_bot2_rich(msg, cfg, buttons=buttons, silent=silent, dry_run=dry_run) > 0


def alert_system_error(err_key: str, err_msg: str, cfg: dict, dry_run: bool = False) -> None:
    if not dry_run and err_key in ("cookie_expired", "meta_fetch", "unexpected_meta"):
        if try_self_heal_meta_cookie():
            print(f"[k5_report] Đã tự làm mới cookie/token Meta từ Chrome thành công cho lỗi '{err_key}' -> bỏ qua báo lỗi.")
            return
    st = _load_json(ERR_STATE_FILE, {})
    now_ts = time.time()
    cooldown = float(cfg.get("error_alert_cooldown_hours", 3.0)) * 3600.0
    last_ts = float((st.get(err_key) or {}).get("ts") or 0)
    if (now_ts - last_ts) < cooldown and not dry_run:
        print(f"[k5_report] Bỏ qua báo lặp lỗi '{err_key}' (còn trong thời gian chờ {cooldown/3600:.1f}h).")
        return
    if err_key == "cookie_expired":
        hint = "\n• Trạng thái: Cả token API lẫn cookie Meta trên Chrome đều hết hạn phiên."
    else:
        hint = "\n• Trạng thái: Đã thử làm mới kết nối nhưng vẫn lỗi."
    txt = (
        f"⚠️ <b>CẢNH BÁO HỆ THỐNG BÁO CÁO K5</b>\n"
        f"• Sự cố: {_esc(err_msg[:320])}"
        f"{hint}\n"
        f"🧠 <i>Đang tự mở luồng Antigravity kiểm tra &amp; đưa phương án xử lý ngay dưới tin này.</i>"
    )
    mid = send_bot2_rich(txt, cfg, silent=False, dry_run=dry_run)
    if mid > 0 and not dry_run:
        st[err_key] = {"ts": now_ts, "at": dt.datetime.now(VN_TZ).isoformat(timespec="seconds"), "msg": err_msg[:250]}
        _save_json(ERR_STATE_FILE, st)
        spawn_system_error_thread(mid, err_key, err_msg, cfg)


def build_recommendation(ev: dict, crm: dict, cfg: dict) -> str:
    s = crm["summary"]
    parts = []
    gate = ev.get("campaign_gate") or {}
    if s["uncalled_ads_count"] > 0:
        parts.append(
            f"Ưu tiên số 1 là gọi ngay {s['uncalled_ads_count']} khách mới đang chờ (lâu nhất {s['max_wait_hours']} giờ) và đổi trạng thái trên LED sau khi gọi."
        )
    if gate.get("is_due") and gate.get("verdict") in ("CONSIDER_STOP", "FOCUS_CLOSING"):
        parts.append(str(gate.get("line") or "") + ".")
    if ev["cut_candidates"]:
        parts.append(f"Đề nghị anh kiểm tra tắt: {', '.join(ev['cut_candidates'][:3])}.")
    if ev["winners"]:
        parts.append(f"Bài {', '.join(ev['winners'][:2])} đang ra khách tốt, giữ nguyên không chỉnh sửa.")
    if ev.get("stalled_ads"):
        parts.append(
            f"Nhóm {', '.join(ev['stalled_ads'][:2])} đang bật riêng nhưng hôm nay kẹt 0đ phân phối; cần kiểm tra trạng thái duyệt bài và thẻ thanh toán."
        )
    if ev["starved_ads"]:
        parts.append(
            f"Bài {', '.join(ev['starved_ads'][:2])} có chỉ số tốt nhưng bị bài cùng nhóm giành ngân sách; có thể cân nhắc tách nhóm riêng."
        )
    if ev.get("pixel_led_mismatch"):
        parts.append(f"Lệch số đo: {', '.join(ev['pixel_led_mismatch'][:2])}.")
    if not parts:
        if ev.get("ads") and all(a.get("status_tag") == "🟡 Chưa đủ mẫu" for a in ev["ads"]):
            n_groups = len({a.get("adset_id") for a in ev["ads"] if a.get("adset_id")}) or len(ev["ads"])
            return f"{n_groups} nhóm ({len(ev['ads'])} bài) trên Pixel riêng đang lấy mẫu ban đầu, giữ nguyên để chạy đủ mốc đánh giá."
        return "Chiến dịch đang phân phối ổn định, tiếp tục giữ nguyên cấu hình."
    return " ".join(parts)


def build_v4_quick_block(ev: dict, crm: dict, cfg: dict) -> str:
    s = crm["summary"]
    ac = ev.get("active_cohort") or {"spend_lt": 0, "led_holds_lt": 0}
    gate_line = (ev.get("campaign_gate") or {}).get("line") or ""
    med3 = s.get("recent_3d_median_call_delay_minutes")
    call_str = f"trung vị {med3:g}p (3 ngày gần nhất)" if med3 is not None else "chưa có mẫu 3 ngày"
    lines = ["🎯 <b>ĐÁNH GIÁ NHANH V4 (Pixel riêng · từ 07/12)</b>"]
    for a in (ev.get("ads") or []):
        metrics_s = ""
        if int(a.get("impressions_lt") or 0) > 0:
            hk = f" · Hook {a['hook_pct_lt']:.0f}%" if a.get("hook_pct_lt") is not None else ""
            ctr_vi = f"{a['link_ctr_lt']:.1f}%".replace(".", ",")
            metrics_s = f"{hk} · CTR {ctr_vi}"
        v_txt = str(a.get("verdict_text") or a.get("status_tag") or "")
        lines.append(
            f"• <b>{_esc(a['label'])}</b>: tiêu <b>{fmt_k(a['spend_lt'])}</b> → <b>{a['led_holds_lt']} khách</b>{metrics_s} → {_esc(v_txt)}"
        )
    if not (ev.get("ads") or []):
        lines.append("• Hiện không có nhóm quảng cáo nào đang bật.")
    src_tag = " · nguồn: D1 fallback" if crm.get("data_source") == "d1_fallback" else ""
    lines.append(
        f"• <b>Tổng V4:</b> tiêu <b>{fmt_k(ac.get('spend_lt', 0))}</b> → <b>{ac.get('led_holds_lt', 0)} khách</b> · Gọi: {call_str}{src_tag}"
    )
    if gate_line:
        lines.append(f"• {_esc(gate_line)}")
    return "\n".join(lines)


def _in_business_hours(now_vn: dt.datetime, cfg: dict) -> bool:
    sh, sm = (int(x) for x in str(cfg.get("business_hours_start", "08:00")).split(":"))
    eh, em = (int(x) for x in str(cfg.get("business_hours_end", "21:30")).split(":"))
    cur = now_vn.hour * 60 + now_vn.minute
    return (sh * 60 + sm) <= cur <= (eh * 60 + em)


def run_lead_event_mode(cfg: dict, dry_run: bool = False, seed_only: bool = False) -> int:
    now_vn = dt.datetime.now(VN_TZ)
    if not seed_only and not dry_run and not _in_business_hours(now_vn, cfg):
        return 0
    try:
        crm = fetch_led_k5_crm(cfg)
    except Exception as e:
        alert_system_error("lead_mode_crm", f"Lỗi chế độ --lead đọc LED CRM: {e}", cfg, dry_run=dry_run)
        return 1
    seen_state = _load_json(LEAD_SEEN_FILE, {"seen_ids": []})
    seen_ids: set[str] = set(str(x) for x in (seen_state.get("seen_ids") or []))
    candidates = crm["groups"]["ads_utm"] + crm["groups"]["form_no_utm"]

    if seed_only:
        for item in candidates:
            seen_ids.add(str(item["id"]))
        _save_json(LEAD_SEEN_FILE, {"seen_ids": sorted(seen_ids), "updated_at": now_vn.isoformat(timespec="seconds")})
        print(f"[k5_report --seed-leads] Đã ghi nhận {len(seen_ids)} khách hiện có vào k5_lead_seen.json.")
        return 0

    new_leads = [x for x in reversed(candidates) if str(x["id"]) not in seen_ids]
    viet_realtime = bool(cfg.get("viet_realtime_call_alerts", False))
    for x in new_leads:
        if viet_realtime:
            src_note = _esc(x["ad_label"]) if x["bucket"] == "ads_utm" else "Form offline.fedu.vn (thiếu UTM)"
            obs_line = f"\n🧩 Vướng lúc điền form: {_esc(x['form_obstacle'])}" if x.get("form_obstacle") else ""
            msg = (
                f"🔔 <b>KHÁCH QUẢNG CÁO K5 MỚI — GỌI NÓNG ≤ {cfg.get('call_sla_minutes', 60)} PHÚT</b>\n"
                f"━━━━━━━━━━━━━━━━━━━━\n"
                f"👤 <b>{_esc(x['name'])}</b> · 📞 <code>{_esc(x['phone'])}</code>\n"
                f"🏢 Ngành: {_esc(x['industry'])}{obs_line}\n"
                f"🎯 Bài mang về: <b>{src_note}</b>\n"
                f"🕒 Đăng ký lúc: {_esc(x['created_hm'])}\n\n"
                f"👉 Đã ghim đỏ lên đầu Cột 1 trên <a href='https://led.fedu.vn'>Sổ khách LED</a>."
            )
            send_bot2(msg, cfg, silent=False, dry_run=dry_run)
        if not dry_run:
            _sync_single_urgent_radar(x["id"], active=True, level="yellow", reason=f"{x['ad_label']} · Mới ĐK")
            seen_ids.add(str(x["id"]))

    if new_leads and not dry_run:
        _save_json(LEAD_SEEN_FILE, {"seen_ids": sorted(seen_ids), "updated_at": now_vn.isoformat(timespec="seconds")})

    # Luồng nhắc dịu dàng & bám sát tần suất riêng cho Yến Nhi (không làm phiền Bot 2 của anh Việt)
    run_nhi_gentle_nudges(crm, cfg, now_vn, dry_run=dry_run)

    # Đồng bộ luôn ghi âm cuộc gọi mới từ iPhone Notes mỗi 10 phút
    if not dry_run:
        try:
            from k5_notes_call_sync import sync_new_iphone_call_recordings
            evs = sync_new_iphone_call_recordings(dry_run=False)
            for ev in evs:
                if ev.get("status") == "ambiguous":
                    send_bot2(f"⚠️ <b>Ghi âm cuộc gọi iPhone mới chưa rõ khách:</b> {_esc(ev.get('title'))} (ứng viên: {_esc(', '.join(ev.get('candidates') or []))}). Anh Việt nhắn tên/SĐT để gắn hồ sơ.", cfg, silent=True, dry_run=False)
        except Exception:
            pass
    return 0


def _sync_single_urgent_radar(contact_id: int, active: bool, level: str = "red", reason: str = "") -> None:
    import urllib.request
    from k5_crm_meta import LED_PIN, _parse_json_safe
    try:
        req = urllib.request.Request(f"https://led.fedu.vn/api/contacts?limit=800", headers={"X-LED-PIN": LED_PIN, "User-Agent": "FEDU-K5Report/2.0"})
        contacts = (json.loads(urllib.request.urlopen(req, timeout=15).read().decode()) or {}).get("contacts") or []
        row = next((c for c in contacts if int(c.get("id") or 0) == int(contact_id)), None)
        if not row:
            return
        ov = _parse_json_safe(row.get("radar_override"), {})
        if not isinstance(ov, dict):
            ov = {}
        cur_urg = ov.get("urgent_radar") or {}
        if not active:
            if cur_urg.get("source") != "k5_report" or not cur_urg.get("active"):
                return
            ov["urgent_radar"] = {"active": False, "source": "k5_report"}
            if (ov.get("followup") or {}).get("source") == "k5_report":
                ov["followup"]["pinned"] = False
                ov["followup"]["active"] = False
        else:
            new_label = "🔴 GỌI NGAY K5" if level == "red" else "🟡 GỌI K5"
            if (
                bool(cur_urg.get("active"))
                and cur_urg.get("source") == "k5_report"
                and cur_urg.get("level") == level
                and cur_urg.get("label") == new_label
            ):
                return
            ov["urgent_radar"] = {"active": True, "source": "k5_report", "level": level, "label": new_label, "reason": reason}
            if not (ov.get("followup") or {}).get("active"):
                ov["followup"] = {"active": True, "pinned": True, "source": "k5_report", "type": "call", "when_label": f"Gọi khách K5 ({reason})", "due_bucket": "today"}
        data = json.dumps({"stage": row.get("stage") or "new", "radar_override": ov}, ensure_ascii=False).encode("utf-8")
        r_put = urllib.request.Request(f"https://led.fedu.vn/api/contacts/{contact_id}/stage", method="PUT", data=data, headers={"X-LED-PIN": LED_PIN, "Content-Type": "application/json", "User-Agent": "FEDU-K5Report/2.0"})
        urllib.request.urlopen(r_put, timeout=15).read()
    except Exception:
        pass


def reconcile_led_urgent_and_daemons(crm: dict, cfg: dict, dry_run: bool = False) -> None:
    if dry_run:
        return
    for x in (crm["groups"]["ads_utm"] + crm["groups"]["form_no_utm"]):
        if not x["is_called"]:
            lvl = "red" if x["wait_minutes"] >= 60 else "yellow"
            _sync_single_urgent_radar(x["id"], active=True, level=lvl, reason=f"{x['ad_label']} · Chờ {x['wait_hours']}h")
        else:
            _sync_single_urgent_radar(x["id"], active=False)

    # Kiểm tra sức khỏe scanner_daemon (> 15 phút tự hồi sinh, thất bại mới báo Bot 2)
    hb_file = Path("/Users/vietmac/Documents/CODE/offline/command_center/heartbeat.json")
    if hb_file.exists():
        try:
            hb = json.loads(hb_file.read_text(encoding="utf-8"))
            age = time.time() - float(hb.get("scanner_last_epoch") or 0)
            if age > 900:
                subprocess.run([PYTHON_BIN, os.path.expanduser("~/.gemini/config/skills/zalo-crm/scripts/crm.py"), "restart"], capture_output=True, timeout=20)
                time.sleep(4)
                hb2 = json.loads(hb_file.read_text(encoding="utf-8"))
                if time.time() - float(hb2.get("scanner_last_epoch") or 0) > 900:
                    alert_system_error("scanner_daemon_dead", f"Tiến trình đồng bộ cuộc gọi scanner_daemon ngừng hơn {int(age//60)} phút chưa tự bật lại được.", cfg, dry_run=dry_run)
        except Exception:
            pass

    try:
        from k5_notes_call_sync import sync_new_iphone_call_recordings
        evs = sync_new_iphone_call_recordings(dry_run=dry_run)
        for ev in evs:
            if ev.get("status") == "ambiguous":
                send_bot2(f"⚠️ <b>Ghi âm cuộc gọi iPhone mới chưa rõ khách:</b> {_esc(ev.get('title'))} (ứng viên: {_esc(', '.join(ev.get('candidates') or []))}). Anh Việt nhắn tên/SĐT để gắn hồ sơ.", cfg, silent=True, dry_run=dry_run)
    except Exception:
        pass


def _format_uncalled_lines(uncalled: list[dict], limit: int = 6) -> str:
    if not uncalled:
        return "✅ Không có khách quảng cáo nào đang chờ gọi."
    lines = []
    for x in uncalled[:limit]:
        obs = f" · Vướng: {_esc(x['form_obstacle'][:30])}" if x.get("form_obstacle") else ""
        lines.append(
            f"• <b>{_esc(x['name'])}</b> (<code>{_esc(x['phone'])}</code>) — Ngành: {_esc(x['industry'][:35])}{obs} "
            f"· <i>{_esc(x['ad_label'])}</i> · chờ <b>{x['wait_hours']}h</b>"
        )
    if len(uncalled) > limit:
        lines.append(f"• ... và {len(uncalled) - limit} khách khác trên web.")
    return "\n".join(lines)


def build_quick_message(ev: dict, crm: dict, rec: str, cfg: dict) -> str:
    s = crm["summary"]
    lt = ev["lifetime"]
    v4_block = build_v4_quick_block(ev, crm, cfg)
    return (
        f"{v4_block}\n"
        f"━━━━━━━━━━━━━━━━━━━━\n"
        f"💰 <b>Trần chiến dịch:</b> {fmt_tr(lt['spend'])} / {fmt_tr(ev['spend_cap_vnd'])} (còn {fmt_tr(ev['budget_remaining_vnd'])} · {ev['days_to_class']} ngày tới lớp 20/12)\n"
        f"📞 <b>Khách Ads chờ gọi:</b> {s['uncalled_ads_count']} người · <b>Sĩ số K5:</b> {s['total_enrolled_k5']}/{cfg.get('target_seats', 35)} chỗ\n"
        f"💡 <b>Điều hành:</b> {_esc(rec)}"
    )


def build_noon_message(ev: dict, crm: dict, rec: str, cfg: dict) -> str:
    s = crm["summary"]
    td = ev["today"]
    lt = ev["lifetime"]
    now_str = dt.datetime.now(VN_TZ).strftime("%d/%m/%Y")
    cpl_td_str = f"{td['cpl']:,}đ/khách".replace(",", ".") if td["led_leads_incl"] > 0 else "chưa ra khách"
    v4_block = build_v4_quick_block(ev, crm, cfg)

    return (
        f"{v4_block}\n\n"
        f"☀️ <b>BÁO CÁO QUẢNG CÁO K5 — TRƯA 12:15 ({now_str})</b>\n"
        f"━━━━━━━━━━━━━━━━━━━━\n"
        f"📞 <b>Khách Ads chưa gọi: {s['uncalled_ads_count']} người</b> (lâu nhất {s['max_wait_hours']} giờ · chuẩn ≤ 60p)\n"
        f"💰 <b>Sáng nay:</b> Tiêu <b>{fmt_k(td['spend'])}</b> → <b>{td['led_leads_incl']} khách thật</b> "
        f"(Ads UTM: {td['led_leads_strict']}, Pixel: {td['pixel_lead']} Lead/{td['pixel_purchase']} Purchase) · <b>{cpl_td_str}</b> ({td['cpl_badge']})\n"
        f"📊 <b>Lũy kế (Ngày #{ev['days_running']}):</b> {fmt_tr(lt['spend'])} / {fmt_tr(ev['spend_cap_vnd'])} "
        f"· Tổng {lt['led_leads_incl']} khách từ form · Còn {ev['days_to_class']} ngày tới lớp 20/12\n\n"
        f"🔥 <b>Danh sách cần gọi ngay chiều nay:</b>\n{_format_uncalled_lines(crm['uncalled_ads_leads'])}\n\n"
        f"💡 <b>Điều hành:</b> {_esc(rec)}\n"
        f"🌐 Bảng đầy đủ: {cfg.get('dashboard_url', 'https://ads.fedu.vn/')}"
    )


def build_night_message(ev: dict, crm: dict, rec: str, cfg: dict) -> str:
    s = crm["summary"]
    td = ev["today"]
    lt = ev["lifetime"]
    a_s, f_s, o_s = s["ads_utm"], s["form_no_utm"], s["organic_carryover"]
    now_str = dt.datetime.now(VN_TZ).strftime("%d/%m/%Y")
    cpl_td_str = f"{fmt_k(td['cpl'])}/khách" if td["led_leads_incl"] > 0 else "0 khách"
    cpl_lt_str = f"{fmt_k(lt['cpl_strict'])}/khách" if lt["led_leads_strict"] > 0 else "—"
    cac_str = f"{fmt_tr(lt['cac_ads_strict'])}/HV" if a_s["paid_count"] > 0 else "0 đơn đóng tiền"
    med3 = s.get("recent_3d_median_call_delay_minutes")
    sla_avg = f"trung vị 3 ngày {med3:g}p" if med3 is not None else (f"{s['avg_call_delay_minutes']} phút" if s["avg_call_delay_minutes"] is not None else "chưa có log gọi")
    v4_block = build_v4_quick_block(ev, crm, cfg)

    ad_lines = []
    for a in ev["ads"]:
        hk = f", Hook {a['hook_pct_lt']:.0f}%" if (a["hook_pct_lt"] is not None and a["impressions_lt"] > 0) else (f", {a['lpv_lt']} LPV" if a["impressions_lt"] > 0 else "")
        ctr_part = f", CTR {a['link_ctr_lt']:.2f}%" if a["impressions_lt"] > 0 else " (mới bật / chờ phân phối)"
        ad_lines.append(
            f"• {a['status_tag']} <b>{_esc(a['label'])}</b> ({fmt_k(a.get('daily_budget_vnd', 0))}/ngày): nay {fmt_k(a['spend_today'])} | tổng {fmt_k(a['spend_lt'])} "
            f"→ <b>{a['led_holds_lt']} khách</b>{hk}{ctr_part}"
        )
    hist = ev.get("history") or {}
    if int(hist.get("ads_count") or 0) > 0:
        h_cpl = f", CPL {fmt_k(hist['cpl'])}/khách" if int(hist.get("led_holds_lt") or 0) > 0 else ""
        ad_lines.append(
            f"• ⏸️ <b>Đợt cũ đã dừng ({hist['ads_count']} bài _px479)</b>: tổng {fmt_tr(hist.get('spend_lt', 0))} → <b>{hist.get('led_holds_lt', 0)} khách</b>{h_cpl}"
        )

    s_p = s["page_after_camp"]
    missing_names = ", ".join(x["name"] for x in crm.get("outcome_missing_leads", [])[:5])
    missing_line = f"\n⚠️ <b>Đã gọi nhưng chưa ghi kết quả ({s['outcome_missing_count']} người):</b> {_esc(missing_names)}" if s.get("outcome_missing_count") else ""
    hot_names = ", ".join(f"{x['name']} ({x['ad_label']})" for x in crm.get("hot_closing_leads", [])[:5])
    hot_line = f"\n🔥 <b>Đang chăm / Chờ thu cọc ({s['total_negotiating_k5']} người):</b> {_esc(hot_names)}" if s.get("total_negotiating_k5") else ""

    unq_note = f", {a_s.get('unqualified_count', 0)} không phù hợp" if a_s.get("unqualified_count") else ""
    refund_tot = int(s.get("total_refunded_vnd") or 0)
    refund_note = f" (đã hoàn {fmt_tr(refund_tot)})" if refund_tot > 0 else ""
    return (
        f"{v4_block}\n\n"
        f"🌙 <b>CHỐT SỔ QUẢNG CÁO K5 — TỐI 20:30 ({now_str})</b>\n"
        f"━━━━━━━━━━━━━━━━━━━━\n"
        f"📞 <b>Khách Ads chưa gọi: {s['uncalled_ads_count']} người</b> (lâu nhất {s['max_wait_hours']}h · gọi: {sla_avg})\n"
        f"1️⃣ <b>Tiền &amp; Nhịp tiêu:</b>\n"
        f"• Hôm nay: <b>{fmt_k(td['spend'])}</b> → <b>{td['led_leads_incl']} khách</b> ({cpl_td_str} · {td['cpl_badge']})\n"
        f"• Lũy kế: <b>{fmt_tr(lt['spend'])} / {fmt_tr(ev['spend_cap_vnd'])}</b> (thẻ {_esc(ev['payment_card'])}, dư nợ {fmt_k(ev['account_balance_vnd']) if ev.get('account_balance_vnd') is not None else 'n/a (timeout)'})\n"
        f"• Nhịp đặt: <b>{fmt_k(ev['daily_budget_vnd'])}/ngày</b> vs Nhịp cần tới 18/12: <b>~{fmt_k(ev['pacing_needed_daily_vnd'])}/ngày</b>\n\n"
        f"2️⃣ <b>Đối soát nguồn khách (Còn {ev['days_to_class']} ngày tới CN 20/12):</b>\n"
        f"• Quảng cáo K5 (có UTM): <b>{a_s['total']} giữ chỗ</b> → {a_s['called']} đã gọi ({a_s['negotiating_count']} khá chốt{unq_note}) → <b>{a_s['paid_count']} đóng tiền</b> ({fmt_tr(a_s['net_after_refund_vnd'])}, CPL {cpl_lt_str}, CAC {cac_str})\n"
        f"• Form thiếu UTM (nghi Ads): <b>{f_s['total']} giữ chỗ</b> → {f_s['called']} đã gọi → {f_s['paid_count']} đóng tiền\n"
        f"• Inbox Page sau camp (nghi Ads): <b>{s_p['total']} khách</b> → {s_p['negotiating_count']} đang chăm → {s_p['paid_count']} đóng tiền\n"
        f"• Kênh riêng &amp; Bảo lưu K4: <b>{o_s['paid_count']} học viên</b> đã đóng/cọc (<b>{fmt_tr(o_s['net_after_refund_vnd'])}</b> thực thu) + {o_s['negotiating_count']} đang chăm\n"
        f"• Tổng sĩ số lớp K5: <b>{s['total_enrolled_k5']} / {cfg.get('target_seats', 35)} chỗ</b> (thực thu {fmt_tr(s['total_net_after_refund_vnd'])}{refund_note}){hot_line}{missing_line}\n\n"
        f"3️⃣ <b>Chấm điểm bài chạy:</b>\n" + ("\n".join(ad_lines) or "• Chưa có dữ liệu.") + "\n\n"
        f"4️⃣ <b>Khách còn tồn cuối ngày:</b>\n{_format_uncalled_lines(crm['uncalled_ads_leads'], limit=5)}\n\n"
        f"5️⃣ <b>Quyết định ngày mai:</b> {_esc(rec)}\n"
        f"🌐 Chi tiết &amp; lưu trữ K4: {cfg.get('dashboard_url', 'https://ads.fedu.vn/')}"
    )


def run_report_mode(mode: str, cfg: dict, dry_run: bool = False, no_deploy: bool = False, delayed_retry: bool = False, no_telegram: bool = False) -> int:
    now_vn = dt.datetime.now(VN_TZ)
    try:
        meta = fetch_meta_bundle(retries=3, retry_sleep=20)
    except MetaFetchError as e:
        if (e.is_network_disconnect or getattr(e, "is_rate_limited", False)) and not delayed_retry and not dry_run:
            reason_lbl = "Chạm giới hạn tần suất Meta API" if getattr(e, "is_rate_limited", False) else "Mạng gián đoạn tức thời"
            print(f"[{now_vn:%H:%M}] {reason_lbl} -> hẹn 15 phút chạy lại mode={mode}.")
            subprocess.Popen(
                ["/bin/zsh", "-c", f"sleep 900 && '{PYTHON_BIN}' '{HERE / 'k5_report.py'}' --{mode} --delayed-retry >> '{HERE / 'k5_report.log'}' 2>&1"],
                start_new_session=True,
            )
            return 0
        err_k = "cookie_expired" if e.is_cookie_expired else "meta_fetch"
        alert_system_error(err_k, str(e), cfg, dry_run=dry_run)
        return 1
    except Exception as e:
        alert_system_error("unexpected_meta", str(e), cfg, dry_run=dry_run)
        return 1

    try:
        crm = fetch_led_k5_crm(cfg)
    except Exception as e:
        alert_system_error("led_crm_fetch", f"Lỗi đọc CRM LED: {e}", cfg, dry_run=dry_run)
        return 1

    reconcile_led_urgent_and_daemons(crm, cfg, dry_run=dry_run)
    ev = evaluate_k5_snapshot(meta, crm, cfg)
    rec = build_recommendation(ev, crm, cfg)
    snapshot = {"updated_at": now_vn.isoformat(timespec="seconds"), "mode": mode, "config": cfg, "evaluation": ev, "crm": crm, "recommendation": rec}
    if not dry_run:
        _save_json(SNAPSHOT_FILE, snapshot)

    if ev["campaign_status"] != "ACTIVE" and not dry_run:
        if mode in ("morning", "watch"):
            if not ev["urgent_issues"] and not crm["uncalled_ads_leads"]:
                print(f"[{now_vn:%H:%M}] Chiến dịch K5 đang {ev['campaign_status']} và 0 cảnh báo khẩn -> im lặng.")
                return 0
        else:
            from k5_crm_meta import K5_CLASS_DATE
            if now_vn.date() > K5_CLASS_DATE:
                print(f"[{now_vn:%H:%M}] Chiến dịch K5 {ev['campaign_status']} sau ngày lớp -> bỏ qua báo cáo định kỳ.")
                return 0

    if mode == "quick":
        msg = build_quick_message(ev, crm, rec, cfg)
        if not no_telegram:
            send_bot2(msg, cfg, silent=False, dry_run=dry_run)
        return 0

    if mode in ("noon", "night"):
        write_k5_web(snapshot)
        if not dry_run and not no_deploy:
            ok, d_log = deploy_ads_fedu()
            print(f"[{now_vn:%Y-%m-%d %H:%M}] [deploy ads.fedu.vn] mode={mode} ok={ok} | {d_log[-160:]}")
        msg = build_noon_message(ev, crm, rec, cfg) if mode == "noon" else build_night_message(ev, crm, rec, cfg)
        plan = prepare_alert_plan(ev, crm, cfg, mode, dry_run=dry_run or no_telegram)
        if plan["plan_lines"]:
            msg += "\n\n⚡ <b>PHƯƠNG ÁN THỰC THI NGAY:</b>\n" + "\n".join(plan["plan_lines"])
        if not no_telegram:
            mid = send_bot2_rich(msg, cfg, buttons=plan["buttons"] or None, silent=False, dry_run=dry_run)
            if mid > 0:
                finalize_after_send(mid, plan, cfg, mode, dry_run=dry_run)
        else:
            print(msg)
        return 0

    if mode == "morning":
        viet_call_alerts = bool(cfg.get("viet_realtime_call_alerts", False))
        overnight_uncalled = [x for x in crm["uncalled_ads_leads"] if x["created_date"] < crm["today_iso"] or x["is_overnight"] or x["wait_hours"] >= 1.0] if viet_call_alerts else []
        if not overnight_uncalled and not ev["urgent_issues"]:
            print(f"[{now_vn:%H:%M}] Canh gác sáng 08:45 êm (0 lỗi quảng cáo) -> im lặng với anh Việt.")
            return 0
        blocks = ["🌅 <b>CẢNH BÁO SÁNG 08:45 — QUẢNG CÁO K5</b>"]
        for iss in ev["urgent_issues"]:
            blocks.append(f"🚨 {_esc(iss)}")
        if overnight_uncalled:
            blocks.append(f"📞 <b>Có {len(overnight_uncalled)} khách tồn cần gọi trước 09:30:</b>\n{_format_uncalled_lines(overnight_uncalled)}")
        plan = prepare_alert_plan(ev, crm, cfg, "morning", dry_run=dry_run)
        if plan["plan_lines"]:
            blocks.append("⚡ <b>PHƯƠNG ÁN XỬ LÝ:</b>\n" + "\n".join(plan["plan_lines"]))
        mid = send_bot2_rich("\n\n".join(blocks), cfg, buttons=plan["buttons"] or None, silent=False, dry_run=dry_run)
        if mid > 0:
            finalize_after_send(mid, plan, cfg, "morning", dry_run=dry_run)
        return 0

    if mode == "watch":
        warn_h = float(cfg.get("stale_lead_warn_hours", 2.0))
        viet_call_alerts = bool(cfg.get("viet_realtime_call_alerts", False))
        stale = [x for x in crm["uncalled_ads_leads"] if x["wait_hours"] >= warn_h] if viet_call_alerts else []
        watch_st = _load_json(WATCH_STATE_FILE, {"reported_cuts": {}, "reported_mismatch": {}})
        rep_cuts = dict(watch_st.get("reported_cuts") or {})
        rep_mm = dict(watch_st.get("reported_mismatch") or {})
        now_iso = now_vn.isoformat(timespec="seconds")

        fresh_cuts: list[str] = []
        pending_cuts: dict[str, str] = {}
        for rec_c in ev.get("cut_records", []):
            ck = f"{rec_c['ad_id']}:{rec_c['tier']}"
            if ck not in rep_cuts:
                fresh_cuts.append(f"Đề nghị tắt: {rec_c['summary']}")
                pending_cuts[ck] = now_iso

        fresh_mm: list[str] = []
        pending_mm: dict[str, str] = {}
        for a in ev.get("ads", []):
            if a.get("pixel_forms_lt", 0) > a.get("led_holds_lt", 0):
                mk = f"{a['ad_id']}:{a['pixel_forms_lt']}:{a['led_holds_lt']}"
                if mk not in rep_mm:
                    fresh_mm.append(f"🟡 Lệch Pixel/LED ở {a['label']} (Pixel {a['pixel_forms_lt']} > LED {a['led_holds_lt']}) — kiểm khách thiếu UTM")
                    pending_mm[mk] = now_iso

        triggers = list(ev["urgent_issues"]) + fresh_cuts + fresh_mm
        if not stale and not triggers:
            print(f"[{now_vn:%H:%M}] Canh gác chiều 16:30 êm (0 cảnh báo quảng cáo mới) -> im lặng với anh Việt.")
            return 0
        blocks = ["⏰ <b>CẢNH BÁO QUẢNG CÁO CHIỀU 16:30 — K5</b>"]
        if stale:
            blocks.append(f"📞 <b>Khách Ads chờ quá {warn_h:g} giờ chưa gọi ({len(stale)} người):</b>\n{_format_uncalled_lines(stale)}")
        for tr in triggers:
            blocks.append(f"⚠️ {_esc(tr)}")
        plan = prepare_alert_plan(ev, crm, cfg, "watch", dry_run=dry_run)
        if plan["plan_lines"]:
            blocks.append("⚡ <b>PHƯƠNG ÁN THỰC THI NGAY:</b>\n" + "\n".join(plan["plan_lines"]))
        mid = send_bot2_rich("\n\n".join(blocks), cfg, buttons=plan["buttons"] or None, silent=False, dry_run=dry_run)
        if mid > 0 and not dry_run:
            if pending_cuts or pending_mm:
                rep_cuts.update(pending_cuts)
                rep_mm.update(pending_mm)
                _save_json(WATCH_STATE_FILE, {"reported_cuts": rep_cuts, "reported_mismatch": rep_mm, "updated_at": now_iso})
            finalize_after_send(mid, plan, cfg, "watch", dry_run=dry_run)
        return 0
    return 0


def mark_called_quick(query: str, note_text: str, next_stage: str = "contacted") -> int:
    import urllib.request
    from k5_crm_meta import LED_PIN, _parse_json_safe, normalize_phone
    req = urllib.request.Request("https://led.fedu.vn/api/contacts?limit=800", headers={"X-LED-PIN": LED_PIN, "User-Agent": "FEDU-K5Report/2.0"})
    contacts = (json.loads(urllib.request.urlopen(req, timeout=15).read().decode()) or {}).get("contacts") or []
    q_low = query.strip().lower()
    q_ph = normalize_phone(query)
    matches = [
        c for c in contacts
        if (q_ph and len(q_ph) >= 9 and q_ph[-9:] in normalize_phone(c.get("phone") or ""))
        or (q_low and q_low in str(c.get("name") or "").lower())
    ]
    if len(matches) != 1:
        print(json.dumps({"ok": False, "matches": [f"#{c.get('id')} {c.get('name')} ({c.get('phone')})" for c in matches[:5]]}, ensure_ascii=False))
        return 1
    row = matches[0]
    cur_stage = str(row.get("stage") or "new").strip().lower()
    _rank = {"new": 0, "contacted": 1, "negotiating": 2, "enrolled": 3}
    req_stage = str(next_stage or "contacted").strip().lower()
    if cur_stage in _rank and req_stage in _rank:
        final_stage = req_stage if _rank[req_stage] > _rank[cur_stage] else cur_stage
    elif cur_stage in ("", "new"):
        final_stage = req_stage
    else:
        final_stage = cur_stage
    ov = _parse_json_safe(row.get("radar_override"), {})
    if not isinstance(ov, dict):
        ov = {}
    ov["outcome_missing"] = False
    if (ov.get("urgent_radar") or {}).get("source") == "k5_report":
        ov["urgent_radar"]["active"] = False
    body = {"stage": final_stage, "note": f"📞 [Cập nhật nhanh] {note_text}", "radar_override": ov, "author": "Anh Việt"}
    r_put = urllib.request.Request(f"https://led.fedu.vn/api/contacts/{row['id']}/stage", method="PUT", data=json.dumps(body, ensure_ascii=False).encode("utf-8"), headers={"X-LED-PIN": LED_PIN, "Content-Type": "application/json", "User-Agent": "FEDU-K5Report/2.0"})
    urllib.request.urlopen(r_put, timeout=15).read()
    print(json.dumps({"ok": True, "id": row["id"], "name": row.get("name"), "stage": final_stage}, ensure_ascii=False))
    return 0


def main() -> None:
    ap = argparse.ArgumentParser(description="Hệ thống Báo cáo & Cảnh báo Quảng cáo K5")
    ap.add_argument("--lead", action="store_true", help="Quét khách Ads mới mỗi 10 phút")
    ap.add_argument("--seed-leads", action="store_true", help="Đánh dấu các khách hiện có vào sổ đã biết")
    ap.add_argument("--morning", action="store_true", help="Canh gác có điều kiện 08:45")
    ap.add_argument("--noon", action="store_true", help="Bản tin cố định trưa 12:15 + deploy web")
    ap.add_argument("--watch", action="store_true", help="Canh gác có điều kiện chiều 16:30")
    ap.add_argument("--night", action="store_true", help="Bản tin chốt sổ tối 20:30 + deploy web")
    ap.add_argument("--quick", action="store_true", help="Gửi thẻ đánh giá nhanh V4 tức thì (không deploy web)")
    ap.add_argument("--auto-schedule", action="store_true", help="Tự chọn mode theo khung giờ hiện tại")
    ap.add_argument("--mark-called", nargs=2, metavar=("QUERY", "NOTE"), help="Ghi nhanh kết quả cuộc gọi 1 chạm")
    ap.add_argument("--dry", action="store_true", help="Chạy thử không bắn Telegram thật, không deploy")
    ap.add_argument("--no-deploy", action="store_true", help="Bỏ qua deploy Cloudflare Pages")
    ap.add_argument("--no-telegram", action="store_true", help="Cập nhật snapshot & web thật nhưng không bắn tin Telegram")
    ap.add_argument("--delayed-retry", action="store_true", help="Cờ đánh dấu lần chạy lại sau gián đoạn mạng")
    args = ap.parse_args()
    cfg = load_k5_config()

    handover_f = HERE / "pending_handover_1012.json"
    if not args.dry and handover_f.exists() and not os.environ.get("ADS_ALERT_READONLY"):
        try:
            subprocess.run([PYTHON_BIN, str(HERE / "cap_nhat_n5_sach_1012.py"), "check-handover"], timeout=90, check=False)
        except Exception as _ho_err:
            print(f"[handover-1012] bỏ qua tạm thời: {_ho_err}")

    if args.mark_called:
        raise SystemExit(mark_called_quick(args.mark_called[0], args.mark_called[1]))

    if args.seed_leads:
        raise SystemExit(run_lead_event_mode(cfg, dry_run=args.dry, seed_only=True))
    if args.lead:
        raise SystemExit(run_lead_event_mode(cfg, dry_run=args.dry))

    mode = "noon"
    if args.morning:
        mode = "morning"
    elif args.noon:
        mode = "noon"
    elif args.watch:
        mode = "watch"
    elif args.night:
        mode = "night"
    elif args.quick:
        mode = "quick"
    elif args.auto_schedule:
        h = dt.datetime.now(VN_TZ).hour
        mode = "morning" if h < 11 else ("noon" if h < 15 else ("watch" if h < 19 else "night"))

    raise SystemExit(run_report_mode(mode, cfg, dry_run=args.dry, no_deploy=args.no_deploy, delayed_retry=args.delayed_retry, no_telegram=args.no_telegram))


if __name__ == "__main__":
    main()
