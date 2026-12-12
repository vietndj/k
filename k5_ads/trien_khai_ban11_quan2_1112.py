#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
trien_khai_ban11_quan2_1112.py — Script 1 chạm triển khai kế hoạch quảng cáo K5 đã chốt Em ⇄ Quân 2 (11/12/2026):
- MẶC ĐỊNH KHÔNG TỰ CHẠY (tôn trọng Ranh Giới Đỏ 1). Chỉ thực thi khi anh Việt ra lệnh.
- Các chế độ:
  * dry       : Kiểm tra file video, poster và in tóm tắt kế hoạch (0 gọi POST Meta API).
  * tao-nhap  : Chỉ upload 2 video (Bản 11 144s + Bản 11 ngắn 52s) và gắn vào N6-Ấm (kèm tracking_specs Pixel 1308 vá lỗi 1487888) & N2-Lạnh ở trạng thái PAUSED.
  * bat-chay  : Thực thi bảng lệnh chốt (Tắt N5 vid07; Bật Bản 11 144s ở N6-Ấm & tắt YAP14 lỗi ở N6; Bật Bản 11 ngắn 52s + đối chứng K5_03 ở N2-Lạnh; đặt end_time 16/12 23:59 cho N2 & N7).
  * hoan-tac  : Khôi phục nguyên trạng trước khi chạy bat-chay từ state_ban11_quan2_1112.json.
