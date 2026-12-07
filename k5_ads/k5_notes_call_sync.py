#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
k5_notes_call_sync.py — Đồng bộ nội dung ghi âm cuộc gọi iPhone Notes ('Call with ...') sang LED.
Tuân thủ 6 chốt chặn của Quân 1:
  - Chỉ coi là nguồn NỘI DUNG cuộc gọi; chỉ tự nâng new -> contacted nếu thời lượng >= 30s (không tự hạ stage, không tự gán negotiating).
  - Ghép tên danh bạ -> fedu_command.db / LED; chỉ tự ghi khi khớp DUY NHẤT 1 khách, mơ hồ đẩy cảnh báo chờ anh Việt duyệt.
  - Bóc băng qua hang_doi_nang.py (không tranh CPU với render), giữ file .m4a trên Mac (không đẩy R2).
"""
from __future__ import annotations

import datetime as dt
import glob
import json
import os
import re
import shutil
import sqlite3
import subprocess
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
SEEN_REC_FILE = HERE / "k5_notes_rec_seen.json"
REC_VAULT_DIR = Path("/Users/vietmac/Documents/CODE/offline/command_center/uploads/call_recordings")
NOTES_DIR = Path.home() / "Library/Group Containers/group.com.apple.notes"
NOTES_DB = NOTES_DIR / "NoteStore.sqlite"
HANG_DOI = Path("/Users/vietmac/Documents/CODE/Quản gia/hang_doi_nang.py")
PYTHON_BIN = "/Library/Frameworks/Python.framework/Versions/3.14/bin/python3"
LED_PIN = os.environ.get("LED_PIN", "0070")
VN_TZ = dt.timezone(dt.timedelta(hours=7))
APPLE_EPOCH = 978307200


def _clean_contact_title(raw_title: str) -> str:
    s = re.sub(r"(?i)^(call\s+with|cuộc\s+gọi\s+với)\s+", "", (raw_title or "").strip())
    s = re.sub(r"(?i)\s*-\s*(việt|nhi)\s+đã\s+gọi.*$", "", s)
    s = re.sub(r"(?i)^(offline\s*\d+|k\d+)\s*-\s*", "", s)
    s = re.sub(r"\(.*?\)", "", s)
    return re.sub(r"\s+", " ", s).strip(" -·")


def _led_api(path: str, method: str = "GET", body: dict | None = None) -> dict:
    data = json.dumps(body, ensure_ascii=False).encode("utf-8") if body is not None else None
    req = urllib.request.Request(
        f"https://led.fedu.vn/api/{path.lstrip('/')}",
        method=method,
        data=data,
        headers={"X-LED-PIN": LED_PIN, "Content-Type": "application/json", "User-Agent": "FEDU-NotesCallSync/1.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))


def sync_new_iphone_call_recordings(dry_run: bool = False, seed_existing: bool = False) -> list[dict]:
    if not NOTES_DB.exists():
        return []
    subprocess.run(["open", "-gj", "-a", "Notes"], capture_output=True, timeout=5, check=False)
    seen = {"seen_uuids": []}
    if SEEN_REC_FILE.exists():
        try:
            seen = json.loads(SEEN_REC_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    seen_set = set(seen.get("seen_uuids") or [])

    conn = sqlite3.connect(f"file:{NOTES_DB}?mode=ro", uri=True)
    try:
        rows = conn.execute(
            """
            SELECT n.Z_PK, n.ZIDENTIFIER, n.ZTITLE1, n.ZCREATIONDATE3,
                   a.ZIDENTIFIER, a.ZDURATION, m.ZIDENTIFIER, m.ZFILENAME
            FROM ZICCLOUDSYNCINGOBJECT n
            JOIN ZICCLOUDSYNCINGOBJECT a ON a.ZNOTE = n.Z_PK
            LEFT JOIN ZICCLOUDSYNCINGOBJECT m ON a.ZMEDIA = m.Z_PK
            WHERE (n.ZHOSTAPPLICATIONIDENTIFIER = 'com.apple.mobilephone' OR n.ZTITLE1 LIKE 'Call with %')
              AND (m.ZFILENAME LIKE '%.m4a' OR a.ZTYPEUTI LIKE '%audio%')
            ORDER BY COALESCE(n.ZCREATIONDATE3, 0) DESC
            LIMIT 20
            """
        ).fetchall()
    finally:
        conn.close()

    by_note: dict[str, dict] = {}
    for npk, nuuid, title, cdate, auuid, dur, muuid, fname in rows:
        if not nuuid:
            continue
        rec = by_note.setdefault(nuuid, {"note_uuid": nuuid, "title": title or "", "cdate": cdate or 0, "duration": 0.0, "m4a_uuid": None, "fname": None})
        if dur and float(dur) > rec["duration"]:
            rec["duration"] = float(dur)
        if fname and str(fname).lower().endswith(".m4a"):
            rec["m4a_uuid"] = muuid
            rec["fname"] = fname

    if seed_existing:
        for nuuid in by_note:
            seen_set.add(nuuid)
        SEEN_REC_FILE.write_text(json.dumps({"seen_uuids": sorted(seen_set)}, ensure_ascii=False, indent=2), encoding="utf-8")
        return []

    new_items = [v for k, v in by_note.items() if k not in seen_set and v.get("m4a_uuid")]
    if not new_items:
        return []

    contacts = (_led_api("contacts?limit=800").get("contacts") or [])
    events: list[dict] = []
    REC_VAULT_DIR.mkdir(parents=True, exist_ok=True)

    for it in new_items:
        raw_digits = re.sub(r"\D", "", it["title"] or "")
        title_last9 = raw_digits[-9:] if len(raw_digits) >= 9 else ""
        clean_nm = _clean_contact_title(it["title"]).lower()
        matches = []
        if title_last9:
            matches = [
                c for c in contacts
                if c.get("phone") and not str(c.get("phone")).startswith("FB_")
                and re.sub(r"\D", "", str(c.get("phone") or ""))[-9:] == title_last9
            ]
        if not matches:
            matches = [
                c for c in contacts
                if c.get("phone") and not str(c.get("phone")).startswith("FB_")
                and clean_nm and (clean_nm in str(c.get("name") or "").lower() or str(c.get("name") or "").lower() in clean_nm)
            ]
        if len(matches) != 1:
            events.append({"status": "ambiguous", "title": it["title"], "candidates": [c.get("name") for c in matches[:4]]})
            seen_set.add(it["note_uuid"])
            continue

        target = matches[0]
        m_files = glob.glob(str(NOTES_DIR / f"Accounts/*/Media/{it['m4a_uuid']}/*/*.m4a"))
        if not m_files:
            continue
        call_dt = dt.datetime.fromtimestamp(float(it["cdate"]) + APPLE_EPOCH, tz=VN_TZ) if it["cdate"] else dt.datetime.now(VN_TZ)
        safe_ph = re.sub(r"\D", "", str(target.get("phone") or ""))
        dst_m4a = REC_VAULT_DIR / f"{call_dt:%Y%m%d_%H%M%S}_{safe_ph}.m4a"
        if not dry_run:
            shutil.copy2(m_files[0], dst_m4a)
            tx_out = REC_VAULT_DIR / f"{dst_m4a.stem}.txt"
            py_one = (
                f"import subprocess; from faster_whisper import WhisperModel; "
                f"subprocess.run(['ffmpeg','-y','-i',{str(dst_m4a)!r},'-vn','-acodec','pcm_s16le','-ar','16000','-ac','1','/tmp/_ncall.wav'],check=True,capture_output=True); "
                f"m=WhisperModel('base',device='cpu',compute_type='int8'); s,_=m.transcribe('/tmp/_ncall.wav',language='vi',vad_filter=True); "
                f"open({str(tx_out)!r},'w').write('\\n'.join(f'[{int(x.start//60):02d}:{int(x.start%60):02d}] '+x.text.strip() for x in s if x.text.strip()))"
            )
            subprocess.run([PYTHON_BIN, str(HANG_DOI), "chay", "--ten", f"notes_call_{safe_ph}", "--", PYTHON_BIN, "-c", py_one], timeout=600, check=False)
            tx_txt = tx_out.read_text(encoding="utf-8")[:3500] if tx_out.exists() else "(Chưa bóc được chữ)"
            dur_s = round(it["duration"], 1)
            latest_contacts = (_led_api("contacts?limit=800").get("contacts") or [])
            fresh_target = next((c for c in latest_contacts if int(c.get("id") or 0) == int(target["id"])), target)
            cur_stage = str(fresh_target.get("stage") or "new").strip().lower()
            _rank = {"new": 0, "contacted": 1, "negotiating": 2, "enrolled": 3}
            if dur_s >= 30.0 and _rank.get(cur_stage, 99) < _rank["contacted"]:
                next_stage = "contacted"
            else:
                next_stage = cur_stage or "new"
            note_txt = f"🎙️ [Ghi âm iPhone Notes {call_dt:%H:%M %d/%m} · {int(dur_s//60)}p{int(dur_s%60):02d}s · File local: {dst_m4a.name}]\n{tx_txt}"
            _led_api(f"contacts/{target['id']}/stage", method="PUT", body={"stage": next_stage, "note": note_txt, "author": "iPhone Call Notes"})
            seen_set.add(it["note_uuid"])
        events.append({"status": "synced", "contact_id": target["id"], "name": target.get("name"), "phone": safe_ph, "duration": it["duration"]})

    if not dry_run:
        SEEN_REC_FILE.write_text(json.dumps({"seen_uuids": sorted(seen_set)}, ensure_ascii=False, indent=2), encoding="utf-8")
    return events


if __name__ == "__main__":
    import sys
    print(json.dumps(sync_new_iphone_call_recordings(seed_existing="--seed" in sys.argv), ensure_ascii=False, indent=2))
