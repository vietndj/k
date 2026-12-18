#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Xuất trang chủ https://ads.fedu.vn/ (K5 thực chiến) + nhật ký /radar/ và deploy Cloudflare Pages."""
from __future__ import annotations

import datetime as dt
import html
import json
import os
import shutil
import subprocess
from pathlib import Path

from k5_guardrail import fmt_k, fmt_tr

ADS_REPO = Path("/Users/vietmac/Documents/CODE/meta-ads-manager")
DIST_DIR = ADS_REPO / "dist"


def _esc(s: object) -> str:
    return html.escape(str(s or ""))


def _fmt_vnd_full(v: int | float) -> str:
    return f"{int(round(v or 0)):,}đ".replace(",", ".")


def _render_uncalled_cards(uncalled: list[dict]) -> str:
    if not uncalled:
        return '<div class="ok-banner">Tất cả khách đăng ký từ quảng cáo K5 đều đã được gọi chăm sóc đúng hạn.</div>'
    cards = []
    for x in uncalled:
        ph = _esc(x.get("phone") or "")
        zalo_ph = ph if ph.startswith("0") else ""
        cls_urg = "card-red" if x.get("wait_hours", 0) >= 2 else "card-amber"
        badge = f"Chờ {x['wait_hours']} giờ (quá hạn 60p)" if x.get("sla_breached") else f"Mới đăng ký {int(x.get('wait_minutes', 0))} phút"
        btns = f'<a class="btn-call" href="tel:{ph}">Gọi {ph}</a>' if zalo_ph else ""
        if zalo_ph:
            btns += f' <a class="btn-zalo" href="https://zalo.me/{zalo_ph}" target="_blank" rel="noopener">Nhắn Zalo</a>'
        cards.append(
            f'<div class="lead-card {cls_urg}">'
            f'<div class="lc-top"><div><span class="badge-urg">{_esc(badge)}</span>'
            f'<strong>{_esc(x["name"])}</strong> <span class="muted">· {_esc(x["industry"])}</span></div>'
            f'<div class="lc-btns">{btns}</div></div>'
            f'<div class="lc-meta">Đăng ký lúc: <b>{_esc(x["created_hm"])}</b> · Bài mang về: <b>{_esc(x["ad_label"])}</b></div>'
            f'</div>'
        )
    return "\n".join(cards)


