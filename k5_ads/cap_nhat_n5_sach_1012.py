#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Triển khai bộ quảng cáo N5 sạch mùi AI & Banner mới (10/12/2026 · Chốt cùng Quân 1):
- Bảo vệ máy học 100%: KHÔNG ĐỤNG 1 BIT NÀO vào N2 (vid05 đang có đơn) và N3 (vid06), KHÔNG sửa cấu hình AdSet N5.
- Tạm dừng ngay bài kém & phản cảm k5_n5_img_kb24_10nam (chữ 'đàn em', CTR 0.66%).
- Bật 3 bài mới trong N5: k5_n5_vid07_clean_1012 (N5-Video) + k5_n5_img_kb12_clean_1012 & k5_n5_img_kb24_pa1_1012 (N5-Ảnh).
- Chống đứt phân phối: Nếu bài mới PENDING_REVIEW, giữ kb12 cũ & vid07 cũ chạy tạm tới khi bài mới ACTIVE thì tự động PAUSED bài cũ.
Hỗ trợ: --dry | ap-dung | check-handover | hoan-tac
"""
from __future__ import annotations

import argparse
import asyncio
import base64
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import meta_k5 as MK  # noqa: E402

STATE_FILE = HERE / "state_sua_n5_1012.json"
HANDOVER_FILE = HERE / "pending_handover_1012.json"
ACC = "act_1165709932387415"
PAGE_ID = "839755019212216"
LANDING_URL = "https://offline.fedu.vn/"

ADSET_N5_VID = "120253036452970283"
ADSET_N5_IMG = "120253036455130283"

OLD_AD_VID07 = "120253036454160283"
OLD_AD_KB12 = "120253036456720283"
OLD_AD_KB24_DANEM = "120253036458040283"

VID07_ID = "2261853881391666"
VID07_HASH = "5ced0103f43942095cc72f5e0722425c"

IMG_KB12_CLEAN = HERE / "banners" / "out_1012" / "kb12_clean_1012.jpg"
IMG_KB24_PA1 = HERE / "banners" / "out_1012" / "kb24_pa1_1012.jpg"


def full_utm_link(utm_content: str) -> str:
    return f"https://offline.fedu.vn/?utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={utm_content}"


def url_tags_for(utm_content: str) -> str:
    return f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={utm_content}&utm_id={{{{ad.id}}}}"


NAME_VID07 = "k5_n5_vid07_clean_1012"
NAME_KB12 = "k5_n5_img_kb12_clean_1012"
NAME_KB24 = "k5_n5_img_kb24_pa1_1012"

LINK_DESC = "CN 20/12 & chiều 27/12 · Long Biên, Hà Nội · 5 triệu"

MSG_VID07 = (
    "Mỗi tháng trả 15 đến 30 triệu thuê người quay dựng, video đẹp mà ít khách nhắn hỏi.\n"
    "Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
    "Người quay giỏi lấy hình. Còn khách hay hỏi gì, hay lăn tăn chỗ nào, chỉ người trực tiếp đứng bán và làm nghề mỗi ngày mới nói đúng.\n\n"
    "Ở lớp, anh chị tự nói những câu đó bằng điện thoại, ghép cùng cảnh làm việc thật. Phần AI dựng được tối ưu trước theo phong cách riêng của từng anh chị, nên video ra vẫn đúng là mình.\n"
    "Bài cần hình đẹp vẫn giao đội quay. Phần trả lời cho khách thì tuần nào anh chị cũng tự làm được.\n\n"
    "Chiều Chủ nhật 27/12 từ 14h gặp lại tại lớp, mình sửa cùng anh chị bài làm trong tuần.\n"
    f"Giữ chỗ trước, chưa cần chuyển khoản: {full_utm_link(NAME_VID07)}"
)

MSG_KB12 = (
    "Gửi báo giá xong, khách đã xem mà chưa trả lời. Lúc đó trong tay họ mới có con số, chưa thấy anh chị làm thế nào.\n"
    "Lớp trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
    "Ở lớp, anh chị làm video nói đúng những điều khách hay hỏi trước khi chốt: làm mất bao lâu, khác chỗ rẻ hơn ở đâu, làm xong cần giữ thế nào. Cảnh là việc thật ở cơ sở, giọng là giọng anh chị.\n"
    "Khách nhận báo giá kèm video đó thì thấy cả con số lẫn cách anh chị làm.\n\n"
    "Cuối ngày có bài đầu tiên mang về. Chiều Chủ nhật 27/12 từ 14h gặp lại tại lớp để sửa các bài làm trong tuần.\n"
    f"Giữ chỗ trước, chưa cần chuyển khoản: {full_utm_link(NAME_KB12)}"
)

MSG_KB24 = (
    "Khách quen biết tay nghề của anh chị qua từng lần làm. Khách mới thì chưa, họ chỉ có kênh để xem.\n"
    "Lớp trực tiếp 1 ngày ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
    "Trước buổi học, mình gọi riêng nghe anh chị kể nghề và xem các bài đã đăng. Ở lớp, anh chị nói lại những điều vẫn giải thích cho khách mỗi ngày, ghép với cảnh làm việc thật tại cơ sở.\n"
    "Chị Hiền làm bất động sản ở Hạ Long học khóa trước. Chị lo dẫn khách đi xem nhà, nói bằng giọng mình. Phần cắt, ghép, lên chữ để AI làm.\n\n"
    "Hết ngày anh chị có video đầu tiên để đăng. Chiều Chủ nhật 27/12 từ 14h gặp lại tại lớp, mình sửa tiếp bài anh chị tự làm trong tuần.\n"
    f"Giữ chỗ trước, chưa cần chuyển khoản: {full_utm_link(NAME_KB24)}"
)


def save_json(path: Path, data: dict) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


async def run_meta(mode: str) -> None:
    from playwright.async_api import async_playwright

    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {"old_status": {}, "new_ads": {}}
    cookies, _ = MK.load_fb_cookies(force_refresh=False)
    if not cookies:
        raise SystemExit("Không tìm thấy cookie Facebook.")

    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx, page, auth = await MK._open_session_and_auth(br, cookies)
        if not auth or not auth.get("tok") or page is None:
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
            for nm, rec in st.get("new_ads", {}).items():
                if rec.get("ad_id"):
                    print("PAUSED bài mới", nm, rec["ad_id"], await api("POST", rec["ad_id"], {"status": "PAUSED"}))
            for oid, prev_st in st.get("old_status", {}).items():
                if prev_st == "ACTIVE":
                    print("Khôi phục ACTIVE bài cũ", oid, await api("POST", oid, {"status": "ACTIVE"}))
            if HANDOVER_FILE.exists():
                HANDOVER_FILE.unlink()
            await br.close()
            return

        if mode == "check-handover":
            if not HANDOVER_FILE.exists():
                await br.close()
                print("Không có bài cũ nào đang chờ chuyển giao.")
                return
            ho = json.loads(HANDOVER_FILE.read_text(encoding="utf-8"))
            rem = {}
            for old_id, watch_new_ids in ho.get("pairs", {}).items():
                infos = [await api("GET", f"{nid}?fields=id,name,effective_status") for nid in watch_new_ids]
                if any(x.get("effective_status") == "ACTIVE" for x in infos):
                    await api("POST", old_id, {"status": "PAUSED"})
                    print(f"[HANDOVER DONE] Bài mới đã ACTIVE -> Đã PAUSED bài cũ {old_id}")
                else:
                    rem[old_id] = watch_new_ids
                    print(f"[HANDOVER WAIT] Bài cũ {old_id} vẫn giữ chạy tạm vì bài mới đang {[x.get('effective_status') for x in infos]}")
            if rem:
                save_json(HANDOVER_FILE, {"pairs": rem})
            else:
                HANDOVER_FILE.unlink()
            await br.close()
            return

        # 1. Lưu trạng thái cũ trước khi đụng vào 3 bài N5
        for oid in (OLD_AD_VID07, OLD_AD_KB12, OLD_AD_KB24_DANEM):
            if oid not in st["old_status"]:
                inf = await api("GET", f"{oid}?fields=status")
                st["old_status"][oid] = inf.get("status", "ACTIVE")
                save_json(STATE_FILE, st)

        # 2. Tạm dừng NGAY bài 'khách về đàn em' (CTR 0.66%, kém nhất tài khoản)
        await api("POST", OLD_AD_KB24_DANEM, {"status": "PAUSED"})
        print(f"[+] Đã PAUSED ngay bài KB_24 'đàn em' ({OLD_AD_KB24_DANEM})")

        # 3. Upload 2 ảnh mới sạch (kb12_clean_1012.jpg & kb24_pa1_1012.jpg)
        for key_h, p_img in (("hash_kb12_clean", IMG_KB12_CLEAN), ("hash_kb24_pa1", IMG_KB24_PA1)):
            if not st.get(key_h):
                b64 = base64.b64encode(p_img.read_bytes()).decode()
                img_res = await api("POST", f"{ACC}/adimages", {"bytes": b64, "name": p_img.name})
                st[key_h] = next(iter(img_res["images"].values()))["hash"]
                save_json(STATE_FILE, st)
                print(f"[+] Uploaded {p_img.name} -> hash={st[key_h]}")

        # 4. Tạo Creative & Ad mới cho N5-Video (vid07_clean_1012)
        rec_v = st["new_ads"].setdefault(NAME_VID07, {})
        if not rec_v.get("creative_id"):
            cr_v = await api("POST", f"{ACC}/adcreatives", {
                "name": f"Cr_{NAME_VID07}",
                "object_story_spec": {
                    "page_id": PAGE_ID,
                    "video_data": {
                        "video_id": VID07_ID,
                        "image_hash": VID07_HASH,
                        "title": "Câu khách hỏi, chỉ người tiếp khách mới nói đúng",
                        "link_description": LINK_DESC,
                        "message": MSG_VID07,
                        "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                    },
                },
                "url_tags": url_tags_for(NAME_VID07),
            })
            rec_v["creative_id"] = cr_v["id"]
            save_json(STATE_FILE, st)
        if not rec_v.get("ad_id"):
            ad_v = await api("POST", f"{ACC}/ads", {
                "name": NAME_VID07,
                "adset_id": ADSET_N5_VID,
                "creative": {"creative_id": rec_v["creative_id"]},
                "status": "ACTIVE",
            })
            rec_v["ad_id"] = ad_v["id"]
            save_json(STATE_FILE, st)

        # 5. Tạo Creative & Ad mới cho 2 mẫu N5-Ảnh (kb12_clean_1012 & kb24_pa1_1012)
        for ad_nm, h_key, ttl, msg in (
            (NAME_KB12, "hash_kb12_clean", "Gửi báo giá kèm video anh chị giải thích", MSG_KB12),
            (NAME_KB24, "hash_kb24_pa1", "Khách mới biết tay nghề của anh chị qua đâu?", MSG_KB24),
        ):
            rec_i = st["new_ads"].setdefault(ad_nm, {})
            if not rec_i.get("creative_id"):
                cr_i = await api("POST", f"{ACC}/adcreatives", {
                    "name": f"Cr_{ad_nm}",
                    "object_story_spec": {
                        "page_id": PAGE_ID,
                        "link_data": {
                            "link": LANDING_URL,
                            "image_hash": st[h_key],
                            "name": ttl,
                            "description": LINK_DESC,
                            "message": msg,
                            "call_to_action": {"type": "SIGN_UP", "value": {"link": LANDING_URL}},
                        },
                    },
                    "url_tags": url_tags_for(ad_nm),
                })
                rec_i["creative_id"] = cr_i["id"]
                save_json(STATE_FILE, st)
            if not rec_i.get("ad_id"):
                ad_i = await api("POST", f"{ACC}/ads", {
                    "name": ad_nm,
                    "adset_id": ADSET_N5_IMG,
                    "creative": {"creative_id": rec_i["creative_id"]},
                    "status": "ACTIVE",
                })
                rec_i["ad_id"] = ad_i["id"]
                save_json(STATE_FILE, st)

        # 6. Chờ 4s kiểm tra effective_status & thiết lập bàn giao không đứt phân phối
        await page.wait_for_timeout(4000)
        for nm, rec in st["new_ads"].items():
            inf = await api("GET", f"{rec['ad_id']}?fields=id,name,status,effective_status,preview_shareable_link")
            rec["effective_status"] = inf.get("effective_status")
            rec["preview_url"] = inf.get("preview_shareable_link")
        save_json(STATE_FILE, st)

        pairs_wait = {}
        if st["new_ads"][NAME_VID07].get("effective_status") == "ACTIVE":
            await api("POST", OLD_AD_VID07, {"status": "PAUSED"})
            st["old_vid07_paused_immediately"] = True
        else:
            pairs_wait[OLD_AD_VID07] = [st["new_ads"][NAME_VID07]["ad_id"]]
            st["old_vid07_paused_immediately"] = False

        if any(st["new_ads"][x].get("effective_status") == "ACTIVE" for x in (NAME_KB12, NAME_KB24)):
            await api("POST", OLD_AD_KB12, {"status": "PAUSED"})
            st["old_kb12_paused_immediately"] = True
        else:
            pairs_wait[OLD_AD_KB12] = [st["new_ads"][NAME_KB12]["ad_id"], st["new_ads"][NAME_KB24]["ad_id"]]
            st["old_kb12_paused_immediately"] = False

        save_json(STATE_FILE, st)
        if pairs_wait:
            save_json(HANDOVER_FILE, {"pairs": pairs_wait})
        elif HANDOVER_FILE.exists():
            HANDOVER_FILE.unlink()

        await br.close()
        print("=== KẾT QUẢ TRIỂN KHAI N5 SẠCH (10/12) ===")
        print(json.dumps(st, ensure_ascii=False, indent=2))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", nargs="?", default="dry", choices=["dry", "ap-dung", "check-handover", "hoan-tac"])
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()
    if args.dry or args.mode == "dry":
        print(json.dumps({
            "dry_run": True,
            "touch_N2_N3": False,
            "touch_N5_adsets": False,
            "pause_immediately": OLD_AD_KB24_DANEM,
            "kb12_img_exists": IMG_KB12_CLEAN.exists(),
            "kb24_pa1_img_exists": IMG_KB24_PA1.exists(),
            "ads_to_create": [
                {"name": NAME_VID07, "adset": ADSET_N5_VID, "words": len(MSG_VID07.split()), "url_tags": url_tags_for(NAME_VID07)},
                {"name": NAME_KB12, "adset": ADSET_N5_IMG, "words": len(MSG_KB12.split()), "url_tags": url_tags_for(NAME_KB12)},
                {"name": NAME_KB24, "adset": ADSET_N5_IMG, "words": len(MSG_KB24.split()), "url_tags": url_tags_for(NAME_KB24)},
            ],
        }, ensure_ascii=False, indent=2))
        return
    asyncio.run(run_meta(args.mode))


if __name__ == "__main__":
    main()
