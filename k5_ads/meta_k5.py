#!/usr/bin/env python3
"""Công cụ K5 trên VNCreative 01 qua phiên Facebook của Chrome (cookie). Mọi thứ tạo ra để PAUSED.
  python3 meta_k5.py status
  python3 meta_k5.py call GET  "<endpoint>"
  python3 meta_k5.py call POST "<endpoint>" '<json body>'
  python3 meta_k5.py upload_image <file.jpg>
"""
import asyncio, json, sys, base64
from pathlib import Path
sys.path.insert(0, "/Users/vietmac/Documents/CODE/analyze-video")
from audit_student_channel import load_playwright_cookies, COOKIE_FILE

ACC = "act_1165709932387415"
RT = Path("/Users/vietmac/Documents/CODE/meta-ads-manager/db/k5_runtime_ids.json")

async def main(argv):
    from playwright.async_api import async_playwright
    cookies = load_playwright_cookies(COOKIE_FILE)
    async with async_playwright() as p:
        br = await p.chromium.launch(headless=True)
        ctx = await br.new_context(user_agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
        await ctx.add_cookies(cookies)
        page = await ctx.new_page()
        await page.goto(f"https://adsmanager.facebook.com/adsmanager/manage/campaigns?act={ACC[4:]}", wait_until="domcontentloaded", timeout=90000)
        await page.wait_for_timeout(4000)
        auth = await page.evaluate("""() => {const m=document.documentElement.innerHTML.match(/EAA[a-zA-Z0-9]+/);
            let d="";try{d=require("DTSGInitialData").token||""}catch(e){} return {tok:window.__accessToken||(m?m[0]:""),dtsg:d}}""")
        if not auth["tok"]:
            print(json.dumps({"error": "no_token"})); return
        async def call(ep, method="GET", body=None):
            return await page.evaluate("""async ({ep,method,body,tok,dtsg}) => {
                const url="https://adsmanager-graph.facebook.com/v21.0/"+ep.replace(/^\\//,"");
                if(method==="GET"){const s=url.includes("?")?"&":"?";return await (await fetch(url+s+"access_token="+encodeURIComponent(tok),{credentials:"include"})).json();}
                const fd=new URLSearchParams();fd.set("access_token",tok);if(dtsg)fd.set("fb_dtsg",dtsg);
                for(const [k,v] of Object.entries(body||{}))fd.set(k,typeof v==="string"?v:JSON.stringify(v));
                return await (await fetch(url,{method:"POST",credentials:"include",body:fd})).json();}""",
                {"ep": ep, "method": method, "body": body, "tok": auth["tok"], "dtsg": auth["dtsg"]})
        cmd = argv[0]
        if cmd == "status":
            rt = json.loads(RT.read_text())
            out = {"account": await call(f"{ACC}?fields=name,account_status,balance,amount_spent,funding_source_details"),
                   "campaigns": await call(f"{ACC}/campaigns?fields=id,name,status,effective_status,daily_budget&limit=30"),
                   "k5_adset": await call(f"{rt['adset_id']}?fields=name,status,effective_status,daily_budget,targeting,promoted_object,optimization_goal,billing_event"),
                   "k5_ads": await call(f"{rt['adset_id']}/ads?fields=id,name,status,effective_status,creative{{id,title,body,object_story_spec}}")}
            print(json.dumps(out, ensure_ascii=False, indent=1))
        elif cmd == "call":
            body = json.loads(argv[3]) if len(argv) > 3 else None
            print(json.dumps(await call(argv[2], argv[1], body), ensure_ascii=False, indent=1))
        elif cmd == "multi":  # multi <in.json: {key: endpoint}> <out.json>  (chỉ GET)
            eps = json.loads(Path(argv[1]).read_text())
            res = {}
            for k, ep in eps.items():
                res[k] = await call(ep)
            Path(argv[2]).write_text(json.dumps(res, ensure_ascii=False, indent=1))
            print("ok", len(res))
        elif cmd == "upload_video":  # upload_video <file.mp4> <title>
            fp = Path(argv[1])
            r = await ctx.request.post(f"https://graph-video.facebook.com/v21.0/{ACC}/advideos", timeout=900000,
                multipart={"access_token": auth["tok"], "title": argv[2] if len(argv) > 2 else fp.stem,
                           "source": {"name": fp.name, "mimeType": "video/mp4", "buffer": fp.read_bytes()}})
            print(json.dumps(await r.json(), ensure_ascii=False))
        elif cmd == "upload_image":
            b64 = base64.b64encode(Path(argv[1]).read_bytes()).decode()
            print(json.dumps(await call(f"{ACC}/adimages", "POST", {"bytes": b64, "name": Path(argv[1]).name}), ensure_ascii=False))
        await br.close()

asyncio.run(main(sys.argv[1:]))