def _render_source_table(crm: dict, ev: dict, cfg: dict) -> str:
    s = crm["summary"]
    a, f, p, o = s["ads_utm"], s["form_no_utm"], s["page_after_camp"], s["organic_carryover"]
    lt_sp = ev["lifetime"]["spend"]
    cpl_a = _fmt_vnd_full(round(lt_sp / a["total"])) if a["total"] > 0 else "Chưa có"
    cpl_af = _fmt_vnd_full(round(lt_sp / (a["total"] + f["total"]))) if (a["total"] + f["total"]) > 0 else "Chưa có"
    cac_a = _fmt_vnd_full(round(lt_sp / a["paid_count"])) if a["paid_count"] > 0 else "0 đơn đã thu cọc"
    return f"""
    <div class="table-wrap"><table>
      <thead><tr>
        <th>Nguồn khách K5</th><th>Hôm nay</th><th>Lũy kế</th><th>Đã gọi</th><th>Đang chăm (Khá chốt)</th>
        <th>Đã thu cọc / đủ</th><th>Thực thu (đã chuyển)</th><th>Sau hoàn trưa</th><th>Giá / khách (CPL)</th>
      </tr></thead>
      <tbody>
        <tr>
          <td><b>1. Quảng cáo K5 (có UTM)</b></td><td>{a['today']}</td><td><b>{a['total']}</b></td>
          <td>{a['called']}</td><td><b>{a['negotiating_count']}</b></td>
          <td>{a['paid_count']}</td><td>{_fmt_vnd_full(a['net_after_refund_vnd'])}</td><td>Điền sau 20/12</td><td><b>{cpl_a}</b></td>
        </tr>
        <tr>
          <td><b>2. Form offline thiếu UTM</b> <span class="muted">(nghi Ads)</span></td><td>{f['today']}</td><td><b>{f['total']}</b></td>
          <td>{f['called']}</td><td>{f['negotiating_count']}</td>
          <td>{f['paid_count']}</td><td>{_fmt_vnd_full(f['net_after_refund_vnd'])}</td><td>Điền sau 20/12</td><td>Gộp 1+2: {cpl_af}</td>
        </tr>
        <tr>
          <td><b>3. Inbox Page sau camp</b> <span class="muted">(nghi Ads)</span></td><td>{p['today']}</td><td><b>{p['total']}</b></td>
          <td>{p['called']}</td><td><b>{p['negotiating_count']}</b></td>
          <td>{p['paid_count']}</td><td>{_fmt_vnd_full(p['net_after_refund_vnd'])}</td><td>Điền sau 20/12</td><td>Cấp chiến dịch</td>
        </tr>
        <tr>
          <td><b>4. Kênh riêng anh Việt &amp; Bảo lưu K4</b></td><td>{o['today']}</td><td><b>{o['total']}</b></td>
          <td>{o['called']}</td><td><b>{o['negotiating_count']}</b></td>
          <td><b>{o['paid_count']}</b></td><td><b>{_fmt_vnd_full(o['net_after_refund_vnd'])}</b></td><td>Điền sau 20/12</td><td>0đ quảng cáo</td>
        </tr>
        <tr class="row-total">
          <td><b>Tổng toàn khóa K5</b></td><td>{a['today'] + f['today'] + p['today'] + o['today']}</td>
          <td><b>{a['total'] + f['total'] + p['total'] + o['total']}</b></td><td>{a['called'] + f['called'] + p['called'] + o['called']}</td>
          <td><b>{s['total_negotiating_k5']} chờ cọc</b></td>
          <td><b>{s['total_enrolled_k5']} / {cfg.get('target_seats', 35)} chỗ</b></td>
          <td><b>{_fmt_vnd_full(s['total_net_after_refund_vnd'])}</b></td><td>Chờ chốt ngày học</td>
          <td>CAC Ads: {cac_a} (Trần tạm: {fmt_tr(cfg.get('max_cac_paid_vnd', 1200000))})</td>
        </tr>
      </tbody>
    </table></div>
    """


def _render_v4_quick_box(ev: dict, crm: dict) -> str:
    s = crm["summary"]
    ac = ev.get("active_cohort") or {"spend_lt": 0, "led_holds_lt": 0}
    gate_line = (ev.get("campaign_gate") or {}).get("line") or ""
    med3 = s.get("recent_3d_median_call_delay_minutes")
    call_str = f"trung vị {med3:g} phút (3 ngày gần nhất)" if med3 is not None else "chưa có mẫu 3 ngày"
    items = []
    for a in (ev.get("ads") or []):
        metrics_s = ""
        if int(a.get("impressions_lt") or 0) > 0:
            hk = f" · Hook {a['hook_pct_lt']:.0f}%" if a.get("hook_pct_lt") is not None else ""
            metrics_s = f"{hk} · CTR {a['link_ctr_lt']:.2f}%"
        v_txt = str(a.get("verdict_text") or a.get("status_tag") or "")
        items.append(
            f"<li><b>{_esc(a['label'])}</b> ({fmt_k(a.get('daily_budget_vnd', 0))}/ngày): "
            f"tiêu <b>{_fmt_vnd_full(a['spend_lt'])}</b> → <b>{a['led_holds_lt']} khách LED</b>{metrics_s} → <b>{_esc(v_txt)}</b></li>"
        )
    if not items:
        items.append("<li>Hiện không có nhóm quảng cáo nào đang bật.</li>")
    items.append(
        f"<li><b>Tổng V4 đang chạy:</b> tiêu <b>{_fmt_vnd_full(ac.get('spend_lt', 0))}</b> → <b>{ac.get('led_holds_lt', 0)} khách LED</b> · Tốc độ gọi: <b>{_esc(call_str)}</b></li>"
    )
    if gate_line:
        items.append(f"<li><b>{_esc(gate_line)}</b></li>")
    return (
        '<div class="box" style="border-left:4px solid #047857;background:#f0fdf4">'
        '<b>Đánh giá nhanh Đợt V4 (Pixel riêng 1308452894697686 · từ tối 07/12):</b>'
        '<ul class="paid-list">' + "".join(items) + '</ul></div>'
    )


