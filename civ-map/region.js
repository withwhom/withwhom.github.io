// 인간의 영역 R(t): 행동 공간을 촘촘한 점으로 채우고, 각 시점에 예산 안에서 닿는 점을 계산한다.
// 행동 = 모든 축(가능해짐 + 쉬워짐)의 수준 벡터 x. 쉬워짐 축의 수준 = 그 일을 T₀보다 10배씩 몇 번 싸게 하나. xᵢ는 T₀에서 10배씩 몇 번 위인가(로그 눈금).
// 축 i에서 수준 x에 드는 예산 몫: cᵢ = (10^x − 1)/(10^{fᵢ(t)} − 1). fᵢ(t)는 그 시점 최고 기록. 기록에서 1, T₀에서 0.
// 여러 능력을 한꺼번에 쓰려면 예산을 나눠야 하므로, 닿는 조건은 Σcᵢ² ≤ 1. 쉬움 = −log₁₀√Σcᵢ² (예산보다 10배씩 몇 번 싼가).
// 구 보기: 축을 구면 위 방향에 둔다. 방향 u, 반지름 r인 점은 xᵢ = r·wᵢ(u)·Lᵢ인 행동이다.
//   wᵢ(u)는 u가 축 i 방향에 얼마나 가까운가(가장 가까운 축 = 1). 축 바로 위는 그 능력 하나만 쓰는 행동, 축 사이는 이웃 능력을 함께 쓰는 행동.
{
const {AXES,TECHS,CALC,RK}=window;
const {res,CD,isC,ST,FULL,times,evText,size:sizeF}=RK; // 계산은 rank.js
const RA=AXES,NA=RA.length;
const COLF={space:'#338ced',info:'#e76624',matter:'#00a888',budget:'#d28e05',social:'#e24d8b'};
const famOrd=['space','info','matter','budget','social'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yr=y=>y<=-10000?`${(-y/10000).toLocaleString()}만 년 전`:y<0?`기원전 ${-y}년`:`${Math.floor(y)}년`;
// 비용 곡선이 있는 축(curves.js): 수준 x = 맨몸이 1시간에 하는 양의 10^x배, 예산 몫 = C_t(Q)/2000시간
const CV=window.CURVE;
const ENDY=window.SHOW_FUT?2050:2026;
const X0=RA.map((a,i)=>isC[i]?CV.reachX(CD[i],-1e9):0);
const fAt=(i,y)=>isC[i]?CV.reachX(CD[i],y)-X0[i]:ST[i].reduce((t,s)=>s.year<=y?t+s.d:t,0);
const L=RA.map((a,i)=>isC[i]?CV.reachX(CD[i],ENDY):res.axTot[a.id]);
const avOf=(i,x)=>isC[i]?10**x:10**x-1;
let MS=RA.map(()=>null);
const cshare=(i,v,ms)=>{const d=CD[i];const Q=d.q0*v;let c=Infinity;for(const m of ms)if(Q<=m.cap*(1+1e-9))c=Math.min(c,m.u*Q);return c/CV.B};
function shareAt(i,x,y){if(isC[i])return cshare(i,10**x,CV.methods(CD[i],y));if(x<=0)return 0;const d=10**fAt(i,y)-1;return d<=0?Infinity:(10**x-1)/d}
const EXT=1.15;
const STOPS=[[62,30,120],[140,32,104],[200,52,58]]; // 어려움(짙은 보라) → 자홍 → 쉬움(빨강), 어두운 톤
const BINS=10;const PAL=[...Array(BINS)].map((_,b)=>{const t=b/(BINS-1),s=t<.5?0:1,u=t<.5?t*2:(t-.5)*2;const c=STOPS[s].map((v,k)=>Math.round(v+(STOPS[s+1][k]-v)*u));return `rgb(${c})`});
const fac=d=>{if(Math.abs(d)<1e-4)return '변화 없음';const x=10**d;return '약 '+(x<2?x.toFixed(2):x<10?x.toFixed(1):x<1e4?(+x.toPrecision(2)).toLocaleString():'10^'+d.toFixed(1))+'배'};
const h=k=>((Math.sin(k*12.9898)*43758.5453)%1+1)%1;

// 구면 위 축 방향 (같은 영역끼리 이웃)
const ord=[...RA.keys()].sort((a,b)=>famOrd.indexOf(RA[a].fam)-famOrd.indexOf(RA[b].fam));
let act=[...ord];const SH={flat:new Set(),all:new Set()};let shown=SH.all;
const ANCH=new Array(NA);
function anchors(){ANCH.fill(null);const K=act.length;act.forEach((k,j)=>{const z=K===1?0:1-2*(j+.5)/K,r=Math.sqrt(1-z*z),t=j*2.399963;ANCH[k]=[r*Math.cos(t),z,r*Math.sin(t)]})}
// 원판: 켜진 축 K개가 각도 θⱼ = 2πj/K 방향. 극좌표 (r, φ)인 점 = 이웃한 두 축을 섞어 쓰는 행동.
function actionAt(r,phi){const K=act.length;if(K===1)return [[act[0],r*L[act[0]]*EXT]];
 let a=((Math.PI/2-phi)/(2*Math.PI)*K)%K;if(a<0)a+=K;const j=Math.floor(a),f=a-j;const w0=1-f,w1=f,m=Math.max(w0,w1);
 const out=[];if(w0/m>.001)out.push([act[j],r*(w0/m)*L[act[j]]*EXT]);if(w1/m>.001)out.push([act[(j+1)%K],r*(w1/m)*L[act[(j+1)%K]]*EXT]);return out}

const slider=document.getElementById('r-t'),play=document.getElementById('r-play'),stat=document.getElementById('r-stat');
const cv=document.getElementById('rcv'),ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let view='all';
for(const v of ['flat','all'])document.getElementById('r-'+v).onclick=()=>{view=v;shown=SH[v];picked=null;showPick();for(const k of ['flat','all'])document.getElementById('r-'+k).setAttribute('aria-pressed',k===v);if(typeof drawTog==='function')drawTog();build()};

// 점: 위치 POS(3), 쓰는 축 최대 3개(AX), 각 축의 10^x−1 (AV), 부피 가중치 WT
let NP=0,POS,AX,AV;
function makeAll(){
 const ND=3000,NR=30;NP=ND*NR;POS=new Float32Array(NP*3);AX=new Int8Array(NP*3).fill(-1);AV=new Float64Array(NP*3);
 let p=0;
 for(let d=0;d<ND;d++){const z=1-2*(d+.5)/ND,rr=Math.sqrt(1-z*z),t=d*2.399963;const u=[rr*Math.cos(t),z,rr*Math.sin(t)];
  const k=ANCH.map(a=>a?Math.max(0,u[0]*a[0]+u[1]*a[1]+u[2]*a[2])**8:0);
  const top=[...k.keys()].sort((a,b)=>k[b]-k[a]).slice(0,Math.min(3,act.length));const km=k[top[0]];
  for(let r=0;r<NR;r++){const rad=Math.cbrt(Math.min(1,Math.max(.0005,(r+.5+.8*(h(p+.3)-.5))/NR)));
   POS[p*3]=u[0]*rad;POS[p*3+1]=u[1]*rad;POS[p*3+2]=u[2]*rad;
   top.forEach((ai,j)=>{const w=k[ai]/km;if(w<.03)return;AX[p*3+j]=ai;AV[p*3+j]=avOf(ai,rad*w*L[ai]*EXT)});p++}}
}
function makeFlat(){
 NP=70000;POS=new Float32Array(NP*3);AX=new Int8Array(NP*3).fill(-1);AV=new Float64Array(NP*3).fill(1);
 for(let p=0;p<NP;p++){const r=Math.sqrt((p+.5)/NP),phi=p*2.399963;POS[p*3]=r*Math.cos(phi);POS[p*3+1]=r*Math.sin(phi);
  actionAt(r,phi).forEach(([ai,x],j)=>{AX[p*3+j]=ai;AV[p*3+j]=avOf(ai,x)})}
}
let TL=[],TK=[],KI=new Map(),idx=0,fv=new Float64Array(NA),ft=new Float64Array(NA),playing=false,timer=0,used=[];
let built=false,dirty=true,seen=true;
function build(){
 // 보기를 바꿔도 보던 기술 단계와 재생 상태는 그대로 이어 간다
 const wasPlaying=playing,prevKey=built&&idx>0?TL[idx]+'|'+TK[idx]:null,wasStart=built&&idx===0;
 stop();
 anchors();if(view==='flat'){makeFlat();used=[...act]}else{makeAll();used=[...act]}
 dirty=true;
 // 재생 단계 = 기술 하나. 같은 해에 나온 기술도 하나씩 따로 더한다.
 const O=RK.order(used);TL=O.tl;TK=O.tk;KI=O.ki;
 slider.max=TL.length-1;
 const to=!built?TL.length-1:wasStart?0:(prevKey!==null&&KI.has(prevKey)?KI.get(prevKey):TL.length-1);built=true;
 setT(to,true);if(wasPlaying)play.onclick();
}
const kOf=s=>KI.get(s.year+'|'+s.tech)??Infinity;
const fK=(i,k)=>isC[i]?CV.reachX(CD[i],yK(i,k))-X0[i]:ST[i].reduce((t,s)=>kOf(s)<=k?t+s.d:t,0);
const yK=(i,k)=>ST[i].reduce((m,s)=>kOf(s)<=k?Math.max(m,s.year):m,-1e9);
function shareK(i,x,k){if(isC[i])return cshare(i,10**x,CV.methods(CD[i],yK(i,k)));if(x<=0)return 0;const d=10**fK(i,k)-1;return d<=0?Infinity:(10**x-1)/d}
function setT(i,jump){idx=i;slider.value=i;for(let a=0;a<NA;a++){ft[a]=fK(a,i);if(isC[a])MS[a]=CV.methods(CD[a],yK(a,i))}if(jump||reduce)fv.set(ft);dirty=true;kick();info();showPick()}
function cost(p,den){let s=0;for(let j=0;j<3;j++){const a=AX[p*3+j];if(a<0)continue;const v=AV[p*3+j];if(isC[a]){const c=cshare(a,v,MS[a]);if(!(c<Infinity))return 9;s+=c*c;if(s>1)return s;continue}if(v===0)continue;if(den[a]<=0)return 9;const c=v/den[a];s+=c*c;if(s>1)return s}return s}
// 점마다의 색 칸(255 = 못 닿음). 돌리기만 할 때는 다시 계산하지 않는다
let BIN=new Uint8Array(0);
function shade(){if(!dirty)return;dirty=false;if(BIN.length!==NP)BIN=new Uint8Array(NP);const den=Array.from(fv,v=>10**v-1);
 for(let p=0;p<NP;p++){const s=cost(p,den);BIN[p]=s<=1?Math.min(BINS-1,Math.floor((s>0?-Math.log10(s)/2:9)/3*BINS)):255}}
function info(){
 const y=TL[idx];const tk=TK[idx];const cur=used.flatMap(i=>ST[i].filter(s=>s.year===y&&s.tech===tk).map(s=>({...s,i})));
 const fi=fullIdx(),b0=sizeF(0),cu=sizeF(fi),pv=fi>0?sizeF(fi-1):null,fin=sizeF(FULL.tl.length-1);
 const dl=v=>pv?` <small class="dl">${fac(v)}</small>`:'';const pw=v=>`10<sup>${v.toFixed(1)}</sup>배`;
 stat.innerHTML=`<div class="yr">${idx===0?'T₀ (혼자, 물려받은 것 없이)':esc(TECHS[tk].n)}</div>
 ${idx?`<div class="m" style="color:#aab4c6;font-size:12.5px">${esc(yr(Math.floor(y)))}${y>2026?' (예측)':''} · 단계 ${idx} / ${TL.length-1}</div>`:''}
 ${pv?`<div class="m" style="color:#aab4c6;font-size:12.5px;margin-top:4px">초록 숫자 = 바로 앞 단계보다 넓어진 만큼</div>`:''}
 ${cur.length?`<div class="ev">${cur.slice(0,4).map(s=>`→ ${esc(RA[s.i].name)} ${esc(evText(s.i,s))}`).join('<br>')}</div>`:''}
 <div class="nums"><div><b>${pw(cu.w-b0.w)}${dl(pv?cu.w-pv.w:0)}</b><span>행동 공간의 크기, 맨몸 대비 (${window.SHOW_FUT?'2050년 예측':'2026년'} ${pw(fin.w-b0.w)})</span></div>
 <div><b>${pw(cu.v-b0.v)}${dl(pv?cu.v-pv.v:0)}</b><span>닿는 영역(예산 전부)의 부피</span></div>
 <div><b>${pw(cu.e-b0.e)}${dl(pv?cu.e-pv.e:0)}</b><span>쉽게 닿는 영역(예산의 10분의 1 이하)의 부피</span></div></div>`;
}
slider.oninput=()=>{stop();setT(+slider.value)};
function stop(){playing=false;clearInterval(timer);play.textContent='재생'}
play.onclick=()=>{if(playing){stop();return}playing=true;play.textContent='멈춤';if(idx>=TL.length-1)setT(0,true);
 timer=setInterval(()=>{if(idx>=TL.length-1){stop();return}setT(idx+1)},reduce?400:450)};

// 3D 그리기
let W=0,H=0,yaw=-0.75,pitch=0.42,zoom=1,raf=0,dragging=false,lastAct=0;
function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);kick()}
const SC=()=>Math.min(W,H)*.36*zoom;
function P(x,y,z){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const X=x*cy-z*sy,Z1=x*sy+z*cy,Y=y*cp-Z1*sp,Z=y*sp+Z1*cp;const s=SC()*3.4/(3.4+Z);return [CXF()+X*s,H/2-Y*s+H*.06,Z]}
function frame(){
 let anim=false;for(let a=0;a<NA;a++){const d=ft[a]-fv[a];if(Math.abs(d)>1e-3){fv[a]+=d*.14;anim=dirty=true}else fv[a]=ft[a]}
 if(view!=='flat'&&!reduce&&!dragging&&seen&&performance.now()-lastAct>3000){yaw+=.0018;anim=true}
 ctx.clearRect(0,0,W,H);
 if(view==='flat'){drawFlat();if(anim)raf=requestAnimationFrame(frame);else raf=0;return}
 ctx.strokeStyle='rgba(190,205,235,.22)';ctx.lineWidth=1;
 {const o=P(0,0,0);ANCH.forEach((a,i)=>{if(!a||!shown.has(i))return;const e=P(...a.map(v=>v*1.02));ctx.strokeStyle=COLF[RA[i].fam];ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.lineTo(e[0],e[1]);ctx.stroke()});ctx.globalAlpha=1}
 shade();const bins=[...Array(BINS)].map(()=>[]);const dust=[];
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),S0=SC(),OY=H/2+H*.06;
 for(let p=0;p<NP;p++){const b=BIN[p];
  const x=POS[p*3],y=POS[p*3+1],z=POS[p*3+2];const X=x*cy-z*sy,Z1=x*sy+z*cy,Y=y*cp-Z1*sp,Z=y*sp+Z1*cp;const sc=S0*3.4/(3.4+Z);
  const px=CXF()+X*sc,py=OY-Y*sc;
  if(b<255)bins[b].push(px,py);else if(p%3===0)dust.push(px,py)}
 ctx.fillStyle='rgba(180,195,225,.10)';for(let i=0;i<dust.length;i+=2)ctx.fillRect(dust[i],dust[i+1],1,1);
 ctx.globalCompositeOperation='lighter';
 bins.forEach((b,i)=>{ctx.fillStyle=PAL[i];ctx.globalAlpha=.26+.38*i/(BINS-1);for(let j=0;j<b.length;j+=2)ctx.fillRect(b[j]-.85,b[j+1]-.85,1.7,1.7)});
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.font='600 12.5px Inter,"Noto Sans KR",sans-serif';
 {
  const lab=ANCH.map((a,i)=>[i,P(...a.map(v=>v*1.1))]).sort((p,q)=>q[1][2]-p[1][2]);
  for(const [i,e] of lab){if(!shown.has(i))continue;const back=e[2]>0.25;ctx.globalAlpha=back?.45:1;const m=P(...ANCH[i].map(v=>v/EXT));
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(m[0],m[1],2.2,0,7);ctx.fill();
   ctx.fillStyle=COLF[RA[i].fam];ctx.beginPath();ctx.arc(e[0]-7,e[1]-4,4,0,7);ctx.fill();ctx.fillStyle='#e8ecf4';ctx.fillText(RA[i].name,e[0],e[1])}
  ctx.globalAlpha=1;const o=P(0,0,0);ctx.fillStyle='#fff';ctx.font='12px Inter,"Noto Sans KR",sans-serif';ctx.fillText('T₀',o[0]+4,o[1]-4)}
 if(anim||dragging)raf=requestAnimationFrame(frame);else raf=0;
}
const CXF=()=>W>=900?(W-340)/2:W/2;
const FR=()=>Math.min(W>=900?(W-320)*.36:W*(W<560?.30:.40),H*.38)*zoom;
function drawFlat(){
 const R0=FR(),cx=CXF(),cy0=H/2,K=act.length;
 ctx.strokeStyle='rgba(190,205,235,.16)';ctx.lineWidth=1;
 for(const q of [.25,.5,.75,1]){ctx.beginPath();ctx.arc(cx,cy0,R0*q,0,7);ctx.stroke()}
 shade();const bins=[...Array(BINS)].map(()=>[]);const dust=[];
 for(let p=0;p<NP;p++){const b=BIN[p];const px=cx+POS[p*3]*R0,py=cy0-POS[p*3+1]*R0;
  if(b<255)bins[b].push(px,py);else if(p%2===0)dust.push(px,py)}
 ctx.fillStyle='rgba(180,195,225,.10)';for(let i=0;i<dust.length;i+=2)ctx.fillRect(dust[i],dust[i+1],1,1);
 bins.forEach((b,i)=>{ctx.fillStyle=PAL[i];ctx.globalAlpha=.5+.35*i/(BINS-1);for(let j=0;j<b.length;j+=2)ctx.fillRect(b[j]-.9,b[j+1]-.9,1.8,1.8)});
 ctx.globalAlpha=1;
ctx.font=`600 ${K>24?(W<560?8.5:10.5):12.5}px Inter,"Noto Sans KR",sans-serif`;
 act.forEach((ai,j)=>{if(!shown.has(ai))return;const th=Math.PI/2-2*Math.PI*j/K,ux=Math.cos(th),uy=Math.sin(th);
  ctx.strokeStyle=COLF[RA[ai].fam];ctx.globalAlpha=.6;ctx.beginPath();ctx.moveTo(cx,cy0);ctx.lineTo(cx+ux*R0*1.02,cy0-uy*R0*1.02);ctx.stroke();ctx.globalAlpha=1;
  const m=1/EXT;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx+ux*R0*m,cy0-uy*R0*m,2.5,0,7);ctx.fill();
  if(W<560&&shown.size>14)return;const lr=K>24&&j%2?1.21:1.06,lx=cx+ux*R0*lr,ly=cy0-uy*R0*lr;ctx.textAlign=ux>.2?'left':ux<-.2?'right':'center';ctx.textBaseline=uy>.2?'bottom':uy<-.2?'top':'middle';
  ctx.fillStyle='#e8ecf4';ctx.fillText(RA[ai].name,lx,ly)});
 ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#fff';ctx.fillText('T₀',cx+5,cy0-5);
 if(picked){const px=cx+picked.r*Math.cos(picked.phi)*R0,py=cy0-picked.r*Math.sin(picked.phi)*R0;
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px,py,8,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(px-13,py);ctx.lineTo(px-9,py);ctx.moveTo(px+9,py);ctx.lineTo(px+13,py);ctx.moveTo(px,py-13);ctx.lineTo(px,py-9);ctx.moveTo(px,py+9);ctx.lineTo(px,py+13);ctx.stroke()}
}
// 점 고르기: 누른 위치의 행동을 그대로 계산
let picked=null;const pick=document.getElementById('r-pick');
const fmtV=(v,u)=>{const a=Math.abs(v);if(a>=1e5||a<1e-2&&a>0){const e=Math.floor(Math.log10(a));const m=v/10**e;return m.toFixed(1)+'×10'+String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]??'⁻').join('')+' '+u}return (+v.toPrecision(3)).toLocaleString()+' '+u};
function physical(ai,x){if(isC[ai]){const d=CD[ai];return d.amt*d.q0*10**x}const a=RA[ai];const base=a.cap?CALC.cap(a.t0[0]):a.t0[0];return a.dir===-1?base/10**x:base*10**x}
function showPick(){
 if(!picked||view!=='flat'){pick.hidden=true;return}
 const acts=actionAt(picked.r,picked.phi).filter(([,x])=>x>1e-3);
 const y=TL[idx];const fNow=ai=>fAt(ai,y);
 let s=0,never=false;for(const [ai,x] of acts){const c=shareK(ai,x,idx);if(!(c<Infinity)){never=true;break}s+=c*c}
 const reach=!never&&s<=1;const share=Math.sqrt(s);
 // 처음 닿은 해
 const years=[...new Set(acts.flatMap(([ai])=>ST[ai].map(e=>e.year)))].sort((a,b)=>a-b);
 let first=null;for(const yy of [-500000,...years]){let ss=0,bad=false;for(const [ai,x] of acts){const c=shareAt(ai,x,yy);if(!(c<Infinity)){bad=true;break}ss+=c*c}if(!bad&&ss<=1){first=yy;break}}
 const rows=acts.map(([ai,x])=>{const a=RA[ai];const need=ST[ai].filter(e=>first!==null?e.year<=first:true);
  let cross=null;if(!(shareAt(ai,x,-1e9)<=1))for(const e of ST[ai]){if(shareAt(ai,x,e.year)<=1){cross=e;break}}
  const gap=x-L[ai];const cNow=isC[ai]?shareAt(ai,x,y)*CV.B:null;
  return `<li><b>${esc(a.name)}</b>${isC[ai]?'':a.kind==='ease'?' 비용':''}: ${isC[ai]?`${esc(fmtV(physical(ai,x),CD[ai].unit))} 하기 <span class="m">(맨몸이 1시간에 하는 양의 ${esc(times(x).replace('약 ',''))}${cNow<Infinity?` · 지금 ${esc(fmtV(cNow,'시간'))}`:' · 지금은 못 함'})</span>`:`${esc(fmtV(physical(ai,x),a.unit))} <span class="m">(${a.kind==='ease'?`T₀보다 ${esc(times(x).replace('약 ',''))} 싸게`:a.dir===-1?`T₀보다 ${esc(times(x).replace('약 ',''))} 작게`:`T₀의 ${esc(times(x).replace('약 ',''))}`})</span>`}<br>
   <span class="m">${cross?`이 수준을 처음 가능하게 한 기술: ${esc(TECHS[cross.tech].n)} (${esc(yr(cross.year))})`:gap>0?(isC[ai]?`한 사람의 1년 노동으로 닿는 양보다 10배씩 ${gap.toFixed(1)}번 많음`:`${ENDY}년 기록보다 10배씩 ${gap.toFixed(1)}번 더 필요`):''}</span>
   ${need.length?`<div class="chain">${[...new Set(need.map(e=>e.tech))].map(t=>`<span>${esc(TECHS[t].n)}</span>`).join('<i>→</i>')}</div>`:''}</li>`}).join('');
 const lastTech=first!==null?res.steps.filter(e=>e.year===first&&acts.some(([ai])=>RA[ai].id===e.ax)).map(e=>TECHS[e.tech].n):[];
 pick.innerHTML=`<button class="x" aria-label="닫기">×</button><h3>${acts.length>1?'두 능력을 함께 쓰는 행동':'한 능력을 쓰는 행동'}</h3>
 <div class="st ${reach?'ok':'no'}">${esc(idx===0?'T₀':yr(y))}에 ${reach?`닿음 · 예산의 ${share<1e-5?'0.001% 미만':(share*100).toFixed(share<.01?3:1)+'%'}`:'아직 못 닿음'}</div>
 <ul>${rows}</ul>
 <div class="m">${first===null?`${ENDY}년까지 닿지 못한 행동이에요.`:first<=-500000?'맨몸(T₀)으로도 할 수 있는 행동이에요.':`처음 닿은 해: ${esc(yr(first))}${lastTech.length?` · 마지막으로 필요했던 기술: ${esc(lastTech.join(', '))}`:''}`}</div>`;
 pick.hidden=false;pick.querySelector('.x').onclick=()=>{picked=null;showPick();kick()};
}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
const pts=new Map();let pinch0=0,zoom0=1;
let moved=0;
cv.addEventListener('pointerdown',e=>{moved=0;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);dragging=true;lastAct=performance.now();if(pts.size===2){const [a,b]=[...pts.values()];pinch0=Math.hypot(a[0]-b[0],a[1]-b[1]);zoom0=zoom}kick()});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);lastAct=performance.now();moved+=Math.abs(dx)+Math.abs(dy);
 if(pts.size===2){const [a,b]=[...pts.values()];zoom=Math.max(.5,Math.min(3,zoom0*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch0))}else if(view!=='flat'){yaw+=dx*.008;pitch=Math.max(-1.4,Math.min(1.4,pitch+dy*.008))}kick()});
