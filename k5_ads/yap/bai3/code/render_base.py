import json, subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
S=sys.argv[1]; F=sys.argv[2]; LUT=sys.argv[3]
d=json.load(open(f"{S}/edl.json")); ONLY=len(sys.argv)>4; os.makedirs(f"{S}/segv",exist_ok=True)
CHOT=[89.75,112.85,154.7]   # source starts of punch lines -> 1.25
for o in d["segs"]:
    if any(abs(o["src0"]-c)<0.3 for c in CHOT): o["zoom"]=1.25
json.dump(d,open(f"{S}/edl.json","w"),ensure_ascii=False,indent=0)
def job(i_o):
    i,o=i_o; z=o["zoom"]; cw=int(1728/z)//2*2; ch=int(3072/z)//2*2
    x=(1728-cw)//2; y=int((3072-ch)*(0.16 if z>1.2 else 0.30))//2*2
    dur=o["src1"]-o["src0"]; out=f"{S}/segv/{i:03d}.mov"
    vf=f"crop={cw}:{ch}:{x}:{y},scale=1080:1920:flags=lanczos,format=rgb48le,lut3d='{LUT}',format=yuv420p"
    cmd=["ffmpeg","-v","error","-y","-ss",f"{o['src0']:.3f}","-i",F,"-t",f"{dur:.3f}","-an","-vf",vf,
         "-r","60000/1001","-c:v","h264_videotoolbox","-b:v","45M","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709",out]
    subprocess.run(cmd,check=True); return i
with ThreadPoolExecutor(3) as ex:
    for i in ex.map(job,[(i,o) for i,o in enumerate(d["segs"]) if (not ONLY or o['zoom']>1.2)]): print(i,end=" ",flush=True)
with open(f"{S}/segv/list.txt","w") as f:
    for i in range(len(d["segs"])): f.write(f"file '{S}/segv/{i:03d}.mov'\n")
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",f"{S}/segv/list.txt","-c","copy",f"{S}/base.mov"],check=True)
print("\nOK")
