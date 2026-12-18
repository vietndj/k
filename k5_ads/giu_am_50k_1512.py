# 15/12 anh Việt duyệt: giảm còn 50k/ngày, chỉ chạy nhóm giữ ấm N6 tới 21h 18/12. Hoàn tác: python3 giu_am_50k_1512.py hoan-tac
import json,subprocess,sys,pathlib
H=pathlib.Path(__file__).resolve().parent; OUT=H/'state_giu_am_50k_1512.json'
def call(m,ep,b=None):
    r=subprocess.run(['python3','meta_k5.py','call',m,ep]+([json.dumps(b,ensure_ascii=False)] if b else []),capture_output=True,text=True,timeout=150,cwd=H)
    d=json.loads(r.stdout[r.stdout.find('{'):])
    if 'error' in d: raise SystemExit(f'LỖI {m} {ep}: {json.dumps(d,ensure_ascii=False)}')
    return d
N6,AD='120253085128180283','120253088143340283'
LANH={'sanco':'120253020271240283','batmay':'120253020272860283','N7':'120253085130170283'}
def luu(): OUT.write_text(json.dumps(st,ensure_ascii=False,indent=1))
if sys.argv[1:]==['hoan-tac']:
    st=json.loads(OUT.read_text())
    print('N6',call('POST',N6,{"status":st['truoc']['N6']['status'],"end_time":st['truoc']['N6']['end_time']}))
    for k,i in LANH.items(): print(k,call('POST',i,{"status":st['truoc'][k]['status']}))
    sys.exit()
assert not OUT.exists(),'đã chạy rồi, xem file state'
st={'truoc':{k:call('GET',i+'?fields=name,status,daily_budget,end_time') for k,i in {'N6':N6,**LANH}.items()}}
print(json.dumps(st['truoc'],ensure_ascii=False)); assert st['truoc']['N6']['daily_budget']=='50000'
c=call('GET',AD+'?fields=name,creative{id,object_story_spec,url_tags}'); cr=c['creative']; s=cr['object_story_spec']; vd=s['video_data']
assert vd['message'].count('tối đa 35 người')==1 and '35' not in vd['title']+vd['link_description']
vd['message']=vd['message'].replace('tối đa 35 người','khoảng 15 người'); st['creative_cu']=cr['id']; luu()
st['creative_moi']=call('POST','act_1165709932387415/adcreatives',{"name":"Cr_"+c['name']+"_15nguoi","object_story_spec":{"page_id":s['page_id'],"video_data":vd},"url_tags":cr['url_tags']})['id']; luu()
print('bài',call('POST',AD,{"creative":{"creative_id":st['creative_moi']}}))
print('giờ dừng',call('POST',N6,{"end_time":"2026-12-18T21:00:00+0700"}))
for k,i in LANH.items(): print('tắt',k,call('POST',i,{"status":"PAUSED"}))
print('bật N6',call('POST',N6,{"status":"ACTIVE"}))
