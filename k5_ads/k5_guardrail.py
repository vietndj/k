#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_guardrail.py — Bộ đánh giá & phân loại quảng cáo K5 (100% Read-Only · Chỉ Khuyến Nghị).
- TUYỆT ĐỐI KHÔNG tự tắt bài, KHÔNG tự tăng tiền, KHÔNG tự tạo bài nháp trên Meta (tuân thủ Ranh Giới Đỏ số 1).
- Tách riêng tiêu chuẩn chấm bài Video (CPL + Hook 3s + Link CTR + Mỏi bài) và Ảnh tĩnh (CPL + Link CTR + LPV, bỏ Hook).
"""
from __future__ import annotations

import datetime as dt
from k5_crm_meta import (
    CAMPAIGN_SPEND_CAP,
    K5_CLASS_DATE,
    K5_MAIN_ADSET_ID,
    K5_START_DATE,
    K5_STOP_ADS_DATE,
    VN_TZ,
    WRONG_PIXEL_ADSET_ID,
    extract_action,
    is_image_ad,
    load_k5_config,
    parse_insight_row,
    short_ad_label,
)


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
        return "0đ"
    rounded = round(v, 2)
    if abs(rounded - round(rounded)) < 1e-6:
        return f"{int(round(rounded))}tr"
    if abs(rounded * 10 - round(rounded * 10)) < 1e-6:
        return f"{rounded:.1f}".replace(".", ",") + "tr"
    return f"{rounded:.2f}".replace(".", ",") + "tr"


def eval_cpl_badge(cpl: int, forms: int, spend: int, cfg: dict) -> str:
    good_max = int(cfg.get("cpl_good_max_vnd", 150_000))
    warn_max = int(cfg.get("cpl_warn_max_vnd", 250_000))
    if forms <= 0:
        return "🔴 0 khách" if spend >= warn_max else "⏳ Đang phân phối"
    if cpl <= good_max:
        return "🟢 Rẻ"
    if cpl <= warn_max:
        return "🟡 Chấp nhận được"
    return "🔴 Đắt"


def evaluate_k5_snapshot(meta: dict, crm: dict, cfg: dict | None = None) -> dict:
    cfg = cfg or load_k5_config()
    now_vn = dt.datetime.now(VN_TZ)
    today = now_vn.date()

    acc = meta.get("account") or {}
    camp = meta.get("campaign") or {}
    camp_eff = str(camp.get("effective_status") or "PAUSED")
    adsets = [a for a in ((meta.get("adsets") or {}).get("data") or []) if str(a.get("id")) != WRONG_PIXEL_ADSET_ID]
    adset_eff_map = {str(a.get("id")): str(a.get("effective_status") or "PAUSED") for a in adsets}
    ads_all = [a for a in ((meta.get("ads") or {}).get("data") or []) if str(a.get("adset_id")) != WRONG_PIXEL_ADSET_ID]

    ins_lt_map = {str(r.get("ad_id")): parse_insight_row(r) for r in ((meta.get("ins_lifetime") or {}).get("data") or [])}
    ins_td_map = {str(r.get("ad_id")): parse_insight_row(r) for r in ((meta.get("ins_today") or {}).get("data") or [])}
    ins_7d_map = {str(r.get("ad_id")): parse_insight_row(r) for r in ((meta.get("ins_7d") or {}).get("data") or [])}

    def _camp_metric(key: str) -> dict:
        rows = (meta.get(key) or {}).get("data") or []
        if not rows:
            return {"spend": 0, "impressions": 0, "reach": 0, "pixel_lead": 0, "pixel_purchase": 0, "lpv": 0}
        r0 = rows[0]
        acts = r0.get("actions") or []
        return {
            "spend": round(float(r0.get("spend") or 0)),
            "impressions": int(r0.get("impressions") or 0),
            "reach": int(r0.get("reach") or 0),
            "pixel_lead": extract_action(acts, ("offsite_conversion.fb_pixel_lead", "lead")),
            "pixel_purchase": extract_action(acts, ("offsite_conversion.fb_pixel_purchase", "omni_purchase", "purchase")),
            "lpv": extract_action(acts, ("landing_page_view", "omni_landing_page_view")),
        }

    c_td = _camp_metric("camp_today")
    c_lt = _camp_metric("camp_lifetime")
    c_7d = _camp_metric("camp_7d")

    spend_cap = int(camp.get("spend_cap") or cfg.get("campaign_spend_cap_vnd", CAMPAIGN_SPEND_CAP))
    daily_budget = sum(int(a.get("daily_budget") or 0) for a in adsets if a.get("effective_status") == "ACTIVE") or 300_000
    days_running = max(1, (today - K5_START_DATE).days + 1)
    days_to_class = max(0, (K5_CLASS_DATE - today).days)
    ads_days_left = max(1, (K5_STOP_ADS_DATE - today).days + 1)
    budget_remaining = max(0, spend_cap - c_lt["spend"])
    pacing_needed_daily = round(budget_remaining / ads_days_left)

    s_ads = crm["summary"]["ads_utm"]
    s_no_utm = crm["summary"]["form_no_utm"]
    leads_td_strict = s_ads["today"]
    leads_td_incl = s_ads["today"] + s_no_utm["today"]
    leads_lt_strict = s_ads["total"]
    leads_lt_incl = s_ads["total"] + s_no_utm["total"]

    cpl_td = round(c_td["spend"] / leads_td_incl) if leads_td_incl > 0 else 0
    cpl_lt_strict = round(c_lt["spend"] / leads_lt_strict) if leads_lt_strict > 0 else 0
    cpl_lt_incl = round(c_lt["spend"] / leads_lt_incl) if leads_lt_incl > 0 else 0
    ads_paid_cnt = s_ads["paid_count"]
    cac_ads_strict = round(c_lt["spend"] / ads_paid_cnt) if ads_paid_cnt > 0 else 0

    urgent_issues: list[str] = []
    acc_status = int(acc.get("account_status") or 1)
    if acc_status != 1:
        urgent_issues.append(f"Tài khoản {acc.get('name', 'VNCreative 01')} báo lỗi thanh toán/trạng thái (mã {acc_status}).")
    if camp_eff == "ACTIVE" and now_vn.hour >= 12 and c_td["impressions"] == 0:
        urgent_issues.append("Chiến dịch K5 đang bật nhưng 0 lượt hiển thị sau 12h trưa.")
    if camp_eff == "ACTIVE" and daily_budget > 0 and c_td["spend"] > int(daily_budget * 1.5):
        urgent_issues.append(f"Chi tiêu hôm nay ({fmt_k(c_td['spend'])}) vượt 150% ngân sách ngày ({fmt_k(daily_budget)}).")

    total_planned_days = max(1, (K5_STOP_ADS_DATE - K5_START_DATE).days + 1)
    planned_spend_to_date = round(spend_cap * min(days_running, total_planned_days) / total_planned_days)
    overrun_pct = float(cfg.get("pacing_overrun_warn_pct", 10.0))
    pacing_overrun = c_lt["spend"] > round(planned_spend_to_date * (1.0 + overrun_pct / 100.0))
    if pacing_overrun:
        urgent_issues.append(
            f"Lũy kế ({fmt_tr(c_lt['spend'])}) đang vượt hơn {overrun_pct:.0f}% so với mốc phân bổ ngày #{days_running} ({fmt_tr(planned_spend_to_date)})."
        )

    cfg_min_hook = float(cfg.get("video_min_hook_pct", 18.0))
    cfg_min_ctr = float(cfg.get("min_link_ctr_pct", 1.0))
    cfg_good_ctr = float(cfg.get("good_link_ctr_pct", 1.5))
    cfg_n1 = int(cfg.get("video_cut_n1_vnd", 150_000))
    cfg_n2 = int(cfg.get("video_cut_spend_zero_form_vnd", 350_000))
    cfg_n3 = int(cfg.get("video_cut_n3_vnd", 600_000))
    cfg_cpl_cut = int(cfg.get("cpl_cut_vnd", 300_000))
    cfg_cpl_warn = int(cfg.get("cpl_warn_max_vnd", 250_000))
    cfg_cpl_scale = int(cfg.get("scale_cpl_max_vnd", 200_000))
    cfg_n3_called = int(cfg.get("n3_min_called", 3))
    cfg_img_cut = int(cfg.get("image_cut_spend_zero_form_vnd", 150_000))
    cfg_img_impr = int(cfg.get("image_cut_impr_low_ctr", 2000))
    cfg_freq_max = float(cfg.get("fatigue_max_freq_7d", 2.5))
    cfg_ctr_drop_max = float(cfg.get("fatigue_ctr_drop_pct", 30.0))

    eval_ads: list[dict] = []
    cut_candidates: list[str] = []
    cut_records: list[dict] = []
    starved_ads: list[str] = []
    fatigued_ads: list[str] = []
    winners: list[str] = []
    pixel_led_mismatch: list[str] = []

    for a in ads_all:
        aid = str(a.get("id") or "")
        aname = str(a.get("name") or aid)
        eff = str(a.get("effective_status") or "PAUSED")
        as_eff = adset_eff_map.get(str(a.get("adset_id") or K5_MAIN_ADSET_ID), "PAUSED")
        active = (eff == "ACTIVE" and as_eff == "ACTIVE" and camp_eff == "ACTIVE")
        m_lt = ins_lt_map.get(aid) or {}
        m_td = ins_td_map.get(aid) or {}
        m_7d = ins_7d_map.get(aid) or {}
        if not active and int(m_lt.get("spend") or 0) <= 0:
            continue
        if eff in ("DISAPPROVED", "WITH_ISSUES"):
            urgent_issues.append(f"Bài {short_ad_label(aname)} bị từ chối hoặc lỗi duyệt ({eff}).")

        img = is_image_ad(aname, a.get("creative"))
        crm_b = crm["by_utm"].get(aname) or {}
        led_holds = int(crm_b.get("holds") or 0)
        led_holds_td = int(crm_b.get("holds_today") or 0)
        led_called = int(crm_b.get("called") or 0)
        led_neg = int(crm_b.get("negotiating") or 0)
        led_paid = int(crm_b.get("paid") or 0)
        px_lt = int(m_lt.get("pixel_forms") or 0)
        # NGUYÊN TẮC CHỐT: Chỉ tin khách thật trên LED (forms_truth = led_holds); Pixel chỉ báo lệch UTM
        forms_truth = led_holds
        if px_lt > led_holds:
            pixel_led_mismatch.append(f"{short_ad_label(aname)} (Pixel {px_lt} > LED {led_holds} — kiểm khách thiếu UTM)")

        sp_lt = int(m_lt.get("spend") or 0)
        sp_td = int(m_td.get("spend") or 0)
        impr_lt = int(m_lt.get("impressions") or 0)
        ctr_lt = float(m_lt.get("link_ctr") or 0.0)
        ctr_td = float(m_td.get("link_ctr") or 0.0)
        ctr_7d = float(m_7d.get("link_ctr") or ctr_lt)
        hook_lt = None if img else float(m_lt.get("hook_pct") or 0.0)
        lpv_lt = int(m_lt.get("lpv") or 0)
        freq_7d = float(m_7d.get("frequency") or m_lt.get("frequency") or 0.0)
        ad_cpl = round(sp_lt / forms_truth) if forms_truth > 0 else 0
        spend_share_td = round(sp_td / c_td["spend"] * 100.0, 1) if c_td["spend"] > 0 else 0.0

        # Chẩn đoán 4 ô (Hook x CTR — đồng bộ 100% với k5_config.json)
        if img:
            diag_4box = "Ảnh CTR tốt" if ctr_lt >= cfg_good_ctr else ("Ảnh CTR thấp" if impr_lt >= 500 and ctr_lt < cfg_min_ctr else "Đang lấy mẫu")
        else:
            hi_hook = (hook_lt or 0) >= cfg_min_hook
            hi_ctr = ctr_lt >= cfg_good_ctr
            if hi_hook and hi_ctr and forms_truth == 0 and lpv_lt >= 20:
                diag_4box = "Lệch trang đích / lời mời"
            elif hi_hook and hi_ctr:
                diag_4box = "Mở đầu & lời mời khớp"
            elif hi_hook and not hi_ctr:
                diag_4box = "Thân bài / nút bấm yếu"
            elif not hi_hook and hi_ctr:
                diag_4box = "Cần sửa 3 giây đầu"
            else:
                diag_4box = "Cả mở đầu & CTR yếu"

        qual_after_call = (
            f"{led_paid} đóng tiền" if led_paid > 0 else
            (f"{led_neg} khá chốt/đang chăm" if led_neg > 0 else
             (f"Đã gọi {led_called}/{led_holds}, 0 khá chốt" if led_called > 0 else "Chưa có dữ liệu gọi"))
        )

        # Cầu chì cắt lỗ 3 nấc ("150 nhìn mắt · 350 nhìn khách · 600 nhìn giá — Chỉ tin LED")
        status_tag = "⏳ Đang phân phối"
        note = diag_4box
        cut_tier = ""
        if img:
            if forms_truth == 0 and (sp_lt >= cfg_img_cut or (impr_lt >= cfg_img_impr and ctr_lt < cfg_min_ctr)):
                status_tag = "🔴 Cắt Ảnh (150k)"
                cut_tier = "IMG_150K"
                note = f"Tiêu {fmt_k(sp_lt)}, 0 khách LED (CTR {ctr_lt:.2f}%)"
                if active:
                    cut_candidates.append(f"{short_ad_label(aname)} ({fmt_k(sp_lt)}, 0 khách LED)")
                    cut_records.append({"ad_id": aid, "tier": cut_tier, "summary": cut_candidates[-1]})
            elif forms_truth > 0 and ad_cpl <= cfg_cpl_warn:
                status_tag = "🟢 Đang ra khách"
                winners.append(short_ad_label(aname))
        else:
            ctr_drop = round((ctr_7d - ctr_td) / ctr_7d * 100.0, 1) if (ctr_7d >= 1.0 and int(m_td.get("impressions") or 0) >= 300 and ctr_td < ctr_7d) else 0.0
            is_fatigued = freq_7d > cfg_freq_max or ctr_drop >= cfg_ctr_drop_max
            if sp_lt >= cfg_n1 and forms_truth == 0 and ((hook_lt or 0) < cfg_min_hook or ctr_lt < cfg_min_ctr):
                status_tag = "🔴 Cắt Nấc 1 (150k)"
                cut_tier = "N1_150K"
                note = f"0 khách LED · Hook {hook_lt:.0f}% (<{cfg_min_hook:.0f}%) hoặc CTR {ctr_lt:.2f}% (<{cfg_min_ctr:.1f}%)"
                if active:
                    cut_candidates.append(f"{short_ad_label(aname)} (Nấc 1: {fmt_k(sp_lt)}, Hook {hook_lt:.0f}%, CTR {ctr_lt:.2f}%)")
                    cut_records.append({"ad_id": aid, "tier": cut_tier, "summary": cut_candidates[-1]})
            elif sp_lt >= cfg_n2 and forms_truth == 0:
                status_tag = "🔴 Cắt Nấc 2 (350k)"
                cut_tier = "N2_350K"
                px_hint = f" (Pixel ghi {px_lt} nhưng 0 LED)" if px_lt > 0 else ""
                note = f"Tiêu {fmt_k(sp_lt)}, 0 khách thật trên LED{px_hint}"
                if active:
                    cut_candidates.append(f"{short_ad_label(aname)} (Nấc 2: {fmt_k(sp_lt)}, 0 khách LED{px_hint})")
                    cut_records.append({"ad_id": aid, "tier": cut_tier, "summary": cut_candidates[-1]})
            elif sp_lt >= cfg_n3 and (forms_truth == 0 or ad_cpl > cfg_cpl_cut or (led_called >= cfg_n3_called and led_neg == 0 and led_paid == 0)):
                status_tag = "🔴 Cắt Nấc 3 (600k)"
                cut_tier = "N3_600K"
                note = f"CPL LED {fmt_k(ad_cpl)} (>{fmt_k(cfg_cpl_cut)})" if ad_cpl > cfg_cpl_cut else f"Đã gọi {led_called} khách, 0 khá chốt"
                if active:
                    cut_candidates.append(f"{short_ad_label(aname)} (Nấc 3: {note})")
                    cut_records.append({"ad_id": aid, "tier": cut_tier, "summary": cut_candidates[-1]})
            elif active and sp_td == 0 and c_td["spend"] >= 150_000 and sp_lt >= 100_000 and (ctr_lt >= 2.0 or forms_truth >= 1 or px_lt >= 1):
                status_tag = "⚪ Bị bỏ đói 0đ"
                note = f"CTR {ctr_lt:.2f}%, {led_holds} LED (Pixel {px_lt}) nhưng nay 0đ"
                starved_ads.append(short_ad_label(aname))
            elif forms_truth > 0 and ad_cpl <= cfg_cpl_warn:
                status_tag = "🟢 Đang thắng"
                winners.append(short_ad_label(aname))
                if is_fatigued:
                    note = f"Mỏi bài (Tần suất {freq_7d:.2f}, CTR giảm {ctr_drop:.0f}%)"
                    fatigued_ads.append(f"{short_ad_label(aname)} ({note})")
                elif forms_truth >= 2 and ad_cpl <= cfg_cpl_scale and (led_neg >= 1 or led_paid >= 1):
                    note = f"Đạt chuẩn tăng +20%/48h ({qual_after_call})"
                else:
                    note = f"{diag_4box} · {qual_after_call}"

        eval_ads.append({
            "ad_id": aid, "ad_name": aname, "label": short_ad_label(aname), "kind": "Ảnh tĩnh" if img else "Video",
            "active": active, "spend_today": sp_td, "spend_lt": sp_lt, "spend_share_td_pct": spend_share_td,
            "impressions_lt": impr_lt, "lpv_lt": lpv_lt, "link_ctr_lt": ctr_lt, "link_ctr_td": ctr_td,
            "hook_pct_lt": hook_lt, "frequency_7d": freq_7d, "led_holds_td": led_holds_td,
            "led_holds_lt": led_holds, "pixel_forms_lt": px_lt, "forms_best": forms_truth, "forms_truth": forms_truth,
            "led_paid": led_paid, "led_negotiating": led_neg, "cpl": ad_cpl,
            "diag_4box": diag_4box, "qual_after_call": qual_after_call,
            "status_tag": status_tag, "cut_tier": cut_tier, "note": note,
        })

    eval_ads.sort(
        key=lambda x: (1 if x["status_tag"] != "⏳ Đang phân phối" else 0, x["forms_truth"], x["spend_lt"], x["spend_today"]),
        reverse=True,
    )
    return {
        "evaluated_at": now_vn.isoformat(timespec="seconds"),
        "account_balance_vnd": round(float(acc.get("balance") or 0)),
        "payment_card": ((acc.get("funding_source_details") or {}).get("display_string") or cfg.get("payment_card", "VISA *9431")),
        "campaign_status": camp_eff,
        "days_running": days_running, "days_to_class": days_to_class, "ads_days_left": ads_days_left,
        "spend_cap_vnd": spend_cap, "budget_remaining_vnd": budget_remaining,
        "daily_budget_vnd": daily_budget, "pacing_needed_daily_vnd": pacing_needed_daily,
        "planned_spend_to_date_vnd": planned_spend_to_date, "pacing_overrun": pacing_overrun,
        "today": {**c_td, "led_leads_strict": leads_td_strict, "led_leads_incl": leads_td_incl, "cpl": cpl_td, "cpl_badge": eval_cpl_badge(cpl_td, leads_td_incl, c_td["spend"], cfg)},
        "lifetime": {**c_lt, "led_leads_strict": leads_lt_strict, "led_leads_incl": leads_lt_incl, "cpl_strict": cpl_lt_strict, "cpl_incl": cpl_lt_incl, "cac_ads_strict": cac_ads_strict},
        "last_7d": c_7d,
        "ads": eval_ads, "urgent_issues": urgent_issues, "cut_candidates": cut_candidates,
        "cut_records": cut_records, "pixel_led_mismatch": pixel_led_mismatch,
        "starved_ads": starved_ads, "fatigued_ads": fatigued_ads, "winners": winners,
    }
