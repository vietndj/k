import numpy as np, soundfile as sf, scipy.signal as ss, sys
x,sr=sf.read('a48.wav'); m=x.mean(1)
b,a=ss.butter(4,[250/(sr/2),3500/(sr/2)],'band'); v=ss.filtfilt(b,a,m)
hop=int(sr*0.02); n=len(v)//hop
e=20*np.log10(np.sqrt((v[:n*hop].reshape(n,hop)**2).mean(1))+1e-9)
np.save('tmp/vad_db.npy',e)
def show(a,b):
    i0,i1=int(a/0.02),int(b/0.02); seg=e[i0:i1]
    print(a,b,'p10',round(np.percentile(e,10),1),'p50',round(np.percentile(e,50),1))
    s=''.join(' ' if d<-46 else '.' if d<-40 else ':' if d<-34 else '#' for d in seg)
    for k in range(0,len(s),100): print(f"{a+k*0.02:7.2f} |{s[k:k+100]}|")
for r in sys.argv[1:]:
    a,b=map(float,r.split('-')); show(a,b)
