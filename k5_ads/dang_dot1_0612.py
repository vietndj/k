#!/usr/bin/env python3
"""06/12: tạo Đợt 1 (B1, B2) ở trạng thái PAUSED, tệp khách chép đúng nhóm A đang chạy. Chạy lại không tạo trùng (ghi dang_dot1_0612.json)."""
import json,subprocess,sys,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
import prepare_k5_retest as P
S=json.loads(P.SPEC_FILE.read_text()); OUT=P.HERE/'dang_dot1_0612.json'
st=json.loads(OUT.read_text()) if OUT.exists() else {"B1":{"video_id":"1981654279865000"},"B2":{}}
def run(*a,t=600):
    r=subprocess.run([P.PYTHON_BIN,str(P.META_K5_SCRIPT),*a],capture_output=True,text=True,timeout=t)
    d=json.loads(r.stdout)
    if 'error' in d: raise SystemExit(f"LỖI {a[:3]}: {json.dumps(d['error'],ensure_ascii=False)[:700]}")
    return d
def call(m,ep,b=None): return run('call',m,ep,*([json.dumps(b,ensure_ascii=False)] if b else []),t=150)
def save(): OUT.write_text(json.dumps(st,ensure_ascii=False,indent=1))
tg=call('GET',S['keep_winner_adset']['adset_id']+'?fields=targeting')['targeting']
acc=S['account_id']
for it in S['wave_1_04_to_07_dec']:
    x=st.setdefault(it['slot'],{})
    if not x.get('video_id'): x['video_id']=run('upload_video',it['video_file'],it['ad_name'],t=900)['id']; save()
    for _ in range(40):
        v=call('GET',x['video_id']+'?fields=status,picture')
        if v.get('status',{}).get('video_status')=='ready': break
        time.sleep(15)
    else: raise SystemExit('video chưa sẵn sàng '+it['slot'])
    if not x.get('adset_id'):
        x['adset_id']=call('POST',acc+'/adsets',{"name":it['adset_name'],"campaign_id":S['campaign_id'],"daily_budget":str(it['daily_budget_vnd']),"billing_event":"IMPRESSIONS","optimization_goal":"OFFSITE_CONVERSIONS","bid_strategy":"LOWEST_COST_WITHOUT_CAP","promoted_object":{"pixel_id":S['pixel_id'],"custom_event_type":"PURCHASE"},"targeting":tg,"status":"PAUSED"})['id']; save()
    if not x.get('creative_id'):
        vd={"video_id":x['video_id'],"title":it['title'],"message":it['message'],"call_to_action":{"type":"SIGN_UP","value":{"link":S['landing_url']}}}
        if it.get('image_hash'): vd['image_hash']=it['image_hash']
        else: vd['image_url']=v['picture']
        x['creative_id']=call('POST',acc+'/adcreatives',{"name":"Cr_"+it['ad_name'],"object_story_spec":{"page_id":S['page_id'],"video_data":vd},"url_tags":f"utm_source=fb_ads&utm_medium=paid&utm_campaign=viet_chay_k5&utm_content={it['utm_content']}"})['id']; save()
    if not x.get('ad_id'):
        x['ad_id']=call('POST',acc+'/ads',{"name":it['ad_name'],"adset_id":x['adset_id'],"creative":{"creative_id":x['creative_id']},"status":"PAUSED"})['id']; save()
    print(it['slot'],'xong',x)
