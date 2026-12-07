#!/usr/bin/env python3
"""06/12 anh Việt duyệt: Yap 3C chạy, tổng ngân sách ngày giữ 400k: nhóm B1 (K5_04, 100k) nhường 100k cho nhóm Yap 3C.
Hoàn tác: python3 dang_yap3c_0612.py hoan-tac"""
import json,re,html,subprocess,sys,time
from pathlib import Path
exec(open('dang_dot1_0612.py').read().split("tg=call(")[0].replace("st=json.loads(OUT.read_text()) if OUT.exists() else {\"B1\":{\"video_id\":\"1981654279865000\"},\"B2\":{}}","st=json.loads(OUT.read_text())"))
A=S['keep_winner_adset']['adset_id']; acc=S['account_id']
F=Path('yap3c_0612.json'); y=json.loads(F.read_text()) if F.exists() else {}
b1=st['B1']
if len(sys.argv)>1 and sys.argv[1]=='hoan-tac':
    call('POST',y['ad_id'],{"status":"PAUSED"}); call('POST',y['adset_id'],{"status":"PAUSED"})
    call('POST',b1['adset_id'],{"status":"ACTIVE"}); call('POST',b1['ad_id'],{"status":"ACTIVE"}); sys.exit(0)
page=open('duyet_yap3c.html').read()
g=lambda i: html.unescape(re.search(r'id="%s">(.*?)</div>'%i,page,re.S).group(1)).strip()
title,msg=g('ad-title'),g('ad-body')
msg=msg.replace("Không cần edit thực ra là khó nhất —","Không cần edit, thực ra là khó nhất —",1)
assert title and len(title)<=40 and msg.startswith("Không cần edit, thực ra")
tg=call('GET',A+'?fields=targeting')['targeting']
if not y.get('video_id'): y['video_id']=run('upload_video',str(Path('yap/bai3/K5_YAP03_C.mp4').resolve()),'K5_06_yap03c',t=900)['id']; F.write_text(json.dumps(y))
for _ in range(40):
    v=call('GET',y['video_id']+'?fields=status,picture')
    if v.get('status',{}).get('video_status')=='ready': break
    time.sleep(15)
else: raise SystemExit('video chưa sẵn sàng')
if not y.get('adset_id'): y['adset_id']=call('POST',acc+'/adsets',{"name":"viet_k5_B3_yap03c_100k_px479","campaign_id":S['campaign_id'],"daily_budget":"100000","billing_event":"IMPRESSIONS","optimization_goal":"OFFSITE_CONVERSIONS","bid_strategy":"LOWEST_COST_WITHOUT_CAP","promoted_object":{"pixel_id":S['pixel_id'],"custom_event_type":"PURCHASE"},"targeting":tg,"status":"PAUSED"})['id']; F.write_text(json.dumps(y))
if not y.get('creative_id'): y['creative_id']=call('POST',acc+'/adcreatives',{"name":"Cr_K5_06_yap03c","object_story_spec":{"page_id":S['page_id'],"video_data":{"video_id":y['video_id'],"title":title,"message":msg,"image_url":v['picture'],"call_to_action":{"type":"SIGN_UP","value":{"link":S['landing_url']}}}},"url_tags":"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content=K5_06_yap03c"})['id']; F.write_text(json.dumps(y))
if not y.get('ad_id'): y['ad_id']=call('POST',acc+'/ads',{"name":"K5_06_yap03c","adset_id":y['adset_id'],"creative":{"creative_id":y['creative_id']},"status":"PAUSED"})['id']; F.write_text(json.dumps(y))
call('POST',b1['adset_id'],{"status":"PAUSED"}); call('POST',b1['ad_id'],{"status":"PAUSED"})   # nhường chỗ trước để tổng không vượt 400k
call('POST',y['ad_id'],{"status":"ACTIVE"}); call('POST',y['adset_id'],{"status":"ACTIVE"})
tot=0
for x in call('GET',S['campaign_id']+'/adsets?fields=name,effective_status,daily_budget')['data']:
    print(x['name'],x['effective_status'],x['daily_budget'])
    if x['effective_status']!='PAUSED': tot+=int(x['daily_budget'])
print('TỔNG đang mở:',tot, y)
