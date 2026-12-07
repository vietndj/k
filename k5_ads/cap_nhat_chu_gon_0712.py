#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Cập nhật chữ rút gọn (77–84 từ, đưa 'trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu' lên câu đầu, bỏ sạch chữ Zalo/Online) cho K5_03, K5_05_solo và K5_04_vid08.
Chạy kiểm tra (không đụng Meta): python3 cap_nhat_chu_gon_0712.py --dry
Áp dụng lên Meta (CHỈ CHẠY KHI ANH VIỆT DUYỆT, khung 22h–23h): python3 cap_nhat_chu_gon_0712.py ap-dung
Hoàn tác 1 chạm về bản cũ: python3 cap_nhat_chu_gon_0712.py hoan-tac
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATE_FILE = HERE / "cap_nhat_chu_gon_0712_state.json"
TITLE = "Học trực tiếp 1 ngày ở Hà Nội, Chủ nhật 20/12"
FOOTER = (
    "Chiều 27/12 mang bài lên lớp, mình sửa cùng. Học hết buổi sáng thấy không đáng tiền, báo mình trước 12h trưa, mình hoàn đủ.\n"
    "Giữ chỗ trước, chưa cần chuyển khoản: https://offline.fedu.vn/"
)

NEW_COPY = {
    "120252874593140283": {
        "ad_name": "K5_03_reel_san_co_50s",
        "title": TITLE,
        "message": (
            "8h15 sáng quay ở sân cỏ, gửi AI dựng, mình đi chạy bộ. Cách này mình dạy trực tiếp ở Long Biên, Hà Nội, Chủ nhật 20/12, học phí 5 triệu.\n\n"
            "Anh chị nói câu làm nghề, phần cắt ghép và lên chữ để AI làm đỡ, mình đứng cạnh sửa cùng.\n\n"
            + FOOTER
        ),
    },
    "120252999431420283": {
        "ad_name": "K5_05_vid05_bat_may_do_solo",
        "title": TITLE,
        "message": (
            "Ngoài đời nói chuyện nghề trôi chảy, bật máy lên là đơ. Ở lớp trực tiếp tại Long Biên, Hà Nội, Chủ nhật 20/12, mình ngồi sửa cùng anh chị chỗ này. Học phí 5 triệu.\n\n"
            "Anh chị chỉ việc nói. Nhớ chữ, cắt ghép, chỗ ngập ngừng để AI lo.\n\n"
            + FOOTER
        ),
    },
    "120252999426590283": {
        "ad_name": "K5_04_vid08_cau_chao_1ngay",
        "title": TITLE,
        "message": (
            "Video mở bằng câu chào, tiền quảng cáo vẫn chạy mà khách đã lướt qua. Chủ nhật 20/12, ở lớp trực tiếp tại Long Biên, Hà Nội, mình sửa từng câu mở đầu trên chính công việc của anh chị. Học phí 5 triệu.\n\n"
            + FOOTER
        ),
    },
}


def call_meta(method: str, ep: str, body=None) -> dict:
    cmd = ["python3", str(HERE / "meta_k5.py"), "call", method, ep]
    if body is not None:
        cmd.append(json.dumps(body, ensure_ascii=False))
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    out = r.stdout[r.stdout.find("{"):]
    return json.loads(out)


def main() -> None:
    mode = sys.argv[1] if len(sys.argv) > 1 else "--dry"
    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}

    if mode == "--dry":
        for aid, cfg in NEW_COPY.items():
            words = len(cfg["message"].split())
            first120 = cfg["message"].replace("\n", " ")[:120]
            print(f"[DRY] {cfg['ad_name']} ({aid}) -> {words} từ | Title: {cfg['title']} | 120 ký tự đầu: {first120}")
        return

    if mode == "hoan-tac":
        for aid, rec in st.items():
            res = call_meta("POST", aid, {"creative": {"creative_id": rec["old_creative_id"]}})
            print("Hoàn tác", rec["ad_name"], aid, res)
        return

    if mode != "ap-dung":
        raise SystemExit("Dùng: --dry | ap-dung | hoan-tac")

    for aid, cfg in NEW_COPY.items():
        ad_info = call_meta("GET", f"{aid}?fields=name,creative{{id}}")
        old_cid = ad_info["creative"]["id"]
        cr_info = call_meta("GET", f"{old_cid}?fields=object_story_spec,url_tags")
        oss = cr_info["object_story_spec"]
        vd = dict(oss["video_data"])
        vd["title"] = cfg["title"]
        vd["message"] = cfg["message"]
        new_cr = call_meta("POST", "act_1165709932387415/adcreatives", {
            "name": f"Cr_{cfg['ad_name']}_tructiep0712",
            "object_story_spec": {"page_id": oss["page_id"], "video_data": vd},
            "url_tags": cr_info.get("url_tags", ""),
        })
        new_cid = new_cr["id"]
        upd = call_meta("POST", aid, {"creative": {"creative_id": new_cid}})
        st[aid] = {"ad_name": cfg["ad_name"], "old_creative_id": old_cid, "new_creative_id": new_cid}
        STATE_FILE.write_text(json.dumps(st, ensure_ascii=False, indent=2), encoding="utf-8")
        print("Đã cập nhật", cfg["ad_name"], aid, "->", new_cid, upd)


if __name__ == "__main__":
    main()
