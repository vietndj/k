// Khung bản đồ nhớ dùng chung. Trang chỉ cần: <script src="/bando/khung.js" data-ten="k5"></script>
// Nội dung nằm ở /api/ban-do/<ten> (KV), dự phòng /bando/<ten>.json. Khung không chứa chữ của bản đồ.
(function(){
let TEN=document.currentScript.dataset.ten;
document.body.insertAdjacentHTML('afterbegin',`
<div id="stage"><div id="world"><svg id="edges" width="10" height="10"></svg></div></div>
<div id="bar"><div class="brand"><span id="bt"></span><small id="bs"></small></div><div id="more"><div id="lw"><button class="btn" id="lbtn" title="Xem bản đồ theo một người cụ thể">👤 Người mẫu ▾</button><div id="lenses"></div></div><div class="sp"></div>
 <button class="btn" id="bDuong" title="Ẩn / hiện đường trình bày 15 phút">〰 Đường trình bày</button>
 <button class="btn hm" id="bAll" title="Phím 0">⤢ Toàn cảnh</button><button class="btn" id="bEdit" title="Sửa bản đồ">✎ Sửa</button></div><button class="btn" id="bMore" aria-label="Thêm nút">⋯</button><button class="btn pri" id="bPlay" title="Phím →">▶ Trình chiếu</button></div>
<nav id="muc"></nav><button id="bMuc">☰ Mục lục</button>
<div id="mix"></div>
<aside id="panel"><button class="x" id="px">×</button><div id="pc"></div></aside>
<div id="cap"><i id="capp"></i><b id="capn"></b><span id="capt"></span><button id="capPrev" aria-label="Lùi">←</button><button id="capNext" aria-label="Tới">→</button><button id="capEnd" aria-label="Thoát trình chiếu">✕</button></div>
<div id="help">→ ← trình chiếu · 0 toàn cảnh · bấm ô để bay tới</div>
<div id="ebar"><button id="eAdd">+ Ô</button><button id="eLink">Nối</button><button id="eDel">Xoá ô</button><button id="eUndo">↶ Hoàn tác</button><button id="eHist">Lịch sử</button><button id="eSave" class="pri">Lưu</button><button id="eExit">Xong</button><span class="st" id="eSt"></span></div>
<div id="modal"><div class="box" id="mb"></div></div>`);
const $=id=>document.getElementById(id);
const world=$('world'),svg=$('edges'),stage=$('stage'),panel=$('panel'),pc=$('pc'),lb=$('lenses'),mix=$('mix'),cap=$('cap');
const NS='http://www.w3.org/2000/svg';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let DUONG=false,dEl=[],lodNow='';
let D=null,byId={},el={},eEl=[],cur=null,lens='all',ti=-1,EDIT=false,dirty=false,linkFrom=null,undo=[];
let cam={x:0,y:0,w:4000};

// ================= DANH SÁCH VIDEO (ô có trường ds: [[link, câu, ngày, giây, mã kênh]…]; tên và màu kênh ở D.kenh) =================
const kn=k=>(D.kenh||{})[k]||{ten:k,mau:'#5d6577'};
const demDs=L=>Object.keys(D.kenh||{}).map(k=>[k,L.filter(v=>v[4]===k).length]).filter(x=>x[1]);
const dai=g=>g>=60?Math.floor(g/60)+' phút'+(g%60?' '+g%60:''):g+' giây';
function veDs(o){const co=demDs(o.ds);
 return `<div class="ds"><div class="dst"><button data-k="" class="on">Tất cả ${o.ds.length}</button>${co.length>1?co.map(([k,n])=>`<button data-k="${k}" style="--m:${kn(k).mau}">${esc(kn(k).ten)} ${n}</button>`).join(''):''}</div>`+
  o.ds.map(([u,t,ng,g,k])=>`<a href="${esc(u)}" target="_blank" rel="noopener" data-k="${k}" style="--m:${kn(k).mau}"><i>${esc(kn(k).ten)}</i><b>${esc(t)} ↗</b><small>${esc([ng,g?dai(g):''].filter(Boolean).join(' · '))}</small></a>`).join('')+'</div>';}

// ================= ĐIỆN THOẠI =================
// dt = màn hẹp, hoặc máy cảm ứng xoay ngang. Máy tính giữ nguyên cách cũ.
const mqDT=matchMedia('(max-width:760px),(max-height:500px) and (pointer:coarse)');
let DT=false;
function setDT(){DT=mqDT.matches&&!document.body.classList.contains('poster');document.body.classList.toggle('dt',DT);}
{const m=document.querySelector('meta[name=viewport]');if(m&&!/viewport-fit/.test(m.content))m.content+=',viewport-fit=cover';}
setDT();
// Khoảng màn hình bị thanh trên / bảng dưới che, để ô luôn nằm giữa phần còn nhìn thấy
const hTren=()=>ti>=0?10:$('bar').offsetHeight+16;
function hDuoi(){if(ti>=0)return cap.offsetHeight+14;let h=0;if(EDIT)h+=$('ebar').offsetHeight;if(panel.classList.contains('show'))return h+panel.offsetHeight+16;return h||64;}
function vuaO(id){const o=byId[id],h=el[id],c=document.body.classList,cu=[c.contains('far'),c.contains('near'),c.contains('xa')];
 c.remove('far','xa');c.add('near');const w=h.offsetWidth,hh=h.offsetHeight+30;c.toggle('far',cu[0]);c.toggle('near',cu[1]);c.toggle('xa',cu[2]);
 const ben=vh()<=500&&ti<0&&panel.classList.contains('show')?panel.offsetWidth:0; // xoay ngang: bảng nằm bên phải
 const t=hTren(),b=ben?(EDIT?$('ebar').offsetHeight:0):hDuoi(),k=Math.max(.3,Math.min((vw()-ben)*.9/w,(vh()-t-b-24)/hh,1.3));return {x:o.x+ben/2/k,y:o.y+(b-t)/2/k,w:vw()/k};}
function nha(){const z=D.o.filter(o=>o.loai==='khoi'||o.loai==='giua');if(!DT||z.length<3)return fitAll();
 const [x0,x1,y0,y1]=bounds(z),t=hTren(),b=64,k=Math.min((vw()-124)/Math.max(1,x1-x0),(vh()-t-b-90)/Math.max(1,y1-y0));
 return {x:(x0+x1)/2,y:(y0+y1)/2+(b-t)/2/k,w:vw()/k};}
// Mục lục: màn dọc không đủ chỗ cho cả bản đồ, nên mở bằng bảng khối chữ to; chạm khối nào bay tới khối đó
let zsTran=3;
function buildMuc(){const m=$('muc'),z=D.o.filter(o=>o.loai==='khoi'),g=byId.giua;m.innerHTML='';
 const nut=(cls,html,fn)=>{const b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;m.appendChild(b);return b;};
 if(g)nut('mg',`<b>${esc(g.t)}</b>${g.s?`<span>${esc(g.s)}</span>`:''}`,()=>select('giua',true));
 z.forEach(o=>{const n=D.o.filter(x=>x.khoi===o.khoi&&x.loai!=='khoi').length;nut('mk',`${o.hoi?`<span>${esc(o.hoi)}</span>`:''}<b>${esc(o.t)}</b>${n?`<i>${n} ô</i>`:''}`,()=>select(o.id,true)).style.setProperty('--c',colOf(o));});
 nut('mb','⤢ Xem cả bản đồ',()=>{mucLuc(false);fly(nha());});
 zsTran=3;const q=z.concat(g||[]);q.forEach((a,i)=>q.slice(i+1).forEach(b=>{zsTran=Math.min(zsTran,Math.max(Math.abs(a.x-b.x)/700,Math.abs(a.y-b.y)/360));}));}
function mucLuc(mo){document.body.classList.toggle('muc',!!mo&&DT&&D.o.filter(o=>o.loai==='khoi').length>1);}

// ================= DỰNG =================
const colOf=o=>o.loai==='giua'?'#1f2a44':(D.mau[o.khoi]||'#5d6577');
function build(){
 world.querySelectorAll('.n').forEach(n=>n.remove());svg.innerHTML='';byId={};el={};eEl=[];
 D.o.forEach(o=>byId[o.id]=o);
 for(const o of D.o){
  const d=document.createElement('div');
  d.className='n'+(o.loai==='khoi'?' zone':'')+(o.loai==='giua'?' hub':'')+(o.loai==='cong'?' cong':'')+(o.de_xuat?' prop':'');
  d.style.left=o.x+'px';d.style.top=o.y+'px';d.style.setProperty('--c',colOf(o));d.dataset.id=o.id;
  const k=o.loai==='khoi'?o.hoi:o.k||o.nhan;
  d.innerHTML=`<span class="idc">${esc(o.id)}</span>`+(k!=null&&k!==''||EDIT?`<div class="k" data-f="${o.loai==='khoi'?'hoi':(o.k!=null?'k':'nhan')}">${esc(k)}</div>`:'')+
   `<div class="t" data-f="t">${esc(o.t)}</div>`+(o.s||EDIT?`<div class="s" data-f="s">${esc(o.s)}</div>`:'')+
   ((o.anh||[]).length?`<div class="anh a${o.anh.length}">${o.anh.map(u=>`<img src="${esc(u)}" alt="" loading="lazy" draggable="false" onerror="this.remove()">`).join('')}</div>`:'')+
   (o.d?`<div class="d" data-f="d">${esc(o.d)}</div>`:'')+
   (o.u?`<a class="go" href="${esc(o.u)}" target="${o.u.startsWith('/')?'_self':'_blank'}" rel="noopener">Mở ↗</a>`:'')+
   (o.u2?`<a class="go2" href="${esc(o.u2)}" target="_blank" rel="noopener">${esc(o.u2t||'Mở thêm')} ↗</a>`:'')+
   (o.ls||[]).map(([u,t])=>` <a class="go2" href="${esc(u)}" target="${u.startsWith('/')?'_self':'_blank'}" rel="noopener">${esc(t||'Mở thêm')} ↗</a>`).join('')+
   (o.ds?`<div class="dsc">${demDs(o.ds).map(([k,n])=>`<span style="--m:${kn(k).mau}">${n} ${esc(kn(k).ten)}</span>`).join('')}</div><button class="dsb" type="button">▶ Xem ${o.ds.length} video</button>`:'')+
   (o.loai==='khoi'&&(o.sang||EDIT)?`<div class="sang" data-f="sang">${esc(o.sang)}</div>`:'')+`<div class="note"></div>`;
  d.addEventListener('click',ev=>{if(ev.target.closest('a'))return;if(moved)return;
   if(EDIT&&linkFrom!==null){finishLink(o.id);return;}
   if(ev.target.closest('.sang')&&!EDIT&&o.tiep&&byId[o.tiep]){select(o.tiep,true);return;}
   if(EDIT&&ev.target.closest('[contenteditable]')){if(cur!==o.id)select(o.id,false);return;}
   select(o.id,true);});
  world.appendChild(d);el[o.id]=d;}
 const E=[];
 for(const o of D.o){
  if(o.loai==='khoi'&&byId.giua)E.push(['giua',o.id,'','tree']);
  else if(o.cha&&byId[o.cha])E.push([o.cha,o.id,'','tree']);
  else if(o.khoi&&o.loai!=='khoi'){const z=D.o.find(x=>x.loai==='khoi'&&x.khoi===o.khoi);if(z)E.push([z.id,o.id,'','tree']);}
  if(o.loai==='khoi'&&o.tiep&&byId[o.tiep])E.push([o.id,o.tiep,o.sang||'','chain']);}
 D.noi.forEach((x,i)=>{if(byId[x[0]]&&byId[x[1]])E.push([x[0],x[1],x[2]||'','x',i]);});
 E.forEach(([a,b,lab,kind,i])=>{const p=document.createElementNS(NS,'path');p.setAttribute('class','e '+kind);svg.appendChild(p);
  let t=null;if(lab){t=document.createElementNS(NS,'text');t.setAttribute('class','el'+(kind==='chain'?' chain':''));t.textContent=lab;}
  eEl.push({a,b,p,t,kind,i,tree:kind==='tree'});});
 eEl.forEach(e=>e.t&&svg.appendChild(e.t));
 buildDuong();buildMuc();
 layoutEdges();
 if(EDIT)makeEditable();
 setLens(lens,false);
 if(cur&&byId[cur])el[cur].classList.add('sel');else cur=null;}
function layoutEdges(){eEl.forEach(e=>{const A=byId[e.a],B=byId[e.b];const mx=(A.x+B.x)/2,my=(A.y+B.y)/2,dx=B.x-A.x,dy=B.y-A.y;
 const bend=e.kind==='tree'?0.08:e.kind==='chain'?0.12:0.18;const cx=mx-dy*bend,cy=my+dx*bend;
 e.p.setAttribute('d',`M${A.x},${A.y} Q${cx},${cy} ${B.x},${B.y}`);if(e.t){e.t.setAttribute('x',(mx+cx)/2);e.t.setAttribute('y',(my+cy)/2+6);}});layoutDuong();}

// ================= ĐƯỜNG TRÌNH BÀY =================
const DMAU=['#e4572e','#2e86ab','#e09f1f','#3bb273','#7768ae','#d1495b','#00a6a6','#ef8354','#4c6085','#c2185b','#558b2f','#8d6e63'];
function dList(){return (D.duong||[]).filter(x=>byId[x[0]]&&byId[x[1]]);}
function buildDuong(){dEl=[];const L=dList();if(!L.length){showDuong();return;}
 const g=document.createElementNS(NS,'g');g.id='dg';const defs=document.createElementNS(NS,'defs');g.appendChild(defs);let n=0;
 L.forEach((x,i)=>{const c=DMAU[i%DMAU.length],phu=!!x[3];if(!phu)n++;
  const m=document.createElementNS(NS,'marker');m.id='dm'+i;m.setAttribute('viewBox','0 0 10 10');m.setAttribute('refX','8');m.setAttribute('refY','5');
  m.setAttribute('markerWidth','4.2');m.setAttribute('markerHeight','4.2');m.setAttribute('orient','auto-start-reverse');
  m.innerHTML=`<path d="M0,0 L10,5 L0,10 z" fill="${c}"/>`;defs.appendChild(m);
  const p=document.createElementNS(NS,'path');p.setAttribute('class','dw'+(phu?' phu':''));p.style.stroke=c;p.setAttribute('marker-end',`url(#dm${i})`);
  const t=document.createElementNS(NS,'text');t.setAttribute('class','dl'+(phu?' phu':''));t.style.fill=c;t.textContent=(phu?'↳ ':n+'. ')+x[2];
  g.appendChild(p);dEl.push({a:x[0],b:x[1],p,t,phu,n:phu?0:n});});
 dEl.forEach(e=>g.appendChild(e.t));svg.appendChild(g);showDuong();}
function clip(A,B,o){const h=el[o.id];const w=(h?h.offsetWidth:340)/2+18,hh=(h?h.offsetHeight:160)/2+18;const dx=B.x-A.x,dy=B.y-A.y;
 const t=Math.min(dx?w/Math.abs(dx):1e9,dy?hh/Math.abs(dy):1e9);return t>=1?{x:A.x,y:A.y}:{x:A.x+dx*t,y:A.y+dy*t};}
function layoutDuong(){dEl.forEach(e=>{const A=byId[e.a],B=byId[e.b];const P=clip(A,B,A),Q=clip(B,A,B);
 const mx=(P.x+Q.x)/2,my=(P.y+Q.y)/2,dx=Q.x-P.x,dy=Q.y-P.y,bend=e.phu?-0.16:0.1,cx=mx-dy*bend,cy=my+dx*bend;
 e.p.setAttribute('d',`M${P.x},${P.y} Q${cx},${cy} ${Q.x},${Q.y}`);e.t.setAttribute('x',(mx+cx)/2);e.t.setAttribute('y',(my+cy)/2-12);});}
function showDuong(){const has=dList().length>0;$('bDuong').style.display=has?'':'none';const on=DUONG&&has;
 document.body.classList.toggle('duong',on);$('bDuong').classList.toggle('on',on);}
function curSeg(i){dEl.forEach(e=>{const h=i!=null&&e===i;e.p.classList.toggle('cur',h);e.t.classList.toggle('cur',h);});}
$('bDuong').onclick=()=>{DUONG=!DUONG;try{localStorage.setItem('bd_duong',DUONG?'1':'0');}catch(e){}if(ti>=0)endTour();showDuong();curSeg(null);
 if(DUONG){const L=dList();if(L.length){const ps=[...new Set(L.flatMap(x=>[x[0],x[1]]))].map(i=>byId[i]);const [x0,x1,y0,y1]=bounds(ps);fly({x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(x1-x0+700,(y1-y0+600)*vw()/vh())});}}};

// ================= CAMERA =================
const vw=()=>stage.clientWidth,vh=()=>stage.clientHeight;
function apply(){const k=vw()/cam.w;world.style.transform=`translate(${vw()/2-cam.x*k}px,${vh()/2-cam.y*k}px) scale(${k})`;
 const b=document.body;const lod=k<0.42?'far':k<(DT?0.8:1.2)?'mid':'near';
 if(!b.classList.contains('poster')){b.classList.toggle('far',lod==='far');b.classList.toggle('near',lod==='near');
  const xa=DT&&k<0.24;b.classList.toggle('xa',xa);if(xa){world.style.setProperty('--zs',Math.min(zsTran,104/(560*k)));world.style.setProperty('--hs',Math.min(zsTran,122/(680*k)));}}
 if(lod!==lodNow){lodNow=lod;if(dEl.length)requestAnimationFrame(layoutDuong);}}
function bounds(list){const xs=list.map(o=>o.x),ys=list.map(o=>o.y);return [Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)];}
function fitAll(){const [x0,x1,y0,y1]=bounds(D.o);const W=x1-x0+520,H=y1-y0+520;return {x:(x0+x1)/2,y:(y0+y1)/2-30,w:Math.max(W,H*vw()/vh())};}
let anim=null;
function fly(to,dur){cancelAnimationFrame(anim);const f=interpZoom([cam.x,cam.y,cam.w],[to.x,to.y,to.w]);
 const T=matchMedia('(prefers-reduced-motion:reduce)').matches?60:dur||Math.min(2200,Math.max(650,f.d*0.85));const t0=performance.now();
 const step=n=>{let t=Math.min(1,(n-t0)/T);t=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;const r=f(t);cam={x:r[0],y:r[1],w:r[2]};apply();if(t<1)anim=requestAnimationFrame(step);else delete document.body.dataset.bay;};document.body.dataset.bay=1;
 anim=requestAnimationFrame(step);}
function interpZoom(p0,p1){const rho=1.42,r2=rho*rho,r4=r2*r2;const [x0,y0,w0]=p0,[x1,y1,w1]=p1;const dx=x1-x0,dy=y1-y0,d2=dx*dx+dy*dy;let i,S;
 if(d2<1e-6){S=Math.log(w1/w0)/rho;i=t=>[x0+t*dx,y0+t*dy,w0*Math.exp(rho*t*S)];}
 else{const d1=Math.sqrt(d2),b0=(w1*w1-w0*w0+r4*d2)/(2*w0*r2*d1),b1=(w1*w1-w0*w0-r4*d2)/(2*w1*r2*d1),
  q0=Math.log(Math.sqrt(b0*b0+1)-b0),q1=Math.log(Math.sqrt(b1*b1+1)-b1);S=(q1-q0)/rho;
  i=t=>{const s=t*S,c0=Math.cosh(q0),u=w0/(r2*d1)*(c0*Math.tanh(rho*s+q0)-Math.sinh(q0));return [x0+u*dx,y0+u*dy,w0*c0/Math.cosh(rho*s+q0)];};}
 i.d=Math.abs(S)*1000*rho/Math.SQRT2||600;return i;}
function zoneView(z){const ps=D.o.filter(o=>o.khoi===z);const [a,b,c,d]=bounds(ps);const x0=a-260,x1=b+260,y0=c-220,y1=d+240;
 return {x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(x1-x0,(y1-y0)*vw()/vh())*1.05};}
function focusOf(id){const o=byId[id];if(DT)return vuaO(id);if(o.loai==='giua')return {x:o.x,y:o.y+40,w:2000};if(o.loai==='khoi')return zoneView(o.khoi);
 const narrow=vw()<760;return {x:o.x+(narrow?0:260),y:o.y+(narrow?160:0),w:narrow?620:Math.max(1500,1800*vw()/1440)};}

// ================= KÉO / ZOOM =================
let drag=null,moved=false,ndrag=null;const pts=new Map();let pinch=null,vuot=null,vuotLuc=0;
stage.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;cancelAnimationFrame(anim);delete document.body.dataset.bay;
 const n=e.target.closest('.n');
 if(DT&&ti>=0&&pts.size===1){vuot={x:e.clientX,y:e.clientY};return;}
 if(EDIT&&n&&(!DT||n.dataset.id===cur)&&pts.size===1&&!e.target.closest('[contenteditable],a')){const o=byId[n.dataset.id];ndrag={id:o.id,x:e.clientX,y:e.clientY,ox:o.x,oy:o.y,snap:false};return;}
 if(pts.size===1)drag={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y};
 if(pts.size===2){ndrag=null;vuot=null;const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),w:cam.w,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,cx:cam.x,cy:cam.y};drag=null;}});
addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(ndrag){const k=vw()/cam.w,dx=e.clientX-ndrag.x,dy=e.clientY-ndrag.y;if(Math.abs(dx)+Math.abs(dy)>5){if(!ndrag.snap){snapshot();ndrag.snap=true;}moved=true;}
  if(!moved)return;const o=byId[ndrag.id];o.x=Math.round(ndrag.ox+dx/k);o.y=Math.round(ndrag.oy+dy/k);el[o.id].style.left=o.x+'px';el[o.id].style.top=o.y+'px';layoutEdges();markDirty();return;}
 if(pinch&&pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const k0=vw()/pinch.w;
  const wx=pinch.cx+(pinch.mx-vw()/2)/k0,wy=pinch.cy+(pinch.my-vh()/2)/k0;const nw=clampW(pinch.w*pinch.d/d),k=vw()/nw;
  const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;cam={x:wx-(mx-vw()/2)/k,y:wy-(my-vh()/2)/k,w:nw};moved=true;apply();return;}
 if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5){moved=true;stage.classList.add('drag');}
  const k=vw()/cam.w;cam.x=drag.cx-dx/k;cam.y=drag.cy-dy/k;apply();}});
const up=e=>{if(vuot&&e.type==='pointerup'&&pts.has(e.pointerId)){const dx=e.clientX-vuot.x,dy=e.clientY-vuot.y;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){vuotLuc=performance.now();tour(ti+(dx<0?1:-1));}}
 vuot=null;pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(pts.size===0){drag=null;ndrag=null;stage.classList.remove('drag');setTimeout(()=>moved=false,0);}};