def _render_ads_table(ads: list[dict]) -> str:
    if not ads:
        return "<div class='box muted'>Chưa có bài quảng cáo nào trong mục này.</div>"
    rows = []
    for a in ads:
        hook_str = (f"{a['hook_pct_lt']:.1f}%" if a["impressions_lt"] > 0 else "—") if a["hook_pct_lt"] is not None else "— (Ảnh)"
        cpl_str = _fmt_vnd_full(a["cpl"]) if a["forms_best"] > 0 else "—"
        verdict_txt = a.get("verdict_text") or a["status_tag"]
        note_html = f'<div class="sub-note">{_esc(a["note"])}</div>' if a.get("note") and a.get("note") != verdict_txt else ""
        rows.append(
            f"<tr>"
            f"<td><b>{_esc(a['label'])}</b><div class='muted'>{_esc(a['kind'])} · {_esc(a['ad_name'])}</div></td>"
            f"<td>{_fmt_vnd_full(a['spend_today'])} <span class='muted'>({a['spend_share_td_pct']:.0f}%)</span></td>"
            f"<td>{_fmt_vnd_full(a['spend_lt'])}</td>"
            f"<td><b>{a['led_holds_lt']}</b> <span class='muted'>(Pixel: {a['pixel_forms_lt']})</span></td>"
            f"<td><b>{cpl_str}</b></td>"
            f"<td>{hook_str}</td>"
            f"<td>{a['link_ctr_lt']:.2f}%</td>"
            f"<td>{a['lpv_lt']}</td>"
            f"<td>{a['frequency_7d']:.2f}</td>"
            f"<td><b>{_esc(verdict_txt)}</b>{note_html}</td>"
            f"</tr>"
        )
    return (
        "<div class='table-wrap'><table><thead><tr>"
        "<th>Bài quảng cáo</th><th>Tiêu hôm nay</th><th>Tiêu lũy kế</th><th>Khách LED (Pixel)</th>"
        "<th>Giá / khách</th><th>Hook 3s</th><th>Link CTR</th><th>Lượt mở trang</th><th>Tần suất 7d</th><th>Phán quyết</th>"
        "</tr></thead><tbody>" + "\n".join(rows) + "</tbody></table></div>"
    )


def _render_enrolled_list(crm: dict) -> str:
    all_paid = [
        x for g in ("ads_utm", "form_no_utm", "organic_carryover")
        for x in crm["groups"][g] if x["is_paid"]
    ]
    if not all_paid:
        return "<p class='muted'>Chưa có học viên đóng tiền/cọc.</p>"
    items = []
    for x in all_paid:
        src_lbl = "Quảng cáo K5" if x["bucket"] == "ads_utm" else ("Form thiếu UTM" if x["bucket"] == "form_no_utm" else ("Bảo lưu từ K4" if x["is_carryover_k4"] else "Kênh riêng anh Việt"))
        ref_s = f" (đã hoàn {_fmt_vnd_full(x['refunded_vnd'])})" if x.get("refunded_vnd", 0) > 0 else ""
        items.append(
            f"<li><b>{_esc(x['name'])}</b> ({_esc(x['phone'])}) · {_esc(x['industry'])} — "
            f"Đã chuyển: <b>{_fmt_vnd_full(x['net_after_refund_vnd'])}</b>{ref_s} <span class='muted'>({src_lbl})</span></li>"
        )
    return "<ul class='paid-list'>" + "\n".join(items) + "</ul>"


