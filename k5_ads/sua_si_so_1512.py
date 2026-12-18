# Đổi "Lớp tối đa 35 người" -> "Lớp khoảng 15 người" ở ban11 + N7 (anh Việt duyệt 15/12). Hoàn tác: python3 sua_si_so_1512.py hoan-tac
import json,subprocess,sys,pathlib
H=pathlib.Path(__file__).resolve().parent; OUT=H/'state_sua_si_so_1512.json'
def call(m,ep,b=None):
    r=subprocess.run(['python3','meta_k5.py','call',m,ep]+([json.dumps(b,ensure_ascii=False)] if b else []),capture_output=True,text=True,timeout=150,cwd=H)
    d=json.loads(r.stdout[r.stdout.find('{'):])
    if 'error' in d: raise SystemExit(f'LỖI {m} {ep}: {json.dumps(d,ensure_ascii=False)}')
    return d
ADS=['120253088143560283','120253088146750283']; O,N='Lớp tối đa 35 người','Lớp khoảng 15 người'
st=json.loads(OUT.read_text()) if OUT.exists() else {}
if sys.argv[1:]==['hoan-tac']:
    for ad,x in st.items(): print(ad,call('POST',ad,{"creative":{"creative_id":x['old']}}))
    sys.exit()
for ad in ADS:
    if ad in st: print(ad,'đã sửa',st[ad]); continue
    a=call('GET',ad+'?fields=name,creative{id}'); old=a['creative']['id']
    c=call('GET',old+'?fields=object_story_spec,url_tags'); s=c['object_story_spec']; vd=s['video_data']
    assert vd['message'].count('35')==1 and O in vd['message'] and '35' not in vd['title']+vd['link_description'],ad
    vd['message']=vd['message'].replace(O,N)
    body={"name":"Cr_"+a['name']+"_15nguoi","object_story_spec":{"page_id":s['page_id'],"video_data":vd},"url_tags":c['url_tags']}
    print(a['name'],'thử:',call('POST','act_1165709932387415/adcreatives',{**body,"execution_options":["validate_only"]}))
    if sys.argv[1:]!=['chay']: continue
    new=call('POST','act_1165709932387415/adcreatives',body)['id']
    print(ad,call('POST',ad,{"creative":{"creative_id":new}}))
    st[ad]={'name':a['name'],'old':old,'new':new}; OUT.write_text(json.dumps(st,ensure_ascii=False,indent=1))
