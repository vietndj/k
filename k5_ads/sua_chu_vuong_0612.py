# Bỏ chữ "vướng/gỡ" ở K5_05 + K5_04. Hoàn tác: python3 sua_chu_vuong_0612.py hoan-tac
import json,subprocess,sys,pathlib
OUT=pathlib.Path('sua_chu_vuong_0612.json')
def call(m,ep,b=None):
    r=subprocess.run(['python3','meta_k5.py','call',m,ep]+([json.dumps(b,ensure_ascii=False)] if b else []),capture_output=True,text=True,timeout=150)
    return json.loads(r.stdout[r.stdout.find('{'):])
ADS={'120252999431420283':[('Chiều 27/12 gỡ hết vướng','Chiều 27/12 sửa tiếp cùng mình'),('gặp lại gỡ sạch chỗ vướng','gặp lại sửa nốt chỗ còn lăn tăn')],
     '120252999426590283':[('chỗ vướng thật mới lộ ra','chỗ còn lăn tăn thật mới lộ ra')]}
st=json.loads(OUT.read_text()) if OUT.exists() else {}
if sys.argv[1:]==['hoan-tac']:
    for ad,x in st.items(): print(ad,call('POST',ad,{"creative":{"creative_id":x['old']}}))
    sys.exit()
for ad,reps in ADS.items():
    if ad in st: print(ad,'đã sửa',st[ad]); continue
    a=call('GET',ad+'?fields=name,creative{id}'); old=a['creative']['id']
    c=call('GET',old+'?fields=object_story_spec,url_tags'); vd=c['object_story_spec']['video_data']
    for o,n in reps:
        hit=[k for k in ('title','message') if o in vd.get(k,'')]; assert hit,(ad,o)
        for k in hit: vd[k]=vd[k].replace(o,n)
    for w in ('vướng',' gỡ'): assert w not in vd['title']+vd['message'],(ad,w)
    new=call('POST','act_1165709932387415/adcreatives',{"name":"Cr_"+a['name']+"_v2","object_story_spec":{"page_id":c['object_story_spec']['page_id'],"video_data":vd},"url_tags":c['url_tags']})['id']
    print(ad,call('POST',ad,{"creative":{"creative_id":new}}))
    st[ad]={'name':a['name'],'old':old,'new':new}; OUT.write_text(json.dumps(st,ensure_ascii=False,indent=1))