def write_k5_web(snapshot: dict) -> Path:
    cfg = snapshot["config"]
    ev = snapshot["evaluation"]
    crm = snapshot["crm"]
    rec_text = snapshot.get("recommendation", "")
    s = crm["summary"]
    td = ev["today"]
    lt = ev["lifetime"]

    k4_dir = DIST_DIR / "k4"
    k4_dir.mkdir(parents=True, exist_ok=True)
    if (DIST_DIR / "index.html").exists() and not (k4_dir / "index.html").exists():
        shutil.copy2(DIST_DIR / "index.html", k4_dir / "index.html")

    cpl_td_str = _fmt_vnd_full(td["cpl"]) if td["led_leads_incl"] > 0 else "Chưa ra khách"
    bench = cfg.get("k4_benchmark") or {}
    upd_str = dt.datetime.now().strftime("%H:%M %d/%m/%Y")
    today_iso = crm["today_iso"]

    page_html = f"""<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Bảng điều hành quảng cáo K5 — FEDU</title>
  <link id="dynamic-favicon" rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3E%3Crect%20width='64'%20height='64'%20rx='16'%20fill='%2307090E'/%3E%3Cpath%20d='M26.3%2052Q26.5%2053%2025.5%2053H19.4Q19%2053%2018.7%2052.8Q18.5%2052.6%2018.4%2052.2L18.1%2048.9H14.3L13.9%2052.2Q13.9%2052.6%2013.6%2052.8Q13.3%2053%2012.9%2053H6.8Q5.8%2053%206%2052L12.7%2020Q12.8%2019.2%2013.7%2019.2H18.6Q19.5%2019.2%2019.7%2020ZM14.9%2042.8H17.5L16.3%2031H16ZM29.2%2053Q28.3%2053%2028.3%2052.1V20.1Q28.3%2019.2%2029.2%2019.2H37.9Q40.8%2019.2%2042.5%2019.8Q44.2%2020.5%2045.1%2021.5Q46%2022.6%2046.2%2024Q46.5%2025.3%2046.5%2026.6V45.5Q46.5%2046.9%2046.2%2048.2Q46%2049.5%2045.1%2050.6Q44.2%2051.7%2042.5%2052.3Q40.8%2053%2037.9%2053ZM35.9%2046.7H37.6Q38.4%2046.7%2038.7%2046.2Q38.9%2045.7%2038.9%2045.2V26.9Q38.9%2026.4%2038.6%2026Q38.3%2025.5%2037.5%2025.5H35.9Z'%20fill='%23EF4444'/%3E%3Ccircle%20cx='52'%20cy='13'%20r='4.2'%20fill='%23EF4444'/%3E%3C/svg%3E">
<style>
:root{{--bg:#f8fafc;--card:#fff;--line:#e2e8f0;--tx:#0f172a;--mut:#64748b;--acc:#c2410c;--good:#047857;--bad:#b91c1c}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--tx);font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif}}
.nav{{display:flex;gap:16px;align-items:center;padding:12px 24px;background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10;flex-wrap:wrap}}
.nav b{{color:var(--acc);font-size:14px;letter-spacing:.03em}}.nav a{{color:var(--tx);text-decoration:none;font-size:14px;font-weight:500}}
.wrap{{max-width:1080px;margin:0 auto;padding:22px 18px 48px}}
.hero{{background:#0f172a;color:#fff;padding:22px 24px;border-radius:14px;margin-bottom:18px}}
.hero h1{{margin:0 0 6px;font-size:22px}}.hero p{{margin:0;color:#cbd5e1;font-size:14px}}
.kpi-grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px;margin:16px 0}}
.kpi{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px}}
.kpi .lbl{{font-size:12px;color:var(--mut);font-weight:600}}.kpi .val{{font-size:21px;font-weight:800;margin:4px 0 2px}}.kpi .sub{{font-size:12.5px;color:var(--mut)}}
h2{{font-size:17px;margin:26px 0 10px}}
.box{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:16px}}
.rec-box{{background:#fff7ed;border:1px solid #fed7aa;border-left:4px solid var(--acc);border-radius:10px;padding:14px 16px;margin:14px 0}}
.ok-banner{{background:#ecfdf5;border:1px solid #a7f3d0;color:var(--good);padding:12px 14px;border-radius:10px;font-weight:600}}
.lead-card{{background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:8px 0}}
.card-red{{border-left:4px solid var(--bad);background:#fffafa}}.card-amber{{border-left:4px solid #d97706;background:#fffdf5}}
.lc-top{{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}}
.lc-meta{{font-size:13px;color:#334155;margin-top:4px}}
.badge-urg{{display:inline-block;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:5px;background:#fee2e2;color:#991b1b;margin-right:8px}}
.btn-call{{display:inline-block;background:var(--good);color:#fff!important;padding:6px 12px;border-radius:7px;text-decoration:none;font-size:13px;font-weight:700}}
.btn-zalo{{display:inline-block;background:#0284c7;color:#fff!important;padding:6px 12px;border-radius:7px;text-decoration:none;font-size:13px;font-weight:600}}
.table-wrap{{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:12px}}
table{{border-collapse:collapse;width:100%;font-size:13.5px}}
th,td{{padding:10px 12px;border-bottom:1px solid var(--line);text-align:right;vertical-align:top}}
th{{background:#f1f5f9;font-weight:700;white-space:nowrap}}td:first-child,th:first-child{{text-align:left}}
.row-total td{{background:#f8fafc;border-bottom:none}}.muted{{color:var(--mut);font-size:12.5px}}.bad{{color:var(--bad);font-weight:700}}
.sub-note{{font-size:12px;color:#b45309;margin-top:2px}}.paid-list{{margin:8px 0 0;padding-left:18px;font-size:14px}}
</style></head><body>
<div class="nav">
  <b>FEDU ADS · KHÓA K5</b>
  <a href="/">Bảng điều hành K5</a>
  <a href="/qr/">Tạo QR thu cọc</a>
  <a href="/radar/">Nhật ký ngày</a>
  <a href="/k4/">Lưu trữ K4</a>
  <a href="https://led.fedu.vn" target="_blank" rel="noopener">Sổ khách LED</a>
  <a href="https://stu.fedu.vn" target="_blank" rel="noopener">Học viên STU</a>
</div>
<div class="wrap">
  <div class="hero">
    <h1>Bảng điều hành quảng cáo K5 — Lớp Chủ nhật 20/12/2026</h1>
    <p>Cập nhật lúc {upd_str} · Tài khoản {_esc(cfg.get('account_name'))} ({_esc(ev['payment_card'])}, dư nợ {_fmt_vnd_full(ev['account_balance_vnd']) if ev.get('account_balance_vnd') is not None else 'n/a (timeout)'}) · Ngày chạy thứ {ev['days_running']} · Còn {ev['days_to_class']} ngày tới khai giảng</p>
  </div>

  <div class="kpi-grid">
    <div class="kpi"><div class="lbl">Khách Ads chưa gọi</div><div class="val" style="color:{'#b91c1c' if s['uncalled_ads_count'] else '#047857'}">{s['uncalled_ads_count']} người</div><div class="sub">Lâu nhất: {s['max_wait_hours']} giờ (chuẩn ≤ 60p)</div></div>
    <div class="kpi"><div class="lbl">Chi tiêu hôm nay</div><div class="val">{_fmt_vnd_full(td['spend'])}</div><div class="sub">Ngân sách nhóm: {fmt_k(ev['daily_budget_vnd'])}/ngày</div></div>
    <div class="kpi"><div class="lbl">Khách mới hôm nay</div><div class="val">{td['led_leads_incl']} khách</div><div class="sub">CPL: {cpl_td_str} · {_esc(td['cpl_badge'])}</div></div>
    <div class="kpi"><div class="lbl">Lũy kế / Trần 7,5tr</div><div class="val">{fmt_tr(lt['spend'])} / {fmt_tr(ev['spend_cap_vnd'])}</div><div class="sub">Nhịp cần tới 18/12: ~{fmt_k(ev['pacing_needed_daily_vnd'])}/ngày</div></div>
    <div class="kpi"><div class="lbl">Sĩ số K5 hiện tại</div><div class="val">{s['total_enrolled_k5']} / {cfg.get('target_seats', 35)} chỗ</div><div class="sub">Ads: {s['ads_utm']['paid_count']} · Kênh riêng/K4: {s['organic_carryover']['paid_count']}</div></div>
    <div class="kpi"><div class="lbl">Thực thu đã chuyển</div><div class="val">{fmt_tr(s['total_net_after_refund_vnd'])}</div><div class="sub">Chính sách hoàn tiền trước 12h trưa 20/12</div></div>
  </div>

  {_render_v4_quick_box(ev, crm)}
  <div class="rec-box"><b>Khuyến nghị điều hành hôm nay:</b> {_esc(rec_text)}</div>

  <h2>1. Danh sách khách quảng cáo cần gọi nóng ngay ({s['uncalled_ads_count']} khách)</h2>
  {_render_uncalled_cards(crm['uncalled_ads_leads'])}

  <h2>2. Đối soát minh bạch 4 nguồn khách (Không gộp chung khách tự nhiên vào Ads)</h2>
  {_render_source_table(crm, ev, cfg)}
  <div class="box"><b>Danh sách học viên K5 đã chuyển khoản cọc / đủ ({s['total_enrolled_k5']} người = {_fmt_vnd_full(s['total_net_after_refund_vnd'])}):</b>{_render_enrolled_list(crm)}</div>

  <h2>3. Hiệu quả các bài đang chạy (Tách khách theo đúng thời điểm bật bài)</h2>
  {_render_ads_table(ev['ads'])}
  <details class="box" style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">Lịch sử đợt cũ đã dừng ({(ev.get('history') or {{}}).get('ads_count', 0)} bài _px479 · tổng {_fmt_vnd_full((ev.get('history') or {{}}).get('spend_lt', 0))} → {(ev.get('history') or {{}}).get('led_holds_lt', 0)} khách LED)</summary><div style="margin-top:10px">{_render_ads_table(ev.get('history_ads') or [])}</div></details>

  <h2>4. Quy tắc đánh giá V4 &amp; mốc phán xử 12/12</h2>
  <div class="box">
    • <b>Gán khách chuẩn theo thế hệ bài:</b> Khách LED được đối chiếu theo <code>created_time</code> của từng bài quảng cáo, không cộng nhầm khách đợt cũ vào bài V4 mới.<br>
    • <b>Sửa/tắt sớm lỗi kỹ thuật (≥ 200.000đ &amp; ≥ 1.000 hiển thị):</b> 0 khách LED kèm <b>Hook 3s &lt; 15%</b> hoặc <b>Link CTR &lt; 0,8%</b> → báo sửa/tắt sớm.<br>
    • <b>Đề nghị tắt khi đủ mẫu (≥ 550.000đ):</b> Khi số tiền đã tiêu vượt mốc kiểm chứng (với 0 khách là ~580.000đ, với 1 khách là ~930.000đ) mà khả năng đạt mức ≤ 250.000đ/khách xuống dưới 10% → báo tắt.<br>
    • <b>Mốc xét chiến dịch 12/12:</b> Đã có người đóng tiền → chạy tiếp tới 18/12; 0 đóng tiền nhưng ≥ 6 khá chốt → dồn sức gọi chốt; 0 đóng tiền và ≤ 2 khá chốt → đề nghị cân nhắc dừng giữ ngân sách.<br>
    • <b>Mốc K4 đối chiếu:</b> Anh Việt tự chạy K4 tiêu {_fmt_vnd_full(bench.get('viet_self_run_spend_vnd', 4788322))} → 9 HV (<b>{_fmt_vnd_full(bench.get('viet_self_run_cac_vnd', 532036))}/HV</b>); đợt Agency tiêu {_fmt_vnd_full(bench.get('agency_linh_spend_vnd', 15540820))} → 4 đơn (<b>{_fmt_vnd_full(bench.get('agency_linh_cac_vnd', 3885205))}/đơn</b>). Trần CAC đóng tiền K5: <b>{_fmt_vnd_full(cfg.get('max_cac_paid_vnd', 1200000))}/HV</b>.
  </div>
</div></body></html>"""

    (DIST_DIR / "index.html").write_text(page_html, encoding="utf-8")
    k5_dir = DIST_DIR / "k5"
    k5_dir.mkdir(parents=True, exist_ok=True)
    (k5_dir / "index.html").write_text(page_html, encoding="utf-8")
    (k5_dir / "data.json").write_text(json.dumps(snapshot, ensure_ascii=False, indent=2), encoding="utf-8")
    radar_dir = DIST_DIR / "radar"
    radar_dir.mkdir(parents=True, exist_ok=True)
    (radar_dir / f"{today_iso}.html").write_text(page_html, encoding="utf-8")

    # Đồng bộ trang tạo QR nhanh /qr/ kèm danh sách khách đang chăm mới nhất
    qr_tpl_path = Path(__file__).resolve().parent / "qr_tcb_4101986" / "index.html"
    if qr_tpl_path.exists():
        import re as _re
        qr_dir = DIST_DIR / "qr"
        qr_dir.mkdir(parents=True, exist_ok=True)
        qr_js_src = qr_tpl_path.parent / "qrcode.min.js"
        if qr_js_src.exists():
            shutil.copy2(qr_js_src, qr_dir / "qrcode.min.js")
        cand_leads = (crm.get("hot_closing_leads") or []) + (crm.get("uncalled_ads_leads") or [])
        presets = []
        seen_p = set()
        for c in cand_leads:
            ph = str(c.get("phone") or "").strip()
            if ph.startswith("0") and ph not in seen_p:
                seen_p.add(ph)
                presets.append({"name": c.get("name", ""), "phone": ph})
        if presets:
            tpl_txt = qr_tpl_path.read_text(encoding="utf-8")
            tpl_txt = _re.sub(
                r"/\*__PRESETS_JSON__\*/.*?/\*__END_PRESETS__\*/",
                f"/*__PRESETS_JSON__*/{json.dumps(presets[:8], ensure_ascii=False)}/*__END_PRESETS__*/",
                tpl_txt,
                flags=_re.DOTALL,
            )
            (qr_dir / "index.html").write_text(tpl_txt, encoding="utf-8")
        else:
            shutil.copy2(qr_tpl_path, qr_dir / "index.html")

    return DIST_DIR / "index.html"