const up=e=>{pts.delete(e.pointerId);if(!pts.size){dragging=false;if(view==='flat'&&moved<6&&e.type==='pointerup'){const b=cv.getBoundingClientRect(),R0=FR();const dx=(e.clientX-b.left-CXF())/R0,dy=-(e.clientY-b.top-H/2)/R0;const r=Math.hypot(dx,dy);if(r<=1){picked={r,phi:Math.atan2(dy,dx)};showPick()}}}kick()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();zoom=Math.max(.5,Math.min(3,zoom*Math.exp(-e.deltaY*.0012)));lastAct=performance.now();kick()},{passive:false});
document.getElementById('r-legend').innerHTML=`<span class="ramp" style="background:linear-gradient(90deg,${PAL[0]},${PAL[BINS>>1]},${PAL[BINS-1]})"></span><span>어렵게 닿음 (예산 거의 전부)</span><span>→</span><span>쉽게 닿음 (예산의 1000분의 1 이하)</span><span><i></i>아직 못 닿음</span>`;
const tog=document.getElementById('r-tog');
function drawTog(){const all=shown.size===NA;tog.innerHTML='<span class="tl">화면에 보일 축</span>'+ord.map(i=>`<label><input type="checkbox" data-a="${i}" ${shown.has(i)?'checked':''}><i style="background:${COLF[RA[i].fam]}"></i>${esc(RA[i].name)}</label>`).join('')+`<button id="r-alltog">${all?'축 모두 숨기기':'축 모두 보이기'}</button>`;
 tog.querySelectorAll('input').forEach(c=>c.onchange=()=>{const i=+c.dataset.a;c.checked?shown.add(i):shown.delete(i);drawTog();kick()});
 document.getElementById('r-alltog').onclick=()=>{if(shown.size===NA)shown.clear();else ord.forEach(i=>shown.add(i));drawTog();kick()}}
drawTog();
const roR=new ResizeObserver(size);roR.observe(cv);
const fullIdx=()=>idx===0?0:FULL.ki.get(TL[idx]+'|'+TK[idx]);
new IntersectionObserver(es=>{seen=es.at(-1).isIntersecting;if(seen)kick()}).observe(cv);
build();
}