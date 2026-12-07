# -*- coding: utf-8 -*-
"""Kịch bản chữ + SFX cho YAP #1 (mốc theo thời gian ĐẦU RA, giây)."""
import json, re

FIX = [  # sửa chính tả phụ đề theo lời anh Việt
    (r"\bgây gọn", "gãy gọn"), (r"chán che\b", "chán chê"), (r"đặt điểm", "đặc điểm"),
    (r"bà lúng đông tiên", "má lúm đồng tiền"), (r"5 -10 phút", "5–15 phút"),
    (r"bù đắp ra mình", "bù đắp cho mình"), (r"cái đa đoạn", "cái giai đoạn"),
    (r"^Bước đi bộ", "Đi bộ"), (r"dùng video", "dừng video"), (r"cái vần video", "làm video"),
]
KEYWORDS = ["không cần", "đắp thêm", "khó nhất", "giả được", "áp lực", "thật", "gãy gọn",
            "góc nhìn", "tích lũy", "trong đầu", "lâu rồi", "dễ hiểu", "ấm ừ", "chán chê", "fake"]

RAW_OFF = (26.95, 31.3)    # khoảnh khắc "không edit là như này": tắt sạch chữ + nhạc
END_EXTRA = [(126.05, 127.9, "Hôm sau lại tâm sự tiếp.")]   # Whisper bỏ sót câu cuối

# Thẻ chương (góc trên) — tiến trình 1/3 · 2/3 · 3/3
CHAPTERS = [
    (0.15, 3.6, "SÁNG THỨ 7 · ĐI BỘ TÂM SỰ #1", None),
    (12.0, 26.8, "EDIT = ĐẮP THÊM", "1/3"),
    (31.5, 43.3, "EDIT = ĐẮP THÊM", "1/3"),
    (43.3, 66.85, "EDIT TRƯỚC TRONG ĐẦU", "2/3"),
    (66.85, 79.85, "VÌ SAO KHÓ NHẤT · LÝ DO 1/2", "3/3"),
    (79.85, 121.9, "VÌ SAO KHÓ NHẤT · LÝ DO 2/2", "3/3"),
]

# Chữ đóng dấu giữa ngực: (bật, tắt, dòng chữ, kiểu, sfx)
STAMPS = [
    (0.05, 5.15, "KHÔNG CẦN\nHỌC EDIT?", "hero", "HOOK_OPEN"),
    (24.45, 26.85, "EDIT = ĐẮP THÊM", "big", "CARD_IN"),
    (42.55, 43.3, "GỌN HƠN", "mid", "KEYWORD_POP"),
    (46.75, 47.7, "CHƠI GAME NÀY LÂU RỒI", "mid", "KEYWORD_POP"),
    (51.85, 54.35, "NGHĨ HẾT TRONG ĐẦU", "big", "KEYWORD_POP"),
    (58.15, 60.15, "EDIT TRƯỚC\nTRONG ĐẦU", "hero", "POWER_SLAM"),
    (61.9, 63.35, "CHỈ CẦN NÓI", "big", "KEYWORD_POP"),
    (68.45, 70.0, "KHÓ NHẤT", "hero", "POWER_SLAM"),
    (70.45, 74.3, "KHÔNG GIẢ\nĐƯỢC", "big", "WRONG_X"),
    (82.95, 85.6, "ÁP LỰC HƠN", "big", "CARD_IN"),
    (101.35, 103.45, "CHỈ CÒN:\nNÓI THẬT", "hero", "POWER_SLAM"),
    (103.45, 105.9, "GÓC NHÌN\nCỦA MÌNH", "big", "KEYWORD_POP"),
    (108.45, 110.5, "EDIT CHÁN CHÊ", "big", "CARD_IN"),
    (121.2, 122.2, "→ KHÔNG CẦN EDIT", "big", "RISE_TO_REVEAL"),
]

# Nhãn dán lộn xộn khi nói "đắp thêm" (cố ý dồn), tắt sạch ở RAW_OFF[0]
STICKERS = [
    (13.85, "+ HIỆU ỨNG", (250, 640), -7, (255, 213, 74)),
    (16.75, "+ CHỮ", (720, 1010), 6, (255, 128, 110)),
    (18.25, "− CẮT “ẤM Ừ”", (270, 1180), 4, (120, 220, 255)),
    (21.75, "− CẮT DÀI DÒNG", (640, 1330), -5, (170, 240, 150)),
    (77.6, "5–15 phút liền", (700, 1290), 6, (255, 213, 74)),
]
STICKER_OFF = RAW_OFF[0]

# Bảng 2 dòng "nói một đằng – làm một nẻo"
SAYDO = [(8.4, "NÓI", "không cần edit"), (9.6, "LÀM", "mở lớp học edit")]
SAYDO_END = 11.95

# Danh sách tích: nói thật / gãy gọn / dễ hiểu
CHECKS = [(63.4, "NÓI THẬT"), (64.45, "NÓI GÃY GỌN"), (65.75, "NÓI DỄ HIỂU")]
CHECKS_END = 66.85

