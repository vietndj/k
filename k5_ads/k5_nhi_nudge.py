#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_nhi_nudge.py — Trợ lý nhắc gọi khách dịu dàng & đúng nhịp cho Yến Nhi (qua @offlineKhoaVideo_bot).
Nguyên tắc thiết kế theo chỉ đạo của anh Việt (04/12/2026):
  1. Không dùng từ ngữ gây áp lực ("VI PHẠM SLA", "BÁO ĐỎ", "QUÁ HẠN"). Đóng vai trợ lý dọn sẵn thông tin ngành,
     vướng mắc và câu mở lời gợi ý để Nhi cầm máy gọi nhẹ nhàng.
  2. Tần suất bám sát độ nóng của khách trong khung giờ êm (08:30–21:00):
     - Mốc 0p  : Web offline.fedu.vn đã báo ngay khi khách điền form.
     - Nấc 1   : Sau 20 phút chưa gọi -> Nhắc nhẹ lần đầu kèm gợi ý câu mở lời theo ngành.
     - Nấc 2   : Sau 50 phút chưa gọi -> Nhắc lần 2 kèm gợi ý nhắn Zalo nếu khách đang bận chưa nghe máy.
     - Nấc 3+  : Điểm danh gom gọn theo ca (cách nhau >= 90 phút, tối đa 4 lần nhắc/khách để không làm ngợp).
  3. Ngay khi Nhi bấm gọi trên iPhone/Mac (hoặc ghi '- Nhi đã gọi' trong Danh bạ), nhi-daemon.py đồng bộ lên LED
     -> is_called = True -> tự động ngắt hoàn toàn mọi lời nhắc tiếp theo của khách đó.