// Đang trình chiếu trên điện thoại: chạm nửa phải = tới, chạm mép trái = lùi, vuốt cũng được; link trên ô vẫn bấm được
stage.addEventListener('click',e=>{if(!DT||ti<0||e.target.closest('a'))return;e.stopPropagation();
 if(moved||performance.now()-vuotLuc<350)return;tour(ti+(e.clientX<vw()*.3?-1:1));},true);
addEventListener('pointerup',up);addEventListener('pointercancel',up);
const clampW=w=>Math.min(12000,Math.max(300,w));
stage.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(anim);const k=vw()/cam.w;
 const wx=cam.x+(e.clientX-vw()/2)/k,wy=cam.y+(e.clientY-vh()/2)/k;const f=Math.exp((e.ctrlKey?e.deltaY*2.2:e.deltaY)*0.0016);
 const nw=clampW(cam.w*f),nk=vw()/nw;cam={x:wx-(e.clientX-vw()/2)/nk,y:wy-(e.clientY-vh()/2)/nk,w:nw};apply();},{passive:false});

// ================= CHỌN Ô + BẢNG =================
function neighbors(id){return eEl.filter(e=>e.kind!=='tree'&&(e.a===id||e.b===id)).map(e=>({id:e.a===id?e.b:e.a,lab:e.t?e.t.textContent:'',out:e.a===id,i:e.i,kind:e.kind}));}
function select(id,flyTo){mucLuc(false);if(cur&&el[cur])el[cur].classList.remove('sel');cur=id;el[id].classList.add('sel');
 EDIT?renderForm(id):renderInfo(id);panel.classList.add('show');document.body.classList.add('mobang');panel.scrollTop=0;hot(id);
 if(flyTo)fly(focusOf(id));history.replaceState(null,'',location.search+`#${lens!=='all'?'l='+lens+'&':''}n=${id}`);}
