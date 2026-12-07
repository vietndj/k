#!/usr/bin/env python3
"""06/12 anh Việt duyệt: bật B1+B2 (100k mỗi nhóm), hạ nhóm A 400k->200k, tắt 2 video cũ trong A. Tổng giữ 400k/ngày.
Hoàn tác: python3 bat_dot1_0612.py hoan-tac"""
import json,sys
exec(open('dang_dot1_0612.py').read().split("tg=call(")[0])
A=S['keep_winner_adset']['adset_id']; old=S['keep_winner_adset']['pause_starved_video_ad_ids_when_launching_wave1']
new=[(st[k]['adset_id'],st[k]['ad_id']) for k in ('B1','B2')]
undo=len(sys.argv)>1 and sys.argv[1]=='hoan-tac'
if undo:
    for a,d in new: call('POST',a,{"status":"PAUSED"})
    for d in old: call('POST',d,{"status":"ACTIVE"})
    call('POST',A,{"daily_budget":"400000"})
else:
    call('POST',A,{"daily_budget":"200000"})            # hạ trước để tổng không vượt 400k
    for a,d in new: call('POST',d,{"status":"ACTIVE"}); call('POST',a,{"status":"ACTIVE"})
    for d in old: call('POST',d,{"status":"PAUSED"})
tot=0
for x in call('GET',S['campaign_id']+'/adsets?fields=name,effective_status,daily_budget')['data']:
    print(x['name'],x['effective_status'],x['daily_budget'])
    if x['effective_status']!='PAUSED': tot+=int(x['daily_budget'])
print('TỔNG ngân sách ngày đang mở:',tot)
for x in call('GET',S['campaign_id']+'/ads?fields=name,effective_status,adset_id&limit=60')['data']:
    if x['effective_status']!='PAUSED' and x['adset_id']!='120252834512500283': print(' ',x['name'],x['effective_status'])