"""
from __future__ import annotations

import datetime as dt
import html
import json
import os
import time
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
NHI_STATE_FILE = HERE / "k5_nhi_nudge_state.json"
OFFLINE_ENV_FILE = Path("/Users/vietmac/Documents/CODE/offline/.env")

DEFAULT_NHI_CHAT_ID = "6099366931"


def _esc(s: object) -> str:
    return html.escape(str(s or ""))


def _load_offline_bot_token() -> str:
    tok = os.environ.get("OFFLINE_TELEGRAM_BOT_TOKEN", "").strip()
    if tok:
        return tok
    if OFFLINE_ENV_FILE.exists():
        for line in OFFLINE_ENV_FILE.read_text(encoding="utf-8", errors="ignore").splitlines():
            if line.startswith("TELEGRAM_BOT_TOKEN="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return ""


def _load_state() -> dict:
    if NHI_STATE_FILE.exists():
        try:
            return json.loads(NHI_STATE_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"leads": {}, "last_digest_ts": 0.0}


def _save_state(st: dict) -> None:
    tmp = NHI_STATE_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(NHI_STATE_FILE)


def send_to_nhi(msg: str, cfg: dict, dry_run: bool = False) -> bool:
    chat_id = str(cfg.get("nhi_telegram_chat_id") or DEFAULT_NHI_CHAT_ID).strip()
    enabled = bool(cfg.get("nhi_nudge_enabled", False))
    if dry_run or not enabled:
        tag = "DRY-RUN" if dry_run else "STANDBY (nhi_nudge_enabled=false)"
        print(f"\n=== [NHI TELEGRAM {chat_id} | {tag}] ===\n{msg}\n==========================================")
        return True

    token = _load_offline_bot_token()
    if not token or not chat_id:
        print("[k5_nhi_nudge] Thiếu TELEGRAM_BOT_TOKEN hoặc chat_id của Nhi.")
        return False

    payload = json.dumps({
        "chat_id": chat_id,
        "text": msg[:3900],
        "parse_mode": "HTML",
        "disable_web_page_preview": True,
    }).encode("utf-8")
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/sendMessage",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status == 200
    except Exception as e:
        print(f"[k5_nhi_nudge] Lỗi gửi Telegram Nhi: {e}")
        return False


def _opening_hint(lead: dict) -> str:
    ind = str(lead.get("industry") or "").strip()
    has_ind = ind and ind.lower() not in ("chưa rõ ngành", "chưa điền", "none") and not ind.lower().startswith("zalo:")  # 06/12: lời nhắn Zalo không phải ngành
    if has_ind:
        return f"“Dạ em chào anh/chị {_esc(lead['name'])}, em là Nhi bên lớp làm video thực tế của anh Việt ạ. Nãy em thấy mình đăng ký giữ chỗ và đang làm bên mảng {_esc(ind[:45])}, em gọi hỏi thăm nhanh xem hiện tại mình tự quay đang vướng khâu nào nhất ạ?”"
    return f"“Dạ em chào anh/chị {_esc(lead['name'])}, em là Nhi bên lớp làm video Chủ nhật 20/12 của anh Việt ạ. Em thấy mình vừa để lại thông tin giữ chỗ, cho em hỏi thăm hiện tại anh/chị đang kinh doanh sản phẩm hay dịch vụ gì để em báo anh Việt xem trước cho mình nhé ạ?”"


def run_nhi_gentle_nudges(crm: dict, cfg: dict, now_vn: dt.datetime, dry_run: bool = False) -> int:
    hm = now_vn.hour * 60 + now_vn.minute
    # Khung giờ dễ chịu cho Nhi: 08:30 -> 21:00
    if not dry_run and (hm < (8 * 60 + 30) or hm > (21 * 60)):
        return 0

    uncalled = list(crm.get("uncalled_ads_leads") or [])
    if not uncalled:
        return 0

    st = _load_state()
    leads_st: dict = dict(st.get("leads") or {})
    now_ts = time.time()
    max_per_lead = int(cfg.get("nhi_max_nudges_per_lead", 4))
    digest_cooldown_sec = int(cfg.get("nhi_digest_interval_minutes", 90)) * 60
    sent_count = 0
    digest_pool: list[dict] = []

    for x in sorted(uncalled, key=lambda r: r["wait_minutes"], reverse=True):
        lid = str(x["id"])
        wait_m = float(x.get("wait_minutes") or 0.0)
        rec = dict(leads_st.get(lid) or {"count": 0, "last_tier": 0, "last_ts": 0.0})
        if rec["count"] >= max_per_lead:
            continue

        ph = _esc(x.get("phone") or "")
        zalo_link = f" · <a href='https://zalo.me/{ph}'>Mở Zalo</a>" if ph.startswith("0") else ""
        obs_txt = f"\n• Ghi chú lúc đăng ký: <i>{_esc(x['form_obstacle'])}</i>" if x.get("form_obstacle") else ""

        # Nấc 1: 20–49 phút (hoặc khách qua đêm sáng ra nhắc lần đầu)
        if wait_m >= 20 and rec["last_tier"] == 0 and wait_m < 90:
            msg = (
                f"🌿 <b>Nhi ơi, có khách mới vừa xem bài xong (~{int(round(wait_m))} phút trước)</b>\n"
                f"• Anh/chị: <b>{_esc(x['name'])}</b> — 📞 <code>{ph}</code>{zalo_link}\n"
                f"• Lĩnh vực: {_esc(x['industry'])} <i>(từ bài {_esc(x['ad_label'])})</i>{obs_txt}\n\n"
                f"💬 <b>Gợi ý mở lời nhanh:</b>\n<i>{_opening_hint(x)}</i>\n\n"
                f"✨ Tầm này khách vẫn đang cầm điện thoại nên dễ bắt máy nhất, Nhi gọi thử nha!"
            )
            if send_to_nhi(msg, cfg, dry_run=dry_run):
                sent_count += 1
                if not dry_run and cfg.get("nhi_nudge_enabled", False):
                    leads_st[lid] = {"count": rec["count"] + 1, "last_tier": 1, "last_ts": now_ts}
            continue

        # Nấc 2: 50–110 phút
        if wait_m >= 50 and rec["last_tier"] <= 1 and (now_ts - float(rec["last_ts"])) >= 1500 and wait_m < 120:
            msg = (
                f"☕ <b>Nhắc nhẹ giúp Nhi: anh/chị {_esc(x['name'])} đang đợi mình kết nối</b>\n"
                f"• SĐT: <code>{ph}</code>{zalo_link} · Ngành: {_esc(x['industry'])}\n"
                f"• Nếu Nhi gọi mà khách đang họp chưa bắt máy, Nhi kết bạn Zalo nhắn trước 1 câu ngắn để giữ cảm xúc lúc khách vừa xem video nhé!"
            )
            if send_to_nhi(msg, cfg, dry_run=dry_run):
                sent_count += 1
                if not dry_run and cfg.get("nhi_nudge_enabled", False):
                    leads_st[lid] = {"count": rec["count"] + 1, "last_tier": 2, "last_ts": now_ts}
            continue

        # Khách chờ >= 90 phút (hoặc qua đêm): đưa vào Sổ tay gom theo ca để không bắn lẻ tẻ nhiều tin
        if wait_m >= 90 and (now_ts - float(rec["last_ts"])) >= digest_cooldown_sec:
            digest_pool.append(x)

    if digest_pool and (dry_run or (now_ts - float(st.get("last_digest_ts") or 0.0)) >= digest_cooldown_sec):
        lines = []
        for x in digest_pool[:5]:
            ph = _esc(x.get("phone") or "")
            zl = f" (<a href='https://zalo.me/{ph}'>Zalo</a>)" if ph.startswith("0") else ""
            lines.append(f"• <b>{_esc(x['name'])}</b> · <code>{ph}</code>{zl} — {_esc(x['industry'][:35])}")
        msg = (
            f"📋 <b>Sổ tay K5 gửi Nhi ({len(digest_pool)} anh/chị chưa kịp kết nối)</b>\n"
            + "\n".join(lines)
            + "\n\n💡 <i>Nhi gọi xong người nào chỉ cần gọi bằng điện thoại/Mac hoặc thêm chữ <code>- Nhi đã gọi</code> trong Danh bạ là bảng <a href='https://led.fedu.vn'>Sổ khách LED</a> tự gạch tên để không nhắc lại Nhi nữa nha!</i>"
        )
        if send_to_nhi(msg, cfg, dry_run=dry_run):
            sent_count += 1
            if not dry_run and cfg.get("nhi_nudge_enabled", False):
                st["last_digest_ts"] = now_ts
                for x in digest_pool[:5]:
                    lid = str(x["id"])
                    r0 = dict(leads_st.get(lid) or {"count": 0, "last_tier": 2, "last_ts": 0.0})
                    leads_st[lid] = {"count": r0["count"] + 1, "last_tier": 3, "last_ts": now_ts}

    if not dry_run and cfg.get("nhi_nudge_enabled", False):
        st["leads"] = leads_st
        _save_state(st)
    return sent_count