def _build_deploy_env() -> dict[str, str]:
    env = os.environ.copy()
    extra_dirs = [
        "/opt/homebrew/bin",
        "/usr/local/bin",
        "/Library/Frameworks/Python.framework/Versions/3.14/bin",
    ]
    cur_parts = [p for p in env.get("PATH", "").split(":") if p]
    for d in reversed(extra_dirs):
        if d not in cur_parts:
            cur_parts.insert(0, d)
    env["PATH"] = ":".join(cur_parts) if cur_parts else ":".join(extra_dirs + ["/usr/bin", "/bin", "/usr/sbin", "/sbin"])
    env.setdefault("HOME", str(Path.home()))
    return env


def deploy_ads_fedu() -> tuple[bool, str]:
    env = _build_deploy_env()
    node_bin = "/opt/homebrew/bin/node" if Path("/opt/homebrew/bin/node").is_file() else (shutil.which("node", path=env["PATH"]) or "node")
    wrangler_bin = "/opt/homebrew/bin/wrangler" if Path("/opt/homebrew/bin/wrangler").is_file() else (shutil.which("wrangler", path=env["PATH"]) or "wrangler")
    cmd = [
        node_bin,
        wrangler_bin,
        "pages",
        "deploy",
        "dist/",
        "--project-name=ads-fedu-vn",
        "--branch=main",
        "--commit-dirty=true",
    ]
    proc = subprocess.run(cmd, cwd=str(ADS_REPO), env=env, capture_output=True, text=True, timeout=120, check=False)
    ok = (proc.returncode == 0)
    out = proc.stdout.strip() if ok else f"{proc.stdout}\n{proc.stderr}".strip()
    return ok, out[-300:]
