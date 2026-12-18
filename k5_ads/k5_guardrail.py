#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_guardrail.py — Bộ đánh giá & phân loại quảng cáo K5 (100% Read-Only · Chỉ Khuyến Nghị).
- TUYỆT ĐỐI KHÔNG tự tắt bài, KHÔNG tự tăng tiền, KHÔNG tự tạo bài nháp trên Meta (tuân thủ Ranh Giới Đỏ số 1).
- Tách riêng tiêu chuẩn chấm bài Video (CPL + Hook 3s + Link CTR + Mỏi bài) và Ảnh tĩnh (CPL + Link CTR + LPV, bỏ Hook).
"""
from __future__ import annotations

import datetime as dt
import math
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
    parse_vn_dt,
    short_ad_label,
)


def p_good(
    k: int,
    S: int | float,
    a0: int = 2,
    b0: int | float = 404_000,
    target: int | float = 250_000,
) -> float:
    """Xác suất hậu nghiệm Gamma-Poisson để CPL thật <= target."""
    a = max(1, int(a0) + max(0, int(k)))
    x = max(0.0, float(b0 + float(S or 0)) / float(max(1, target)))
    return math.exp(-x) * sum((x ** i) / math.factorial(i) for i in range(a))


def extra_spend_to_decide(
    k: int,
    S: int | float,
    a0: int = 2,
    b0: int | float = 404_000,
    target: int | float = 250_000,
    cut_p: float = 0.10,
    min_spend: int = 550_000,
) -> int:
    """Số tiền cần chạy thêm (nếu không có thêm khách) để đủ bằng chứng đề nghị tắt."""
    cur_s = max(0, int(round(S or 0)))
    test_s = cur_s
    for _ in range(600):
        if test_s >= min_spend and p_good(k, test_s, a0=a0, b0=b0, target=target) < cut_p:
            return max(0, test_s - cur_s)
        test_s += 10_000
    return max(0, test_s - cur_s)


def attribute_leads_by_ad_id(ads_all: list[dict], crm: dict) -> dict[str, dict]:
    """Gán khách LED cho đúng thế hệ bài quảng cáo theo created_time gần nhất <= thời điểm đăng ký."""
    today_iso = str(crm.get("today_iso") or "")
    epoch_min = dt.datetime(2020, 1, 1, tzinfo=VN_TZ)
    ads_by_name: dict[str, list[tuple[dt.datetime, str]]] = {}
    for a in ads_all:
        aid = str(a.get("id") or "")
        aname = str(a.get("name") or "").strip()
        if not aid or not aname:
            continue
        cdt = parse_vn_dt(a.get("created_time")) or epoch_min
        ads_by_name.setdefault(aname, []).append((cdt, aid))
    for aname in ads_by_name:
        ads_by_name[aname].sort(key=lambda pair: pair[0])

    by_ad_id: dict[str, dict] = {}
    for item in (crm.get("groups", {}).get("ads_utm") or []):
        u = str(item.get("utm_content") or "").strip()
        cands = ads_by_name.get(u)
        if not cands:
            continue
        ldt = parse_vn_dt(item.get("created_at"))
        chosen_aid = cands[0][1]
        if ldt is not None:
            eligible = [aid for cdt, aid in cands if cdt <= ldt]
            if eligible:
                chosen_aid = eligible[-1]
        b = by_ad_id.setdefault(
            chosen_aid,
            {"holds": 0, "holds_today": 0, "called": 0, "unqualified": 0, "negotiating": 0, "paid": 0, "paid_vnd": 0},
        )
        b["holds"] += 1
        if item.get("created_date") == today_iso:
            b["holds_today"] += 1
        if item.get("is_called"):
            b["called"] += 1
        st = str(item.get("stage") or "").lower()
        if st == "unqualified":
            b["unqualified"] += 1
        if st in ("negotiating", "enrolled"):
            b["negotiating"] += 1
        if item.get("is_paid"):
            b["paid"] += 1
            b["paid_vnd"] += int(item.get("net_after_refund_vnd") or 0)
    return by_ad_id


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
    cfg_good_ctr = float(cfg.get("good_link_ctr_pct", 1.5))
    cfg_min_ctr = float(cfg.get("min_link_ctr_pct", 1.0))
    cfg_cpl_scale = int(cfg.get("scale_cpl_max_vnd", 200_000))
    cfg_freq_max = float(cfg.get("fatigue_max_freq_7d", 2.5))
    cfg_ctr_drop_max = float(cfg.get("fatigue_ctr_drop_pct", 30.0))

    prior_a0 = int(cfg.get("v4_prior_alpha", 2))
    prior_b0 = int(cfg.get("v4_prior_beta_vnd", 404_000))
    target_cpl = int(cfg.get("v4_target_cpl_vnd", 250_000))
    cut_prob = float(cfg.get("v4_cut_prob", 0.10))
    cut_min_spend = int(cfg.get("v4_cut_min_spend_vnd", 550_000))
    good_prob = float(cfg.get("v4_good_prob", 0.60))
    good_min_leads = int(cfg.get("v4_good_min_leads", 2))
    early_min_spend = int(cfg.get("early_cut_min_spend_vnd", 200_000))
    early_min_impr = int(cfg.get("early_cut_min_impr", 1000))
    early_hook = float(cfg.get("early_cut_hook_pct", 15.0))
    early_ctr = float(cfg.get("early_cut_ctr_pct", 0.8))

    adset_budget_map = {str(a.get("id")): int(a.get("daily_budget") or 0) for a in adsets}
    active_count_by_adset: dict[str, int] = {}
    for a in ads_all:
        as_id = str(a.get("adset_id") or "")
        if str(a.get("effective_status") or "PAUSED") == "ACTIVE" and adset_eff_map.get(as_id) == "ACTIVE" and camp_eff == "ACTIVE":
            active_count_by_adset[as_id] = active_count_by_adset.get(as_id, 0) + 1

    by_ad_id = attribute_leads_by_ad_id(ads_all, crm)

    eval_ads: list[dict] = []
    history_ads: list[dict] = []
    cut_candidates: list[str] = []
    cut_records: list[dict] = []
    starved_ads: list[str] = []
    stalled_ads: list[str] = []
    fatigued_ads: list[str] = []
    winners: list[str] = []
    pixel_led_mismatch: list[str] = []

    for a in ads_all:
        aid = str(a.get("id") or "")
        aname = str(a.get("name") or aid)
        as_id = str(a.get("adset_id") or K5_MAIN_ADSET_ID)
        eff = str(a.get("effective_status") or "PAUSED")
        as_eff = adset_eff_map.get(as_id, "PAUSED")
        active = (eff == "ACTIVE" and as_eff == "ACTIVE" and camp_eff == "ACTIVE")
        m_lt = ins_lt_map.get(aid) or {}
        m_td = ins_td_map.get(aid) or {}
        m_7d = ins_7d_map.get(aid) or {}
        if eff in ("DISAPPROVED", "WITH_ISSUES") and as_eff == "ACTIVE":
            urgent_issues.append(f"Bài {short_ad_label(aname)} bị từ chối hoặc lỗi duyệt ({eff}).")

        img = is_image_ad(aname, a.get("creative"))
        crm_b = by_ad_id.get(aid) or {}
        led_holds = int(crm_b.get("holds") or 0)
        led_holds_td = int(crm_b.get("holds_today") or 0)
        led_called = int(crm_b.get("called") or 0)
        led_neg = int(crm_b.get("negotiating") or 0)
        led_paid = int(crm_b.get("paid") or 0)
        px_lt = int(m_lt.get("pixel_forms") or 0)
        forms_truth = led_holds

        sp_lt = int(m_lt.get("spend") or 0)
        sp_td = int(m_td.get("spend") or 0)
        if not active and sp_lt <= 0 and led_holds <= 0:
            continue

        impr_lt = int(m_lt.get("impressions") or 0)
        ctr_lt = float(m_lt.get("link_ctr") or 0.0)
        ctr_td = float(m_td.get("link_ctr") or 0.0)
        ctr_7d = float(m_7d.get("link_ctr") or ctr_lt)
        hook_lt = None if img else float(m_lt.get("hook_pct") or 0.0)
        lpv_lt = int(m_lt.get("lpv") or 0)
        freq_7d = float(m_7d.get("frequency") or m_lt.get("frequency") or 0.0)
        ad_cpl = round(sp_lt / forms_truth) if forms_truth > 0 else 0
        spend_share_td = round(sp_td / c_td["spend"] * 100.0, 1) if c_td["spend"] > 0 else 0.0

        if img:
            diag_4box = "Ảnh CTR tốt" if ctr_lt >= cfg_good_ctr else ("Ảnh CTR thấp" if impr_lt >= 500 and ctr_lt < cfg_min_ctr else "Đang lấy mẫu")
        else:
            hi_hook = (hook_lt or 0.0) >= cfg_min_hook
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
                diag_4box = "Đang lấy mẫu" if impr_lt < 300 else "Cả mở đầu & CTR yếu"

        qual_after_call = (
            f"{led_paid} đóng tiền" if led_paid > 0 else
            (f"{led_neg} khá chốt" if led_neg > 0 else
             (f"Đã gọi {led_called}/{led_holds}, 0 khá chốt" if led_called > 0 else "Chưa có dữ liệu gọi"))
        )

        prob_val = round(p_good(forms_truth, sp_lt, a0=prior_a0, b0=prior_b0, target=target_cpl), 4)
        extra_vnd = extra_spend_to_decide(forms_truth, sp_lt, a0=prior_a0, b0=prior_b0, target=target_cpl, cut_p=cut_prob, min_spend=cut_min_spend)

        if not active:
            history_ads.append({
                "ad_id": aid, "ad_name": aname, "label": short_ad_label(aname), "kind": "Ảnh tĩnh" if img else "Video",
                "active": False, "adset_id": as_id, "daily_budget_vnd": adset_budget_map.get(as_id, 0),
                "spend_today": sp_td, "spend_lt": sp_lt, "spend_share_td_pct": spend_share_td,
                "impressions_lt": impr_lt, "lpv_lt": lpv_lt, "link_ctr_lt": ctr_lt, "link_ctr_td": ctr_td,
                "hook_pct_lt": hook_lt, "frequency_7d": freq_7d, "led_holds_td": led_holds_td,
                "led_holds_lt": led_holds, "pixel_forms_lt": px_lt, "forms_best": forms_truth, "forms_truth": forms_truth,
                "led_paid": led_paid, "led_negotiating": led_neg, "cpl": ad_cpl,
                "p_good": prob_val, "extra_spend_to_decide_vnd": 0,
                "diag_4box": diag_4box, "qual_after_call": qual_after_call,
                "status_tag": "⏸️ Đã dừng", "cut_tier": "", "note": f"Đợt cũ · {qual_after_call}",
                "verdict_text": "⏸️ Đã dừng",
            })
            continue

        if px_lt > led_holds:
            pixel_led_mismatch.append(f"{short_ad_label(aname)} (Pixel {px_lt} > LED {led_holds} — kiểm khách thiếu UTM)")

        ctr_drop = round((ctr_7d - ctr_td) / ctr_7d * 100.0, 1) if (ctr_7d >= 1.0 and int(m_td.get("impressions") or 0) >= 300 and ctr_td < ctr_7d) else 0.0
        is_fatigued = (not img) and (freq_7d > cfg_freq_max or ctr_drop >= cfg_ctr_drop_max)

        cut_tier = ""
        low_hook = (not img) and ((hook_lt or 0.0) < early_hook)
        low_ctr = ctr_lt < early_ctr
        if sp_lt >= early_min_spend and forms_truth == 0 and impr_lt >= early_min_impr and (low_hook or low_ctr):
            status_tag = "🔴 Sửa/tắt sớm"
            cut_tier = "EARLY_TECH"
            reason_tech = f"Hook {hook_lt:.0f}% (<{early_hook:.0f}%)" if low_hook else f"CTR {ctr_lt:.2f}% (<{early_ctr:.1f}%)"
            note = f"Tiêu {fmt_k(sp_lt)}, {impr_lt} hiển thị, 0 khách · lỗi {reason_tech}"
            verdict_text = f"🔴 Sửa/tắt sớm (lỗi {'video 3s đầu' if low_hook else 'chữ mở bài'} · {reason_tech})"
            cut_candidates.append(f"{short_ad_label(aname)} (Cắt sớm: {fmt_k(sp_lt)}, 0 khách, {reason_tech})")
            cut_records.append({"ad_id": aid, "tier": cut_tier, "summary": cut_candidates[-1]})
        elif sp_lt >= cut_min_spend and prob_val < cut_prob:
            status_tag = "🔴 Đề nghị TẮT"
            cut_tier = "PROB_CUT"
            note = f"Tiêu {fmt_k(sp_lt)} → {forms_truth} khách LED · khó về ≤{fmt_k(target_cpl)}/khách"
            verdict_text = f"🔴 Đề nghị TẮT (khó về được ≤{fmt_k(target_cpl)}/khách)"
            cut_candidates.append(f"{short_ad_label(aname)} (Đã tiêu {fmt_k(sp_lt)} → {forms_truth} khách, khó về ≤{fmt_k(target_cpl)}/khách)")
            cut_records.append({"ad_id": aid, "tier": cut_tier, "summary": cut_candidates[-1]})
        elif prob_val >= good_prob and forms_truth >= good_min_leads:
            status_tag = "🟢 Đang ra khách tốt"
            winners.append(short_ad_label(aname))
            if is_fatigued:
                note = f"Mỏi bài (Tần suất {freq_7d:.2f}, CTR giảm {ctr_drop:.0f}%)"
                fatigued_ads.append(f"{short_ad_label(aname)} ({note})")
            elif ad_cpl <= cfg_cpl_scale and (led_neg >= 1 or led_paid >= 1):
                note = f"Đạt chuẩn giữ/tăng nhẹ +20% ({qual_after_call})"
            else:
                note = f"CPL {fmt_k(ad_cpl)} · {qual_after_call}"
            verdict_text = f"🟢 Đang ra khách tốt (CPL {fmt_k(ad_cpl)} · {qual_after_call})"
        else:
            siblings_active = active_count_by_adset.get(as_id, 1)
            if sp_td == 0 and c_td["spend"] >= 150_000 and now_vn.hour >= 12:
                if siblings_active <= 1:
                    status_tag = "⚪ Kẹt phân phối 0đ"
                    note = f"Nhóm riêng nhưng nay 0đ · cần chạy thêm ~{fmt_k(extra_vnd)} để xét"
                    verdict_text = f"⚪ Kẹt phân phối 0đ hôm nay (chạy thêm ~{fmt_k(extra_vnd)} để đủ mẫu)"
                    stalled_ads.append(short_ad_label(aname))
                elif sp_lt >= 100_000 and (ctr_lt >= 2.0 or forms_truth >= 1 or px_lt >= 1):
                    status_tag = "⚪ Bị bỏ đói 0đ"
                    note = f"CTR {ctr_lt:.2f}%, {led_holds} LED nhưng nay 0đ"
                    verdict_text = f"⚪ Bị bỏ đói 0đ trong nhóm nhiều bài"
                    starved_ads.append(short_ad_label(aname))
                else:
                    status_tag = "🟡 Chưa đủ mẫu"
                    note = f"Chạy thêm ~{fmt_k(extra_vnd)}, vẫn 0 thêm khách thì đề nghị tắt"
                    verdict_text = f"🟡 Chưa đủ mẫu: chạy thêm ~{fmt_k(extra_vnd)}, vẫn không thêm khách thì đề nghị tắt"
            else:
                status_tag = "🟡 Chưa đủ mẫu"
                note = f"Chạy thêm ~{fmt_k(extra_vnd)}, vẫn không thêm khách thì đề nghị tắt"
                verdict_text = f"🟡 Chưa đủ mẫu: chạy thêm ~{fmt_k(extra_vnd)}, vẫn không thêm khách thì đề nghị tắt"

        eval_ads.append({
            "ad_id": aid, "ad_name": aname, "label": short_ad_label(aname), "kind": "Ảnh tĩnh" if img else "Video",
            "active": True, "adset_id": as_id, "daily_budget_vnd": adset_budget_map.get(as_id, 0),
            "spend_today": sp_td, "spend_lt": sp_lt, "spend_share_td_pct": spend_share_td,
            "impressions_lt": impr_lt, "lpv_lt": lpv_lt, "link_ctr_lt": ctr_lt, "link_ctr_td": ctr_td,
            "hook_pct_lt": hook_lt, "frequency_7d": freq_7d, "led_holds_td": led_holds_td,
            "led_holds_lt": led_holds, "pixel_forms_lt": px_lt, "forms_best": forms_truth, "forms_truth": forms_truth,
            "led_paid": led_paid, "led_negotiating": led_neg, "cpl": ad_cpl,
            "p_good": prob_val, "extra_spend_to_decide_vnd": extra_vnd,
            "diag_4box": diag_4box, "qual_after_call": qual_after_call,
            "status_tag": status_tag, "cut_tier": cut_tier, "note": note,
            "verdict_text": verdict_text,
        })

    eval_ads.sort(
        key=lambda x: (1 if x["cut_tier"] else 0, x["forms_truth"], x["daily_budget_vnd"], x["spend_lt"]),
        reverse=True,
    )
    history_ads.sort(key=lambda x: (x["forms_truth"], x["spend_lt"]), reverse=True)

    hist_spend = sum(x["spend_lt"] for x in history_ads)
    hist_holds = sum(x["led_holds_lt"] for x in history_ads)
    history_summary = {
        "ads_count": len(history_ads),
        "spend_lt": hist_spend,
        "led_holds_lt": hist_holds,
        "led_paid": sum(x["led_paid"] for x in history_ads),
        "cpl": round(hist_spend / hist_holds) if hist_holds > 0 else 0,
    }

    act_spend_lt = sum(x["spend_lt"] for x in eval_ads)
    act_spend_td = sum(x["spend_today"] for x in eval_ads)
    act_holds_lt = sum(x["led_holds_lt"] for x in eval_ads)
    act_holds_td = sum(x["led_holds_td"] for x in eval_ads)
    active_cohort = {
        "ads_count": len(eval_ads),
        "spend_today": act_spend_td,
        "spend_lt": act_spend_lt,
        "led_holds_today": act_holds_td,
        "led_holds_lt": act_holds_lt,
        "cpl_lt": round(act_spend_lt / act_holds_lt) if act_holds_lt > 0 else 0,
    }

    rev_date = dt.date.fromisoformat(str(cfg.get("campaign_review_date", "2026-12-12")))
    neg_close_th = int(cfg.get("review_neg_close_problem", 6))
    neg_wrong_th = int(cfg.get("review_neg_wrong_people", 2))
    total_ads_paid = s_ads["paid_count"] + s_no_utm["paid_count"]
    total_ads_neg = s_ads["negotiating_count"] + s_no_utm["negotiating_count"]
    rev_lbl = rev_date.strftime("%d/%m")
    if today < rev_date:
        gate_verdict = "COUNTDOWN"
        gate_line = f"Mốc xét {rev_lbl}: hiện {total_ads_neg} khá chốt · {total_ads_paid} đóng tiền"
    elif total_ads_paid >= 1:
        gate_verdict = "CONTINUE_PAID"
        gate_line = f"Mốc xét {rev_lbl} ({total_ads_neg} khá chốt · {total_ads_paid} đóng tiền): Quảng cáo đã ra tiền → chạy tiếp tới 18/12"
    elif total_ads_neg >= neg_close_th:
        gate_verdict = "FOCUS_CLOSING"
        gate_line = f"Mốc xét {rev_lbl} ({total_ads_neg} khá chốt · 0 đóng tiền): Khách đúng nhưng chưa chốt → dồn sức gọi chốt, giữ quảng cáo"
    elif total_ads_neg <= neg_wrong_th:
        gate_verdict = "CONSIDER_STOP"
        gate_line = f"Mốc xét {rev_lbl} ({total_ads_neg} khá chốt · 0 đóng tiền): Quảng cáo đang kéo nhầm người → đề nghị anh cân nhắc dừng, giữ lại {fmt_tr(budget_remaining)}"
    else:
        gate_verdict = "REVIEW_1512"
        gate_line = f"Mốc xét {rev_lbl} ({total_ads_neg} khá chốt · 0 đóng tiền): Chạy tiếp, xét lại 15/12"

    campaign_gate = {
        "review_date": rev_date.isoformat(),
        "is_due": today >= rev_date,
        "ads_negotiating": total_ads_neg,
        "ads_paid": total_ads_paid,
        "verdict": gate_verdict,
        "line": gate_line,
    }

    raw_bal = acc.get("balance")
    bal_vnd = round(float(raw_bal)) if (raw_bal is not None and str(raw_bal).strip() != "") else None
    return {
        "evaluated_at": now_vn.isoformat(timespec="seconds"),
        "account_balance_vnd": bal_vnd,
        "payment_card": ((acc.get("funding_source_details") or {}).get("display_string") or cfg.get("payment_card", "VISA *9431")),
        "campaign_status": camp_eff,
        "days_running": days_running, "days_to_class": days_to_class, "ads_days_left": ads_days_left,
        "spend_cap_vnd": spend_cap, "budget_remaining_vnd": budget_remaining,
        "daily_budget_vnd": daily_budget, "pacing_needed_daily_vnd": pacing_needed_daily,
        "planned_spend_to_date_vnd": planned_spend_to_date, "pacing_overrun": pacing_overrun,
        "today": {**c_td, "led_leads_strict": leads_td_strict, "led_leads_incl": leads_td_incl, "cpl": cpl_td, "cpl_badge": eval_cpl_badge(cpl_td, leads_td_incl, c_td["spend"], cfg)},
        "lifetime": {**c_lt, "led_leads_strict": leads_lt_strict, "led_leads_incl": leads_lt_incl, "cpl_strict": cpl_lt_strict, "cpl_incl": cpl_lt_incl, "cac_ads_strict": cac_ads_strict},
        "last_7d": c_7d,
        "active_cohort": active_cohort,
        "ads": eval_ads,
        "history": history_summary,
        "history_ads": history_ads,
        "campaign_gate": campaign_gate,
        "urgent_issues": urgent_issues, "cut_candidates": cut_candidates,
        "cut_records": cut_records, "pixel_led_mismatch": pixel_led_mismatch,
        "starved_ads": starved_ads, "stalled_ads": stalled_ads,
        "fatigued_ads": fatigued_ads, "winners": winners,
    }
