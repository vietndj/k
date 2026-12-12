#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tạo sẵn quảng cáo K5 Video Google Flow ở chế độ PAUSED (11/12/2026 · Chốt cùng Quân 2):
- Video chốt: 0512_kb_qc_k5_flow_ban8_flow_cu.mp4 (43.46 MB, 60fps, ArcFace TB 0.8019, cong_giao 99.6).
- Đặt vào nhóm N2 (120253020272860283) ở trạng thái status="PAUSED" (0 tiêu tiền, 0 đụng các bài đang chạy).
- Hỗ trợ:
  + dry: kiểm tra file, đếm ký tự dòng 1 NFC <= 112.
  + tao-paused: upload poster + video, tạo Creative + Ad ở chế độ PAUSED, in preview_shareable_link & link Ads Manager.
  + bat-chay: khi anh Việt đồng ý -> bật ACTIVE bài mới và PAUSED bài cũ K5_05_vid05_bat_may_do_solo (giữ nguyên trần 390k/ngày).
  + hoan-tac: PAUSED bài mới (và khôi phục bài cũ nếu đã gọi bat-chay).
"""
from __future__ import annotations

import argparse
import asyncio
import base64
import json
import sys
import unicodedata
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402

STATE_FILE = HERE / "state_flow_paused_1112.json"
ACC = "act_1165709932387415"
ACC_NUM = "1165709932387415"
CAMPAIGN_ID = "120252834436340283"
ADSET_N2 = "120253020272860283"
OLD_AD_VID05 = "120253020273970283"
PAGE_ID = "839755019212216"
LANDING_URL = "https://offline.fedu.vn/"

PROJ_VID = Path("/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow")
VIDEO_PATH = PROJ_VID / "0512_kb_qc_k5_flow_ban8_flow_cu.mp4"
POSTER_PATH = PROJ_VID / "ban8_cu_work" / "poster.jpg"

AD_NAME = "k5_n2_vid08_flow_cu_1112"
TITLE = unicodedata.normalize("NFC", "Cuối ngày có bài đầu tiên mang về")
LINK_DESC = unicodedata.normalize("NFC", "Trực tiếp · Long Biên, HN · CN 20/12 · 5 triệu")
URL_TAGS = f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={AD_NAME}&utm_id={{{{ad.id}}}}"

MESSAGE = unicodedata.normalize(
    "NFC",
    "Câu khách hỏi mỗi ngày đủ làm video bán hàng. Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, 5 triệu.\n\n"
    "Người sắp chuyển cho anh chị vài triệu không quyết vì cảnh quay đẹp. Họ quyết khi nghe chính anh chị trả lời đúng chỗ họ đang lăn tăn: giá thế nào, khác chỗ khác ở đâu, mình dùng có hợp không. Cảnh đẹp thì máy làm được, như mười bốn giây đầu video này. Cách anh chị trả lời thì không ai nói hộ được.\n\n"
    "Ở lớp, phần cắt chỗ vấp, ghép cảnh làm nghề và lên chữ không bắt anh chị ngồi ba bốn tiếng nữa. Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n\n"
    "Chủ nhật 20/12, anh chị nói trước điện thoại đúng những câu khách hay hỏi mình. Cuối ngày có bài đầu tiên mang về. Một tuần sau đó anh chị tự quay ở nhà. Chiều Chủ nhật 27/12 từ 14h gặp lại tại lớp để sửa các bài làm trong tuần, không đặt giờ về.\n\n"
    "Học phí 5 triệu, đi nhóm 2 người 4,5 triệu/người. Lớp tối đa 35 người.\n"
    "Đăng ký tại https://offline.fedu.vn/ để bên mình gọi lại xác nhận lịch và gửi thông tin đóng học phí.",
)


def save_state(st: dict) -> None:
    STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")


async def run_meta(mode: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}
    cookies, _ = MK.load_fb_cookies(force_refresh=False)
    if not cookies:
        raise SystemExit("Không tìm thấy cookie Facebook.")

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await MK._open_session_and_auth(br, cookies)
        if not auth or not auth.get("tok") or page is None or ctx is None:
            await br.close()
            raise SystemExit(f"Lỗi xác thực Meta: {auth}")

        async def api(method: str, ep: str, body: dict | None = None) -> dict:
            res = await page.evaluate(
                """async ({ep, method, body, tok, dtsg}) => {
                    const url = "https://adsmanager-graph.facebook.com/v21.0/" + ep.replace(/^\\//, "");
                    if (method === "GET") {
                        const s = url.includes("?") ? "&" : "?";
                        return await (await fetch(url + s + "access_token=" + encodeURIComponent(tok), {credentials: "include"})).json();
                    }
                    const fd = new URLSearchParams();
                    fd.set("access_token", tok);
                    if (dtsg) fd.set("fb_dtsg", dtsg);
                    for (const [k, v] of Object.entries(body || {})) fd.set(k, typeof v === "string" ? v : JSON.stringify(v));
                    return await (await fetch(url, {method: "POST", credentials: "include", body: fd})).json();
                }""",
                {"ep": ep, "method": method, "body": body, "tok": auth["tok"], "dtsg": auth["dtsg"]},
            )
            if "error" in res:
                raise RuntimeError(f"Graph API error [{method} {ep}]: {json.dumps(res['error'], ensure_ascii=False)}")
            return res

        if mode == "hoan-tac":
            if st.get("ad_id"):
                print("PAUSED bài mới:", st["ad_id"], await api("POST", st["ad_id"], {"status": "PAUSED"}))
            if st.get("switched_live") and st.get("old_vid05_prev_status") == "ACTIVE":
                print("Khôi phục ACTIVE bài cũ:", OLD_AD_VID05, await api("POST", OLD_AD_VID05, {"status": "ACTIVE"}))
                st["switched_live"] = False
                save_state(st)
            await br.close()
            return

        if mode == "bat-chay":
            if not st.get("ad_id"):
                await br.close()
                raise SystemExit("Chưa có ad_id. Hãy chạy tao-paused trước.")
            old_inf = await api("GET", f"{OLD_AD_VID05}?fields=status")
            st["old_vid05_prev_status"] = old_inf.get("status", "ACTIVE")
            await api("POST", st["ad_id"], {"status": "ACTIVE"})
            await api("POST", OLD_AD_VID05, {"status": "PAUSED"})
            st["switched_live"] = True
            inf = await api("GET", f"{st['ad_id']}?fields=id,name,status,effective_status,preview_shareable_link")
            st["status"] = inf.get("status")
            st["effective_status"] = inf.get("effective_status")
            save_state(st)
            await br.close()
            print(json.dumps(st, ensure_ascii=False, indent=2))
            return

        # mode == "tao-paused": Upload Poster + Video + Tạo Creative + Tạo Ad ở chế độ PAUSED (0 đụng bài cũ!)
        if not st.get("poster_hash"):
            b64 = base64.b64encode(POSTER_PATH.read_bytes()).decode()
            img_res = await api("POST", f"{ACC}/adimages", {"bytes": b64, "name": "poster_ban8_flow_cu_1112.jpg"})
            st["poster_hash"] = next(iter(img_res["images"].values()))["hash"]
            save_state(st)
            print(f"[+] Uploaded poster -> hash={st['poster_hash']}", flush=True)

        if not st.get("video_id"):
            mb = round(VIDEO_PATH.stat().st_size / 1048576, 2)
            print(f"[*] Uploading {VIDEO_PATH.name} ({mb} MiB)...", flush=True)
            r = await ctx.request.post(
                f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                timeout=600000,
                multipart={
                    "access_token": auth["tok"],
                    "title": "K5_Flow_Ban8_Cu_60fps_1112",
                    "source": {"name": VIDEO_PATH.name, "mimeType": "video/mp4", "buffer": VIDEO_PATH.read_bytes()},
                },
            )
            rj = await r.json()
            if "id" not in rj:
                await br.close()
                raise RuntimeError(f"Upload video lỗi: {rj}")
            st["video_id"] = rj["id"]
            save_state(st)
            print(f"[+] Uploaded video -> video_id={st['video_id']}", flush=True)

        # Chờ Meta xử lý video_status == ready trước khi tạo Creative & lấy preview
        for i in range(25):
            v_inf = await api("GET", f"{st['video_id']}?fields=status")
            v_st = ((v_inf.get("status") or {}).get("video_status") or "").lower()
            print(f"  [wait video {i+1}/25] status={v_st}", flush=True)
            if v_st == "ready":
                break
            await page.wait_for_timeout(4000)

        if not st.get("creative_id"):
            cr = await api("POST", f"{ACC}/adcreatives", {
                "name": f"Cr_{AD_NAME}",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": st["video_id"],
                        "image_hash": st["poster_hash"],
                        "title": TITLE,
                        "link_description": LINK_DESC,
                        "message": MESSAGE,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": URL_TAGS,
            })
            st["creative_id"] = cr["id"]
            save_state(st)
            print(f"[+] Created creative -> {st['creative_id']}", flush=True)

        if not st.get("ad_id"):
            ad = await api("POST", f"{ACC}/ads", {
                "name": AD_NAME,
                "adset_id": ADSET_N2,
                "creative": {"creative_id": st["creative_id"]},
                "status": "PAUSED",
            })
            st["ad_id"] = ad["id"]
            save_state(st)
            print(f"[+] Created PAUSED ad -> {st['ad_id']}", flush=True)
        else:
            # Đảm bảo chắc chắn 100% đang PAUSED
            await api("POST", st["ad_id"], {"status": "PAUSED"})

        await page.wait_for_timeout(3000)
        inf = await api("GET", f"{st['ad_id']}?fields=id,name,status,effective_status,preview_shareable_link,adset_id")
        old_check = await api("GET", f"{OLD_AD_VID05}?fields=id,name,status,effective_status")
        st["ad_name"] = inf.get("name", AD_NAME)
        st["adset_id"] = inf.get("adset_id", ADSET_N2)
        st["status"] = inf.get("status")
        st["effective_status"] = inf.get("effective_status")
        st["preview_url"] = inf.get("preview_shareable_link")
        st["ads_manager_url"] = (
            f"https://adsmanager.facebook.com/adsmanager/manage/ads"
            f"?act={ACC_NUM}&selected_campaign_ids={CAMPAIGN_ID}"
            f"&selected_adset_ids={ADSET_N2}&selected_ad_ids={st['ad_id']}"
        )
        st["existing_vid05_untouched"] = old_check
        save_state(st)
        await br.close()
        print("=== KẾT QUẢ TẠO QUẢNG CÁO PAUSED (11/12) ===")
        print(json.dumps(st, ensure_ascii=False, indent=2))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", nargs="?", default="dry", choices=["dry", "tao-paused", "bat-chay", "hoan-tac"])
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()
    line1 = MESSAGE.splitlines()[0]
    if args.dry or args.mode == "dry":
        print(json.dumps({
            "dry_run": True,
            "video_exists": VIDEO_PATH.exists(),
            "video_mb": round(VIDEO_PATH.stat().st_size / 1e6, 2) if VIDEO_PATH.exists() else 0,
            "poster_exists": POSTER_PATH.exists(),
            "line1": line1,
            "line1_len_nfc": len(line1),
            "adset_id": ADSET_N2,
            "ad_name": AD_NAME,
            "status_to_create": "PAUSED",
        }, ensure_ascii=False, indent=2))
        return
    asyncio.run(run_meta(args.mode))


if __name__ == "__main__":
    main()