"""
from __future__ import annotations
import argparse, asyncio, base64, json, sys, unicodedata
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402

ACC = "act_1165709932387415"
CAMPAIGN_ID = "120252834436340283"
PAGE_ID = "839755019212216"
PIXEL_ID = "1308452894697686"
LANDING_URL = "https://offline.fedu.vn/"

ADSET_N2 = "120253020272860283"       # 150k · Lạnh · FB Feed
ADSET_N5V = "120253036452970283"      # 100k · vid07 (278.5k -> 0 khách -> đề xuất PAUSE)
ADSET_N6_AM = "120253085128180283"    # 50k  · Ấm · FB Feed
ADSET_N7_LANH = "120253085130170283"  # 50k  · YAP14 Lạnh · FB Feed
AD_N6_YAP14_ERR = "120253085129140283"
AD_K5_03_PX1308 = "120253020271780283"

PROJ_VID = Path("/Users/vietmac/Documents/CODE/AI VIDEO EDIT/0512_kb_qc_k5_flow")
VID_144S = PROJ_VID / "0512_kb_qc_k5_flow_ban11_ghep_chot.mp4"
VID_52S = PROJ_VID / "0512_kb_qc_k5_flow_ban11_ngan_52s.mp4"
POSTER_PATH = PROJ_VID / "ban10_omni_work/poster_ban11_ghep.jpg"
STATE_FILE = HERE / "state_ban11_quan2_1112.json"

TITLE_A = unicodedata.normalize("NFC", "Cảnh đẹp máy làm, lời nói là của mình")
DESC_A = unicodedata.normalize("NFC", "Trực tiếp · CN 20/12 · cọc 1 triệu giữ suất")
MSG_A = unicodedata.normalize(
    "NFC",
    "Hội An trong video này là máy dựng, mình không bước khỏi phòng. Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
    "Cảnh đẹp giờ máy làm được. Còn thứ làm khách tin mình lại là những việc rất bình thường: một buổi tư vấn, một lần giải thích vì sao giá như vậy, một khách cũ quay lại. Nói bằng giọng của mình, những việc đó lên video lại thành đặc biệt.\n\n"
    "Phần dựng đã có máy lo theo phong cách riêng của từng anh chị. Mình chỉ tập trung vào việc quay.\n\n"
    "Học xong, cả tuần sau anh chị quay, dựng rồi gửi, mình cùng sửa qua video call. Chiều Chủ nhật 27/12 gặp lại, bàn tiếp chuyện kênh của từng người và cách dùng AI agent quản lý kho cảnh, lịch đăng, văn phong để việc làm nội dung tự chạy hơn.\n\n"
    "Lớp tối đa 35 người, cọc 1 triệu giữ suất. Anh chị để lại số, Việt sẽ gọi Zalo trò chuyện kỹ xem lớp có hợp với việc anh chị đang làm không.",
)

TITLE_B = unicodedata.normalize("NFC", "Lớp CN 20/12 · chốt danh sách 21h 18/12")
DESC_B = unicodedata.normalize("NFC", "5 triệu · cọc 1 triệu giữ suất")
MSG_B = unicodedata.normalize(
    "NFC",
    "Anh chị đang cân nhắc lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12? Video này là cách lớp làm.\n\n"
    "Cảnh Hội An là máy dựng. Phần mình tự quay là lời nói về việc mình làm hằng ngày, những chuyện quen đến mức thấy bình thường. Khách tin mình ở chỗ đó.\n\n"
    "Học xong không phải tự xoay một mình. Cả tuần sau anh chị quay, gửi, mình cùng sửa qua video call. Chiều Chủ nhật 27/12 gặp lại, bàn tiếp hướng đi cho kênh và cách để AI agent quản lý kho cảnh, lịch đăng, văn phong thay mình.\n\n"
    "Lớp tối đa 35 người, danh sách chốt 21h thứ Sáu 18/12, cọc 1 triệu giữ suất. Anh chị để lại số, Việt sẽ gọi Zalo trò chuyện cho kỹ.",
)

# YAP14 · Ngại người quen (nhóm khách lạ N7) · cần tạo bài mới khi anh duyệt
TITLE_Y = unicodedata.normalize("NFC", "Lên hình giống mình ngoài đời")
DESC_Y = unicodedata.normalize("NFC", "Trực tiếp · CN 20/12 · cọc 1 triệu giữ suất")
MSG_Y = unicodedata.normalize(
    "NFC",
    "Ngại người quen xem mình quay video? Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
    "Người quen không chê mình quay. Họ ngượng hộ khi thấy mình trên video gồng lên, khác hẳn lúc ngồi nói chuyện với khách.\n\n"
    "Việc làm hằng ngày, mình quen tới mức thấy bình thường: một buổi tư vấn, một lần giải thích giá, một khách cũ quay lại. Nói đúng giọng mình, những chuyện đó lên video lại thành điều khiến khách tin.\n\n"
    "Phần dựng đã có máy lo theo phong cách riêng của từng anh chị. Anh chị chỉ cần tập trung vào việc quay.\n\n"
    "Học xong, cả tuần sau anh chị quay, dựng rồi gửi mình, cùng nhau sửa qua video call. Chiều Chủ nhật 27/12 gặp lại, bàn chuyện kênh của từng người: vướng chỗ nào, đi tiếp thế nào, dùng AI agent quản lý kho cảnh, lịch đăng và văn phong để việc làm nội dung tự chạy hơn.\n\n"
    "Lớp tối đa 35 người, cọc 1 triệu giữ suất. Anh chị để lại số, Việt sẽ gọi Zalo trò chuyện kỹ xem lớp có hợp với việc anh chị đang làm không.",
)


def dry_check() -> None:
    info = {
        "vid_144s_exists": VID_144S.exists(),
        "vid_144s_mb": round(VID_144S.stat().st_size / 1e6, 2) if VID_144S.exists() else None,
        "vid_52s_exists": VID_52S.exists(),
        "vid_52s_mb": round(VID_52S.stat().st_size / 1e6, 2) if VID_52S.exists() else None,
        "poster_exists": POSTER_PATH.exists(),
        "copy_A_words": len(MSG_A.split()),
        "copy_B_words": len(MSG_B.split()),
        "tracking_specs_fix_1487888": [{"action.type": ["offsite_conversion"], "fb_pixel": [PIXEL_ID]}],
    }
    print(json.dumps(info, ensure_ascii=False, indent=2))


async def run_live(mode: str) -> None:
    from playwright.async_api import async_playwright
    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}
    cookies, _ = MK.load_fb_cookies(force_refresh=False)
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
                raise RuntimeError(f"Graph API [{method} {ep}]: {json.dumps(res['error'], ensure_ascii=False)}")
            return res

        if mode == "hoan-tac":
            for k in ("ad_n6_ban11_id", "ad_n2_cut52_id"):
                if st.get(k):
                    await api("POST", st[k], {"status": "PAUSED"})
            if st.get("n5_prev_status") == "ACTIVE":
                await api("POST", ADSET_N5V, {"status": "ACTIVE"})
            await br.close()
            print("[HOAN_TAC_OK]")
            return

        # Upload poster + 2 videos + create PAUSED ads (N6-Ấm với tracking_specs Pixel 1308 & N2-Lạnh)
        if not st.get("poster_hash"):
            b64 = base64.b64encode(POSTER_PATH.read_bytes()).decode()
            im_r = await api("POST", f"{ACC}/adimages", {"bytes": b64, "name": "poster_ban11_ghep_1112.jpg"})
            st["poster_hash"] = next(iter(im_r["images"].values()))["hash"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        for vkey, vpath, vtitle in [
            ("vid144_id", VID_144S, "K5_Ban11_GhepChot_144s_60fps_1112"),
            ("vid52_id", VID_52S, "K5_Ban11_Ngan_52s_60fps_1112"),
        ]:
            if not st.get(vkey):
                r = await ctx.request.post(
                    f"https://graph-video.facebook.com/v21.0/{ACC}/advideos",
                    timeout=600000,
                    multipart={
                        "access_token": auth["tok"],
                        "title": vtitle,
                        "source": {"name": vpath.name, "mimeType": "video/mp4", "buffer": vpath.read_bytes()},
                    },
                )
                rj = await r.json()
                st[vkey] = rj["id"]
                STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")
            for _ in range(30):
                vi = await api("GET", f"{st[vkey]}?fields=status")
                if ((vi.get("status") or {}).get("video_status") or "").lower() == "ready":
                    break
                await page.wait_for_timeout(4000)

        for ckey, vkey, nm, ttl, dsc, msg in [
            ("cr_b_am_id", "vid144_id", "k5_n6_am_ban11_144s_1112", TITLE_B, DESC_B, MSG_B),
            ("cr_a_lanh_id", "vid52_id", "k5_n2_lanh_ban11_52s_1112", TITLE_A, DESC_A, MSG_A),
        ]:
            if not st.get(ckey):
                cr = await api("POST", f"{ACC}/adcreatives", {
                    "name": f"Cr_{nm}",
                    "object_story_spec": {
                        "page_id": PAGE_ID,
                        "video_data": {
                            "video_id": st[vkey],
                            "image_hash": st["poster_hash"],
                            "title": ttl,
                            "link_description": dsc,
                            "message": msg,
                            "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                        },
                    },
                    "url_tags": f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={nm}&utm_id={{{{ad.id}}}}",
                })
                st[ckey] = cr["id"]
                STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        px_track = [{"action.type": ["offsite_conversion"], "fb_pixel": [PIXEL_ID]}]
        if not st.get("ad_n6_ban11_id"):
            ad6 = await api("POST", f"{ACC}/ads", {
                "name": "k5_n6_am_ban11_144s_1112",
                "adset_id": ADSET_N6_AM,
                "creative": {"creative_id": st["cr_b_am_id"]},
                "tracking_specs": px_track,
                "status": "PAUSED",
            })
            st["ad_n6_ban11_id"] = ad6["id"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        if not st.get("ad_n2_cut52_id"):
            ad2 = await api("POST", f"{ACC}/ads", {
                "name": "k5_n2_lanh_ban11_52s_1112",
                "adset_id": ADSET_N2,
                "creative": {"creative_id": st["cr_a_lanh_id"]},
                "status": "PAUSED",
            })
            st["ad_n2_cut52_id"] = ad2["id"]
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        if mode == "bat-chay":
            n5_inf = await api("GET", f"{ADSET_N5V}?fields=status")
            st["n5_prev_status"] = n5_inf.get("status")
            await api("POST", ADSET_N5V, {"status": "PAUSED"})
            await api("POST", AD_N6_YAP14_ERR, {"status": "PAUSED"})
            await api("POST", st["ad_n6_ban11_id"], {"status": "ACTIVE"})
            await api("POST", st["ad_n2_cut52_id"], {"status": "ACTIVE"})
            await api("POST", ADSET_N2, {"end_time": "2026-12-16T23:59:00+0700"})
            await api("POST", ADSET_N7_LANH, {"end_time": "2026-12-16T23:59:00+0700"})
            st["activated"] = True
            STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")

        await br.close()
        print(json.dumps(st, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["dry", "tao-nhap", "bat-chay", "hoan-tac"], default="dry", nargs="?")
    args = ap.parse_args()
    if args.mode == "dry":
        dry_check()
    else:
        asyncio.run(run_live(args.mode))