function renderInfo(id){const o=byId[id],c=colOf(o),nb=neighbors(id),L=D.lang_kinh||{};const note=L[lens]&&L[lens].note&&L[lens].note[id];
 const kids=o.loai==='khoi'?D.o.filter(x=>x.khoi===o.khoi&&x.loai!=='khoi'&&!(x.cha&&byId[x.cha])):D.o.filter(x=>x.cha===id);
 pc.innerHTML=`<div class="k" style="color:${c}">${esc(o.loai==='khoi'?o.hoi:o.k||o.nhan||'')}</div><h3>${esc(o.t)}</h3>`+((o.anh||[]).length?`<div class="anh a${o.anh.length}">${o.anh.map(u=>`<img src="${esc(u)}" alt="" onerror="this.remove()">`).join('')}</div>`:'')+(o.s?`<p>${esc(o.s)}</p>`:'')+(o.d?`<p>${esc(o.d)}</p>`:'')+
  (note?`<p class="note"><b>${esc(L[lens].n)}:</b> ${esc(note)}</p>`:'')+(o.de_xuat?`<p class="note">Phần này là đề xuất, chưa có trong giáo án.</p>`:'')+
  (o.u?`<a class="open" href="${esc(o.u)}" target="${o.u.startsWith('/')?'_self':'_blank'}" rel="noopener">Mở ↗</a>`:'')+
  (o.u2?` <a class="open" href="${esc(o.u2)}" target="_blank" rel="noopener">${esc(o.u2t||'Mở thêm')} ↗</a>`:'')+
  (o.ls||[]).map(([u,t])=>` <a class="open" href="${esc(u)}" target="${u.startsWith('/')?'_self':'_blank'}" rel="noopener">${esc(t||'Mở thêm')} ↗</a>`).join('')+
  (o.ds?veDs(o):'')+
  (o.sang&&o.tiep&&byId[o.tiep]?`<p><b>Câu hỏi tiếp theo</b></p><ul><li data-id="${o.tiep}"><b>→ ${esc(o.sang)}</b></li></ul>`:'')+
  (kids.length?`<p><b>${o.loai==='khoi'?'Trong khối này':'Rẽ tiếp'}</b></p><ul>${kids.map(x=>`<li data-id="${x.id}">${esc(x.t)}</li>`).join('')}</ul>`:'')+
  (nb.filter(x=>x.kind==='x').length?`<p><b>Nối với</b></p><ul>${nb.filter(x=>x.kind==='x').map(x=>`<li data-id="${x.id}"><b>${x.out?'→':'←'} ${esc(x.lab)}</b><br>${esc(byId[x.id].t)}</li>`).join('')}</ul>`:'');
 pc.querySelectorAll('.dst button').forEach(b=>b.onclick=()=>{pc.querySelectorAll('.dst button').forEach(x=>x.classList.toggle('on',x===b));pc.querySelectorAll('.ds>a').forEach(a=>a.hidden=!!b.dataset.k&&a.dataset.k!==b.dataset.k);});
 pc.querySelectorAll('li').forEach(li=>li.onclick=()=>select(li.dataset.id,true));}