# Danh sách gạch: đẹp trai / má lúm / xinh gái  → gạch lúc 96.5
LOOKS = [(86.1, "ĐẸP TRAI"), (88.2, "MÁ LÚM ĐỒNG TIỀN"), (89.8, "XINH GÁI")]
LOOKS_HEAD = (85.7, "nếu có:")
LOOKS_BUDAP = 92.85           # hiện "→ bù đắp"
LOOKS_STRIKE = 96.5
LOOKS_END = 101.3

# Bậc thang tích lũy
STAIRS = [(113.95, "kỹ năng nói"), (115.85, "sự quen thuộc"), (117.55, "nội dung"), (118.85, "trải nghiệm sống")]
STAIRS_HEAD = (113.3, "TÍCH LŨY")
STAIRS_END = 121.15

# Câu hỏi kết (phương án C) — trả lời ở video sau
ENDQ = (122.3, "Vậy rốt cuộc…", "vì sao mình vẫn\nmở lớp edit?", "→ trả lời ở buổi đi bộ sau")
TAIL_HOLD = 1.6               # giữ khung cuối

def sfx_events():
    ev = []
    for a, b, t, k, s in STAMPS:
        if s: ev.append({"t": a + 0.0, "tpl": s})
    for t, *_ in STICKERS: ev.append({"t": t, "tpl": "KEYWORD_POP"})
    for t, *_ in SAYDO: ev.append({"t": t, "tpl": "CARD_IN"})
    for t, _ in CHECKS: ev.append({"t": t, "tpl": "CHECK_OK"})
    for t, _ in LOOKS: ev.append({"t": t, "tpl": "KEYWORD_POP"})
    ev.append({"t": LOOKS_STRIKE, "tpl": "WRONG_X"})
    for t, _ in STAIRS: ev.append({"t": t, "tpl": "KEYWORD_POP"})
    ev.append({"t": STICKER_OFF, "tpl": "CARD_OUT"})
    ev.append({"t": ENDQ[0], "tpl": "OUTRO_RESOLVE"})
    return sorted(ev, key=lambda e: e["t"])

def fix(s):
    for a, b in FIX: s = re.sub(a, b, s)
    return s

WFIX = {("chán","che"):"chê", ("","gây"):"gãy", ("gọi","là"):"là", ("là","bà"):"má", ("bà","lúng"):"lúm",
        ("lúng","đông"):"đồng", ("đông","tiên"):"tiền", ("thì","edit"):"edit", ("sẽ","đặt"):"đặc", ("","5"):"5–15",
        ("5","-10"):"", ("đắp","ra"):"cho", ("cái","đa"):"giai", ("","Bước"):"Đi", ("mình","dùng"):"dừng",
        ("cái","vần"):"làm", ("là","cái"):None}
def fix_words(words):
    out=[]; prev=""
    for a,b,t,*r in words:
        core=t.strip(",.?!…").strip(); tail=t[len(t.rstrip(",.?!…")):]
        key=(prev,core); new=None
        if key in WFIX and WFIX[key] is not None: new=WFIX[key]
        elif ("",core) in WFIX: new=WFIX[("",core)]
        if core=="cái" and prev=="là": nxt=None
        prev=core
        if new is None: out.append([a,b,t]); continue
        if new=="": continue
        out.append([a,b,new+tail])
    # "là cái vần video" -> "là làm video": bỏ chữ "cái" ngay trước "làm video"
    res=[]
    for i,w in enumerate(out):
        if w[2]=="cái" and i+1<len(out) and out[i+1][2]=="làm" and i+2<len(out) and out[i+2][2].startswith("video"): continue
        res.append(w)
    return res

def subtitle_chunks(words):
    """Cụm 2–4 từ, ngắt theo dấu câu/khoảng lặng; trả [(t0,t1,text)]."""
    words = fix_words(words)
    out, cur = [], []
    def flush():
        if cur:
            out.append([cur[0][0], cur[-1][1], " ".join(w[2] for w in cur)])
            cur.clear()
    for w in words:
        if cur and (w[0] - cur[-1][1] > 0.32 or len(cur) >= 6 or
                    len(" ".join(x[2] for x in cur) + " " + w[2]) > 27):
            flush()
        cur.append(w)
        if re.search(r"[,.?!…]$", w[2]): flush()
    flush()
    # gộp cụm 1 chữ vào cụm trước (hoặc sau) nếu vừa
    m = []
    for c in out:
        if m and (len(c[2].split()) == 1 or len(m[-1][2].split()) == 1) and len(m[-1][2]) + len(c[2]) < 31 and c[0] - m[-1][1] < 0.6:
            m[-1] = [m[-1][0], c[1], m[-1][2] + " " + c[2]]
        else:
            m.append(c)
    out = m
    res = []
    for i, (a, b, t) in enumerate(out):
        nxt = out[i + 1][0] if i + 1 < len(out) else b + 0.6
        t = fix(t).rstrip(",.")
        t = re.sub(r"\s*\.\.\.$", "…", t)
        res.append((a - 0.08, min(nxt - 0.08, b + 0.45), t))
    # vá câu "Bước đi bộ" -> "Đi bộ" đã nằm trong fix; thêm câu cuối bị sót
    for a, b, t in END_EXTRA: res.append((a, b, t))
    # bỏ chữ trong khoảnh khắc tắt sạch
    return [(a, b, t) for a, b, t in res if not (a >= RAW_OFF[0] - 0.05 and a < RAW_OFF[1])]
