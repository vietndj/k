import json, numpy as np, soundfile as sf, sys
S=sys.argv[1]
W=json.load(open(f"{S}/words.json"))
x,sr=sf.read(f"{S}/a48.wav"); mono=x.mean(1)
hop=int(sr*0.005); n=len(mono)//hop
rms=np.sqrt(np.convolve((mono[:n*hop].reshape(n,hop)**2).mean(1),np.ones(4)/4,'same'))
def snap(t,lo,hi):
    a=max(0,int((t+lo)/0.005)); b=min(n-1,int((t+hi)/0.005))
    if b<=a: return t
    return (a+int(np.argmin(rms[a:b+1])))*0.005
# ranges (src) chosen by editor
R=[(15.0,20.3),(23.7,27.35),(28.5,31.65),
   (35.9,42.05),(43.2,48.75),(49.35,52.05),
   (53.75,63.0),
   (65.75,73.35),(73.95,78.25),(78.95,85.55),(85.85,89.2),(89.75,92.15),(92.55,95.75),(96.4,100.05),
   (112.9,114.95),(116.9,117.85),(125.8,134.5),(141.8,142.75),
   (143.25,144.9),(148.3,150.25),(150.85,152.85),(154.7,163.15),(163.5,172.25),(172.6,175.55),(176.2,177.3),
   (177.75,179.75),(179.95,191.45),(191.7,193.8),
   (196.9,203.0)]
segs=[]
GAPMAX=0.55; KEEP=0.16
for a,b in R:
    ws=[w for w in W if w[0]>=a-0.05 and w[1]<=b+0.3]
    cuts=[]  # interior gaps to remove
    for p,q in zip(ws,ws[1:]):
        g=q[0]-p[1]
        if g>GAPMAX: cuts.append((p[1]+KEEP,q[0]-KEEP))
    pts=[a]
    for c0,c1 in cuts: pts+= [c0,c1]
    pts.append(b)
    for i in range(0,len(pts),2):
        s0,s1=pts[i],pts[i+1]
        s0=snap(s0,-0.06,0.03); s1=snap(s1,-0.03,0.08)
        if s1-s0>0.25: segs.append([round(s0,3),round(s1,3)])
# split long segments (>7s) at biggest inner word gap -> punch-in without audio cut
RAW=(53.0,63.5)
def split(seg):
    s0,s1=seg
    if s1-s0<=7.0 or (s0>=RAW[0] and s1<=RAW[1]): return [seg]
    ws=[w for w in W if w[0]>s0+2.5 and w[1]<s1-2.5]
    best=None
    for p,q in zip(ws,ws[1:]):
        g=q[0]-p[1]; m=abs((p[1]+q[0])/2-(s0+s1)/2)
        sc=g-0.02*m
        if best is None or sc>best[0]: best=(sc,round((p[1]+q[0])/2,3))
    if not best: return [seg]
    return split([s0,best[1]])+split([best[1],s1])
segs=[x for sg in segs for x in split(sg)]
# assign out times & zoom
t=0; out=[]; z_cycle=[1.0,1.12]; k=0
for s0,s1 in segs:
    out.append({"src0":s0,"src1":s1,"t0":round(t,3),"t1":round(t+s1-s0,3),"zoom":z_cycle[k%2]}); t+=s1-s0; k+=1
# word map to output time
wo=[]
for a,b,txt in W:
    for o in out:
        if a>=o["src0"]-0.08 and a<o["src1"]:
            off=o["t0"]-o["src0"]; wo.append([round(a+off,3),round(min(b,o["src1"])+off,3),txt,a]); break
json.dump({"segs":out,"words":wo,"total":round(t,3)},open(f"{S}/edl.json","w"),ensure_ascii=False,indent=0)
print("segments",len(out),"total",round(t,2))
for o in out: print(o["src0"],o["src1"],"->",o["t0"],o["zoom"])