function hot(id){eEl.forEach(e=>{const h=id&&e.kind==='x'&&(e.a===id||e.b===id);e.p.classList.toggle('hot',!!h||lensEdge(e));e.t&&e.t.classList.toggle('hot',!!h||lensEdge(e));});}
function lensEdge(e){const L=D.lang_kinh||{};if(lens==='all'||!L[lens])return false;const p=L[lens].path;return e.kind==='x'&&p.includes(e.a)&&p.includes(e.b);}
$('px').onclick=()=>{dongBang();if(cur&&el[cur])el[cur].classList.remove('sel');cur=null;hot(null);};

function dongBang(){panel.classList.remove('show');document.body.classList.remove('mobang');}
// Kéo mép trên của bảng xuống để đóng
{let y0=null;panel.addEventListener('pointerdown',e=>{y0=DT&&e.clientY-panel.getBoundingClientRect().top<44&&!e.target.closest('button,input,textarea,a')?e.clientY:null;if(y0!==null)panel.setPointerCapture(e.pointerId);});
 panel.addEventListener('pointermove',e=>{if(y0!==null)panel.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`;});
 const tha=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;panel.style.transform='';if(e.type==='pointerup'&&d>70)$('px').click();};
 panel.addEventListener('pointerup',tha);panel.addEventListener('pointercancel',tha);}

// ================= LĂNG KÍNH =================
function buildLenses(){lb.innerHTML='';const L=D.lang_kinh||{};const ks=Object.keys(L);$('lw').style.display=ks.length>1?'':'none';
 ks.forEach(k=>{const b=document.createElement('button');b.textContent=L[k].n;b.dataset.k=k;b.onclick=()=>{$('lw').classList.remove('open');setLens(k,true);};lb.appendChild(b);});}
$('bMore').onclick=e=>{e.stopPropagation();$('more').classList.toggle('open');};
addEventListener('click',e=>{if(!e.target.closest('#lbtn,#bMore'))$('more').classList.remove('open');});
mix.onclick=()=>{if(DT)mix.classList.remove('show');};
$('lbtn').onclick=e=>{e.stopPropagation();$('lw').classList.toggle('open');};
addEventListener('pointerdown',e=>{if(!e.target.closest('#lw'))$('lw').classList.remove('open');});
function setLens(k,flyTo){const L=D.lang_kinh||{};if(!L[k])k='all';lens=k;lb.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 $('lbtn').textContent=(k==='all'?'👤 Người mẫu':'👤 '+L[k].n)+' ▾';$('lbtn').classList.toggle('on',k!=='all');
 const l=L[k]||{};const on=k!=='all'&&l.path;document.body.classList.toggle('dim',!!on);
 for(const o of D.o){const v=!on||l.path.includes(o.id)||o.loai==='giua'||(o.loai==='khoi'&&l.path.some(p=>byId[p]&&byId[p].khoi===o.khoi));
  el[o.id].classList.toggle('on',v);const n=l.note&&l.note[o.id];el[o.id].classList.toggle('lensed',!!n);el[o.id].querySelector('.note').textContent=n||'';}
 if(!on){mix.classList.remove('show');}else{const [a,b,c]=l.mix,ng=D.ba_ngan||[];
  mix.innerHTML=`<h4>${esc(l.n)}</h4><p style="margin:0 0 8px">${esc(l.who)}</p><div class="bar">${[a,b,c].map((v,i)=>`<div style="width:${v}%;background:${ng[i]?D.mau[ng[i].khoi]||ng[i].mau:'#888'}">${v}%</div>`).join('')}</div>`+
   `<p>${ng.map((g,i)=>`${esc(g.ten)} ${[a,b,c][i]}%`).join(' · ')}. ${esc(l.why)}</p><p style="font-size:12px">Tỉ lệ là đề xuất để bắt đầu; xem số thật sau 4 tuần rồi chỉnh.</p>`;
  mix.classList.add('show');}
 hot(cur);
 if(flyTo&&on){const ps=l.path.filter(p=>byId[p]).map(p=>byId[p]);const [x0,x1,y0,y1]=bounds(ps);fly({x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(x1-x0+600,(y1-y0+520)*vw()/vh())});}
 if(flyTo&&!on)fly(nha());}

// ================= TRÌNH CHIẾU =================
function steps(){if(DUONG&&dList().length){const M=dEl.filter(e=>!e.phu);if(M.length)return [[M[0].a,D.duong_mo||byId[M[0].a].t,null],...M.map(e=>[e.b,e.n+'. '+e.t.textContent.replace(/^\d+\. /,'')+' → '+byId[e.b].t,e])];}
 return (D.trinh_chieu||[]).filter(t=>byId[t[0]]);}
function tour(i){const T=steps();if(i<0)i=0;if(i>=T.length){endTour();return;}ti=i;mucLuc(false);const [id,txt,seg]=T[i];curSeg(seg||null);
 $('capn').textContent=`${i+1}/${T.length}`;$('capt').textContent=txt;cap.classList.add('show');document.body.classList.add('chieu');$('capp').style.width=(i+1)/T.length*100+'%';
 dongBang();mix.classList.remove('show');if(cur&&el[cur])el[cur].classList.remove('sel');cur=id;el[id].classList.add('sel');hot(id);
 const o=byId[id];if(DT){fly(vuaO(id),ti?Math.min(900,650):700);return;}
 fly(o.loai==='khoi'?zoneView(o.khoi):o.loai==='giua'?focusOf(id):{x:o.x,y:o.y+40,w:Math.max(1250,1500*vw()/1440)});}
function endTour(){ti=-1;mucLuc(true);document.body.classList.remove('chieu');curSeg(null);cap.classList.remove('show');fly(nha());}
$('bPlay').onclick=()=>tour(ti+1);$('capNext').onclick=()=>tour(ti+1);$('capPrev').onclick=()=>tour(ti-1);$('capEnd').onclick=endTour;
$('bAll').onclick=()=>{if(DT)$('px').click();mucLuc(true);fly(nha());};$('bMuc').onclick=()=>mucLuc(true);
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('[contenteditable],input,textarea,select'))return;
 if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();tour(ti+1);}
 else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();tour(ti-1);}
 else if(e.key==='0'||e.key==='Escape')endTour();
 else if(EDIT&&(e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();doUndo();}
 else if(EDIT&&(e.metaKey||e.ctrlKey)&&e.key==='s'){e.preventDefault();save();}});
addEventListener('resize',()=>{const cu=DT;setDT();if(!D)return;if(!DT)mucLuc(false);apply();if(cu!==DT&&EDIT)build();
 if(DT&&!EDIT){if(ti>=0)fly(vuaO(cur),300);else if(cur)fly(vuaO(cur),300);else{cam=nha();apply();}}});
// Bàn phím điện thoại bật lên: đẩy bảng sửa nằm trên bàn phím
if(window.visualViewport){const kb=()=>{const h=DT?Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop):0;
  document.body.style.setProperty('--kb',h+'px');document.body.classList.toggle('phim',h>120);
  if(h>120){const a=document.activeElement;if(a&&panel.contains(a))setTimeout(()=>a.scrollIntoView({block:'center'}),60);}};
 visualViewport.addEventListener('resize',kb);visualViewport.addEventListener('scroll',kb);}

// ================= CHẾ ĐỘ SỬA =================
const st=t=>$('eSt').textContent=t;
let autoT=null;const NHAP=()=>'bd_nhap_'+TEN;
function markDirty(){dirty=true;st('chưa lưu · tự lưu sau 3 giây');try{localStorage.setItem(NHAP(),JSON.stringify(D));}catch(e){}
 clearTimeout(autoT);autoT=setTimeout(()=>{if(dirty)save(true);},3000);}
function snapshot(){undo.push(JSON.stringify(D));if(undo.length>60)undo.shift();}
function doUndo(){if(!undo.length){st('hết bước để lùi');return;}D=JSON.parse(undo.pop());build();markDirty();if(cur&&byId[cur])renderForm(cur);}
function modal(html){$('mb').innerHTML=html;$('modal').classList.add('show');}
const closeModal=()=>$('modal').classList.remove('show');
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal();});
async function unlocked(){try{return (await fetch('/api/ban-do/toi',{credentials:'same-origin'})).status===204;}catch(e){return false;}}
$('bEdit').onclick=async()=>{if(EDIT){exitEdit();return;}if(ti>=0)endTour();
 if(await unlocked()){enterEdit();return;}
 modal(`<h3>Mở khoá sửa</h3><p style="margin:0 0 10px;color:var(--muted);font-size:14px">Nhập mã 4 số. Máy này sẽ nhớ 1 năm.</p><input id="pin" inputmode="numeric" maxlength="4" autocomplete="off"><div class="err" id="perr"></div><button class="btn pri" id="pgo" style="width:100%">Mở</button>`);
 const go=async()=>{const fd=new FormData();fd.append('pin',$('pin').value);$('perr').textContent='Đang kiểm…';
  const r=await fetch('/api/ban-do/dang-nhap',{method:'POST',body:fd,credentials:'same-origin'}).catch(()=>null);
  if(r&&r.ok){closeModal();enterEdit();}else $('perr').textContent=r?'Mã chưa đúng.':'Không nối được máy chủ.';};
 $('pgo').onclick=go;$('pin').onkeydown=e=>{if(e.key==='Enter')go();};setTimeout(()=>$('pin').focus(),50);};
function enterEdit(){mucLuc(false);EDIT=true;document.body.classList.add('edit');$('bEdit').textContent='✓ Đang sửa';st(D._ver?'bản '+D._ver:'bản gốc');build();if(cur)renderForm(cur);}
function exitEdit(){if(dirty&&!confirm('Còn thay đổi chưa lưu. Bỏ đi?'))return;if(dirty){location.reload();return;}
 EDIT=false;document.body.classList.remove('edit');$('bEdit').textContent='✎ Sửa';linkFrom=null;build();if(cur)renderInfo(cur);}
$('eExit').onclick=exitEdit;
function makeEditable(){if(DT)return; // điện thoại gõ trong bảng dưới, chữ to và không bị phóng màn hình
 world.querySelectorAll('.n [data-f]').forEach(x=>{x.contentEditable='true';x.spellcheck=false;
 x.onfocus=()=>{x._old=x.textContent;};
 x.onblur=()=>{const o=byId[x.closest('.n').dataset.id];const f=x.dataset.f,v=x.textContent.trim();if(v===(o[f]||''))return;
  undo.push(JSON.stringify(D));o[f]=v;if(f==='sang')build();markDirty();if(cur===o.id)renderForm(o.id);};
 x.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();x.blur();}};});}
const F=[['t','Tiêu đề'],['s','Dòng phụ'],['d','Chi tiết (hiện khi zoom gần)'],['u','Link (Mở ↗)'],['u2','Link phụ'],['u2t','Chữ trên link phụ'],['ls','🔗 Link thêm (mỗi dòng 1 link: link | tên nút)'],['nhan','Nhãn nhỏ']];
const FZ=[['hoi','Câu hỏi mở khối'],['t','Tên khối'],['s','Dòng phụ'],['sang','Câu hỏi dẫn sang khối sau'],['u','Link (Mở ↗)']];
function renderForm(id){const o=byId[id];const fs=o.loai==='khoi'?FZ:o.loai==='giua'?[['k','Dòng trên'],['t','Câu giữa'],['s','Dòng phụ'],['u','Link']]:F;
 const khois=D.o.filter(x=>x.loai==='khoi');
 pc.innerHTML=`<div class="k" style="color:${colOf(o)}">Mã ô: ${esc(o.id)}</div><h3>Sửa ô</h3>`+
  fs.map(([f,lab])=>`<label>${lab}</label>`+(f==='ls'?`<textarea data-f="ls" rows="4">${esc((o.ls||[]).map(x=>x[0]+' | '+(x[1]||'')).join('\n'))}</textarea>`:f==='d'||f==='s'?`<textarea data-f="${f}">${esc(o[f])}</textarea>`:`<input data-f="${f}" value="${esc(o[f])}">`)).join('')+
  (o.loai==='khoi'?`<label>Khối kế tiếp</label><select data-f="tiep"><option value="">(không)</option>${khois.filter(x=>x.id!==o.id).map(x=>`<option value="${x.id}" ${o.tiep===x.id?'selected':''}>${esc(x.hoi||x.t)}</option>`).join('')}</select>`:'')+
  (o.loai!=='khoi'&&o.loai!=='giua'?`<label>Thuộc khối</label><select data-f="khoi">${khois.map(x=>`<option value="${x.khoi}" ${o.khoi===x.khoi?'selected':''}>${esc(x.hoi||x.t)}</option>`).join('')}</select>
   <label><input type="checkbox" data-f="de_xuat" ${o.de_xuat?'checked':''} style="width:auto"> Gắn nhãn "đề xuất"</label>`:'')+
  (o.loai!=='khoi'&&o.loai!=='giua'?`<button class="addlink" data-add="1" style="margin:8px 0;padding:8px 14px;font-weight:800;border-radius:99px;border:2px solid var(--c,#1f2a44);background:#fff;cursor:pointer">+ Thêm link</button>`:'')+
  `<p><b>Đường nối</b></p>`+neighbors(id).filter(x=>x.kind==='x').map(x=>`<div class="row" style="margin:4px 0"><span>${x.out?'→':'←'}</span><input data-e="${x.i}" value="${esc(x.lab)}" title="${esc(byId[x.id].t)}"><button class="del" data-ed="${x.i}">✕</button></div><div style="font-size:12.5px;color:var(--muted);margin:-2px 0 6px 18px">${esc(byId[x.id].t)}</div>`).join('')+
  `<p style="font-size:12.5px;color:var(--muted)">${DT?'Chạm ô khác để đổi ô. Kéo ô đang chọn để dời chỗ. Gõ xong tự lưu sau 3 giây.':'Kéo ô để dời chỗ. Bấm chữ trên ô để gõ sửa. Ctrl/⌘+Z hoàn tác, ⌘+S lưu.'}</p>`;
 pc.querySelectorAll('[data-f]').forEach(inp=>inp.onchange=()=>{snapshot();const f=inp.dataset.f;
  if(inp.type==='checkbox'){if(inp.checked)o[f]=true;else delete o[f];}else if(f==='ls'){const L=inp.value.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const i=x.indexOf('|');return i<0?[x,'']:[x.slice(0,i).trim(),x.slice(i+1).trim()];}).filter(x=>x[0]);if(L.length)o.ls=L;else delete o.ls;}else{const v=inp.value.trim();if(v)o[f]=v;else delete o[f];}
  markDirty();build();if(inp.tagName==='SELECT')renderForm(id);});
 const ab=pc.querySelector('[data-add]');if(ab)ab.onclick=()=>{const u=(prompt('Dán link:','')||'').trim();if(!u)return;const t=(prompt('Chữ trên nút (để trống cũng được):','')||'').trim();snapshot();o.ls=(o.ls||[]).concat([[u,t]]);markDirty();build();renderForm(id);};
 pc.querySelectorAll('[data-e]').forEach(inp=>inp.onchange=()=>{snapshot();D.noi[+inp.dataset.e][2]=inp.value.trim();markDirty();build();});
 pc.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{snapshot();D.noi.splice(+b.dataset.ed,1);markDirty();build();renderForm(id);});}
function newId(base){let i=1,id;do{id=base+(i++);}while(byId[id]);return id;}
$('eAdd').onclick=()=>{snapshot();const ref=cur&&byId[cur];const khoi=ref?(ref.khoi||D.o.find(x=>x.loai==='khoi').khoi):D.o.find(x=>x.loai==='khoi').khoi;
 const o={id:newId('o'),khoi,x:Math.round(cam.x),y:Math.round(cam.y),t:'Ô mới',s:'Bấm vào đây để gõ'};D.o.push(o);markDirty();build();select(o.id,false);};
$('eDel').onclick=()=>{if(!cur){st('chọn 1 ô trước');return;}const o=byId[cur];if(o.loai==='giua'){st('không xoá ô giữa');return;}
 if(!confirm(`Xoá ô "${o.t}"? (Hoàn tác được)`))return;snapshot();D.o=D.o.filter(x=>x.id!==cur);D.noi=D.noi.filter(x=>x[0]!==cur&&x[1]!==cur);
 D.o.forEach(x=>{if(x.tiep===cur)delete x.tiep;});dongBang();cur=null;markDirty();build();};
$('eLink').onclick=()=>{if(linkFrom!==null){linkFrom=null;$('eLink').classList.remove('on');st('bỏ nối');return;}
 linkFrom=cur||'';$('eLink').classList.add('on');st(cur?`bấm ô đích để nối từ "${byId[cur].t}"`:'bấm ô bắt đầu');};
function finishLink(id){if(!linkFrom){linkFrom=id;st(`bấm ô đích để nối từ "${byId[id].t}"`);return;}
 if(id===linkFrom)return;const lab=prompt('Chữ trên đường nối (để trống cũng được):','')||'';
 snapshot();D.noi.push([linkFrom,id,lab.trim()]);linkFrom=null;$('eLink').classList.remove('on');markDirty();build();select(id,false);}
$('eUndo').onclick=doUndo;
async function save(auto){clearTimeout(autoT);st('đang lưu…');if(!auto)document.activeElement&&document.activeElement.blur&&document.activeElement.blur();
 let r=await fetch('/api/ban-do/'+TEN,{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(D)}).catch(()=>null);
 if(!r){st('CHƯA LƯU: không nối được máy chủ (bản sửa vẫn giữ trên máy này)');if(!auto)alert('Chưa lưu được: không nối được máy chủ. Bản sửa vẫn giữ trên máy này, bấm Lưu lại sau.');return;}let j=await r.json().catch(()=>({}));
 if(r.status===409){if(confirm('Trong lúc anh sửa, đã có bản mới hơn được lưu ('+(j.luc||j.ver_moi)+').\n\nOK = vẫn lưu đè bản của anh (bản kia vẫn nằm trong Lịch sử).\nHuỷ = chưa lưu, giữ nguyên bản đang sửa trên trang (không mất gì).')){r=await fetch('/api/ban-do/'+TEN+'?de=1',{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(D)}).catch(()=>null);j=r?await r.json().catch(()=>({})):{};}else{st('CHƯA LƯU: có bản mới hơn, bản của anh vẫn giữ trên trang');return;}}
 if(r&&r.ok){D._ver=j.ver;D._luc=j.luc;dirty=false;try{localStorage.removeItem(NHAP());}catch(e){}st('đã lưu · bản '+j.ver);}
 else{const m='CHƯA LƯU: '+(j.loi||(r&&r.status));st(m+' (bản sửa vẫn giữ trên máy này)');alert(m+'\nBản sửa vẫn giữ trên máy này. Mở khoá lại (✎ Sửa) rồi bấm Lưu.');}}
$('eSave').onclick=save;
$('eHist').onclick=async()=>{const r=await fetch(`/api/ban-do/${TEN}/lich-su`,{credentials:'same-origin'});const h=r.ok?await r.json():[];
 modal(`<h3>10 bản gần nhất</h3><p style="font-size:13px;color:var(--muted);margin:0 0 8px">Bấm 1 bản để mở lại. Muốn giữ thì bấm Lưu.</p><ul>${h.map(x=>`<li data-v="${esc(x.ver)}">${x.luc?new Date(x.luc).toLocaleString('vi-VN'):'bản gốc'} · ${x.so_o} ô</li>`).join('')||'<li>Chưa có bản cũ.</li>'}</ul><button class="btn" id="hx" style="margin-top:10px">Đóng</button>`);
 $('hx').onclick=closeModal;
 $('mb').querySelectorAll('li[data-v]').forEach(li=>li.onclick=async()=>{const r=await fetch(`/api/ban-do/${TEN}/ban/${li.dataset.v}`,{credentials:'same-origin'});
  if(!r.ok){st('không mở được bản này');return;}snapshot();const v=await r.json();const keep={_ver:D._ver,_luc:D._luc};D=Object.assign(v,keep);closeModal();markDirty();build();st('đã mở bản cũ, bấm Lưu để giữ');});};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});

// ================= ĐỔI BẢN ĐỒ TẠI CHỖ (không tải lại trang) =================
function initMap(d,n,l){D=d;document.title=D.tieu_de_tab||D.tieu_de;$('bt').textContent=D.tieu_de;$('bs').textContent=D.phu||'Kéo · cuộn để zoom · bấm ô';
 cur=null;ti=-1;document.body.classList.remove('chieu');cap.classList.remove('show');dongBang();buildLenses();lens=l||'all';build();cam=nha();apply();mucLuc(!n);
 if(n&&byId[n])setTimeout(()=>select(n,true),300);}
function mapOf(path){if(window.BAN_DO)return null;const p=path.replace(/\.html$/,'').replace(/\/$/,'');if(p==='/ban-do')return 'k5';const m=p.match(/^\/(?:ban-do-|bd\/)([a-z0-9-]+)$/);return m?m[1]:null;}
async function switchMap(m,path,n,push){if(dirty&&!confirm('Còn thay đổi chưa lưu. Bỏ đi?'))return;
 const d=await load(m);if(!d){location.href=path+(n?'#n='+n:'');return;}
 dirty=false;TEN=m;if(push)history.pushState({m},'',path+(n?'#n='+n:''));initMap(d,n);}
document.addEventListener('click',ev=>{const a=ev.target.closest('a.go,a.go2,a.open');if(!a||EDIT)return;let u;try{u=new URL(a.getAttribute('href'),location.href);}catch(e){return;}
 const own=u.origin===location.origin||u.hostname==='k5.fedu.vn';if(!own)return;const m=mapOf(u.pathname);
 if(m){ev.preventDefault();const n=new URLSearchParams(u.hash.slice(1)).get('n');
  if(m===TEN){if(n&&byId[n])select(n,true);else fly(nha());}else switchMap(m,u.origin===location.origin?u.pathname:u.href,n,u.origin===location.origin);return;}
 a.target='k5_trang';},true);

// ================= KHỞI ĐỘNG =================
async function load(ten){ten=ten||TEN;if(window.BAN_DO&&ten===TEN)return window.BAN_DO;for(const u of [`/api/ban-do/${ten}`,`/bando/${ten}.json`]){try{const r=await fetch(u,{cache:'no-store'});if(r.ok)return await r.json();}catch(e){}}return null;}
if(window.BAN_DO)document.body.classList.add('tinh');
load().then(d=>{if(!d){document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;top:45%;width:100%;text-align:center">Chưa tải được bản đồ.</p>');return;}
 const q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1));
 if(q.has('poster'))document.body.classList.add('poster');
 try{DUONG=q.get('duong')==='1'||(q.get('duong')!=='0'&&localStorage.getItem('bd_duong')==='1');}catch(e){DUONG=q.get('duong')==='1';}
 let nhap=null;try{nhap=JSON.parse(localStorage.getItem('bd_nhap_'+TEN)||'null');}catch(e){}
 if(nhap&&Array.isArray(nhap.o)&&JSON.stringify(nhap)!==JSON.stringify(d)){
  if(confirm('Trên máy này còn bản anh sửa dở mà CHƯA LƯU lên kho.\n\nOK = mở lại bản sửa dở (rồi bấm ✎ Sửa → Lưu).\nHuỷ = bỏ bản sửa dở.')){const keep={_ver:d._ver,_luc:d._luc};d=Object.assign(nhap,keep);dirty=true;}
  else{try{localStorage.removeItem('bd_nhap_'+TEN);}catch(e){}}}
 initMap(d,h.get('n'),h.get('l')||q.get('l'));if(dirty)st('bản sửa dở chưa lưu · bấm ✎ Sửa → Lưu');
 addEventListener('popstate',()=>{const m=mapOf(location.pathname),n=new URLSearchParams(location.hash.slice(1)).get('n');
  if(m&&m!==TEN)switchMap(m,location.pathname,n,false);else if(n&&byId[n])select(n,true);});
 addEventListener('hashchange',()=>{const n=new URLSearchParams(location.hash.slice(1)).get('n');if(n&&byId[n]&&n!==cur)select(n,true);});
 document.body.dataset.ready='1';});
})();
