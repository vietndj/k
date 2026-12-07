import json
def install(C, S):
    old=json.load(open(f"{S}/edl_old.json"))["segs"]; new=json.load(open(f"{S}/edl.json"))["segs"]
    def f(t):
        for o,n in zip(old,new):
            if o["t0"]<=t<o["t1"]: return round(n["t0"]+(t-o["t0"]),3)
        return round(t+(new[-1]["t1"]-old[-1]["t1"]),3)
    C.RAW_OFF=(f(C.RAW_OFF[0]),f(C.RAW_OFF[1]))
    C.END_EXTRA=[(f(a),f(b),t) for a,b,t in C.END_EXTRA]
    C.CHAPTERS=[(f(a),f(b),x,p) for a,b,x,p in C.CHAPTERS]
    C.STAMPS=[(f(a),f(b),x,k,s) for a,b,x,k,s in C.STAMPS]
    C.STICKERS=[(f(t),x,p,r,c) for t,x,p,r,c in C.STICKERS]; C.STICKER_OFF=C.RAW_OFF[0]
    C.SAYDO=[(f(t),k,v) for t,k,v in C.SAYDO]; C.SAYDO_END=f(C.SAYDO_END)
    C.CHECKS=[(f(t),x) for t,x in C.CHECKS]; C.CHECKS_END=f(C.CHECKS_END)
    C.LOOKS=[(f(t),x) for t,x in C.LOOKS]; C.LOOKS_HEAD=(f(C.LOOKS_HEAD[0]),C.LOOKS_HEAD[1])
    C.LOOKS_BUDAP=f(C.LOOKS_BUDAP); C.LOOKS_STRIKE=f(C.LOOKS_STRIKE); C.LOOKS_END=f(C.LOOKS_END)
    C.STAIRS=[(f(t),x) for t,x in C.STAIRS]; C.STAIRS_HEAD=(f(C.STAIRS_HEAD[0]),C.STAIRS_HEAD[1]); C.STAIRS_END=f(C.STAIRS_END)
    C.ENDQ=(f(C.ENDQ[0]),)+C.ENDQ[1:]
