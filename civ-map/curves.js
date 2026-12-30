// 비용 곡선: 축마다 "양 Q를 해내는 최소 비용 C_t(Q)"를 기록에서 바로 만든다.
// 방법 m마다 단위 비용 u_m(t)(노동시간)과 한계 cap_m(t)(문명이 그해 낼 수 있는 최대량)가 있고,
// C_t(Q) = min_m { u_m(t)·Q : Q ≤ cap_m(t) }. 같은 방법을 Q번 되풀이한다는 가정이라 실제 비용의 위쪽 한계다.
// 눈금: x = log10(Q/q0), q0 = 맨몸(T₀)이 1시간에 해내는 양. 그래서 T₀ 곡선은 모든 축에서 C = 10^x 시간.
// 예산 B = 2,000시간(한 사람의 1년 노동). 넓이 A(t) = ∫_{x≥0} max(0, log B − log C_t) dx (10배×10배 단위).
// 가능해짐(곡선이 끝나는 곳이 오른쪽으로)과 쉬워짐(곡선이 아래로)이 모두 이 넓이를 키운다.
{
const {AXES,TECHS}=window;
const ax=Object.fromEntries(AXES.map(a=>[a.id,a]));
const B=2000,LB=Math.log10(B),YEAR_S=3.156e7;
// 계열 값: 그해까지의 마지막 기록
const val=(id,y)=>{const a=ax[id];let v=a.t0[0];for(const e of a.ev)if(e[0]<=y)v=e[1];return v};
const DEFS=[
 {id:'e_comp',en:[null,null,null,3.3e-5,7e-7,7e-9,7e-11,7e-13,7e-15,7e-18],amt:1,unit:'연산',cap:{ax:'comp',f:v=>v*YEAR_S},capNote:'가장 빠른 계산기를 1년 내내 돌린 양'},
 {id:'e_store',en:[null,null,25,0.01,1e-5],amt:1,unit:'MB',cap:{ax:'store',f:v=>v/8e6},capNote:'전 세계 저장 용량'},
 {id:'e_light',en:[80,8,6,1.6,6.4,0.08,0.04,0.013],amt:1,unit:'전구-시간'},
 {id:'e_work',en:[4,10,1.5,20,4,2.5],amt:1,unit:'kWh',cap:{ax:'power1',f:v=>v*8760/1000},capNote:'가장 강한 기계를 1년 내내 돌린 일'},
 {id:'e_wheat',en:[405,450,600,800,1100,1500,1400],amt:2.7,unit:'t(밀)'},
 {id:'e_spin',en:[5000,200,300,250,450],amt:45,unit:'kg(면사)'},
 {id:'e_steel',en:[100000,40000,25000,12000,6000,2500],amt:1,unit:'t(철)'},
 {id:'e_genome',en:[1e6,1e4,300,30],amt:1,unit:'명분 유전체'},
 {id:'e_photo',en:[4,3,0.5,0.2,0.01,0.002],amt:1,unit:'장(사진)'},
 {id:'e_freight',en:[1300,830,140,280,55,28],amt:1,unit:'톤을 1,000 km'},
 {id:'e_water',en:[0.2,0.1,0.1],amt:50,unit:'리터(물)'},
 {id:'e_house',en:[110,200],amt:1,unit:'주 분량 집안일'},
 {id:'e_translate',en:[0.3,0.002],amt:1000,unit:'단어'},
 {id:'e_transcribe',en:[0.4,0.02,0.01],amt:1,unit:'시간 분량 녹음'},
 {id:'e_illust',en:[0.8,0.005],amt:1,unit:'장(삽화)'},
 {id:'e_aitask',en:[0.1,0.5],amt:1,unit:'시간 분량 과제',human:true,cap:{ax:'ai',f:v=>v,from:2025},capNote:'AI가 절반 확률로 해내는 가장 긴 과제(METR)'},
];
DEFS.forEach(d=>{d.a=ax[d.id];d.u0=d.a.t0[0];d.q0=1/d.u0;d.name=d.a.name});
// 그해의 방법들: [{u: 과제 하나당 시간, cap: 과제 수}]
// 에너지: 과제 하나에 드는 1차 에너지 e(kWh). 예산은 시간 B와 에너지 BE(그해 가장 앞선 사회의 1인당 일률 × 1년) 두 가지.
// 시간 몫 u·Q/B 와 에너지 몫 e·Q/BE 중 큰 쪽이 그 방법의 비용이다 → 시간으로 환산한 단위 비용 max(u, e·B/BE).
// 예전 방법도 계속 쓸 수 있으므로 그해까지 나온 방법들 가운데 가장 싼 것을 쓴다.
// 에너지 값은 대부분 효율에서 어림한 추정치: 빛(Fouquet & Pearson 2006), 계산(Koomey의 법칙), 밀(Pimentel), 철강·운송(Smil, Energy and Civilization 2017).
const BODY=0.1; // 사람 몸으로 일할 때 쓰는 에너지 kW (자료가 없을 때)
const BE=y=>val('energy',y)*8760/1000;
// 기준점(첫 값)의 방법은 몸의 에너지만 쓴다고 본다. 기준점이 너무 비싸지면 부피 계산의 바닥이 무너지기 때문(첫 en 값은 참고용).
function eff(d,i,u,y){const e=i>0&&d.en&&d.en[i]!=null?d.en[i]:u*BODY;return Math.max(u,e*B/BE(y))}
function methods(d,y){
 const seq=[[null,d.u0],...d.a.ev.filter(e=>e[0]<=y).map(e=>[e[0],e[1]])];
 if(d.human){const m=[{u:eff(d,0,d.u0,y),cap:Infinity}];const n=seq.length-1;if(n>0&&y>=d.cap.from)m.push({u:eff(d,n,seq[n][1],y),cap:d.cap.f(val(d.cap.ax,y))});return m}
 let u=Infinity;seq.forEach((s,i)=>{u=Math.min(u,eff(d,i,s[1],y))});
 return [{u,cap:d.cap?d.cap.f(val(d.cap.ax,y))/d.amt:Infinity}];
}
// x에서의 비용(시간). 닿을 수 없으면 Infinity
function costX(d,ms,x){const Q=d.q0*10**x;let c=Infinity;for(const m of ms)if(Q<=m.cap*(1+1e-9))c=Math.min(c,m.u*Q);return c}
const DX=0.01;
function area(d,y){const ms=methods(d,y);let A=0;for(let x=0;x<40;x+=DX){const c=costX(d,ms,x+DX/2);if(!(c<B))break;A+=(LB-Math.log10(c))*DX}return A}
// 지금 닿는 가장 큰 x
function reachX(d,y){const ms=methods(d,y);let r=-1;for(const m of ms){const xr=Math.min(Math.log10(B/m.u/d.q0),Math.log10(m.cap/d.q0));r=Math.max(r,xr)}return r}
// 넓이 변화를 사건(기술)에 나눠 줌
const steps=[];const tot={};
for(const d of DEFS){
 const ev=[...d.a.ev.map(e=>({year:e[0],tech:e[2],note:e[3],est:e[4],kind:'u'})),
  ...ax.energy.ev.map(e=>({year:e[0],tech:e[2],note:'1인당 에너지 '+e[3],est:e[4],kind:'be'})),
  ...(d.cap?ax[d.cap.ax].ev.filter(e=>!d.cap.from||e[0]>=d.cap.from).map(e=>({year:e[0],tech:e[2],note:e[3],est:e[4],kind:'cap'})):[])].sort((p,q)=>p.year-q.year||(p.kind==='u'?-1:1));
 let prev=area(d,-1e9);const A0=prev;
 for(const e of ev){const a=area(d,e.year);const dA=a-prev;if(Math.abs(dA)>1e-6){steps.push({ax:d.id,year:e.year,tech:e.tech,dA,note:e.note,est:e.est,kind:e.kind})}prev=a}
 d.A0=A0;tot[d.id]=prev-A0;
}
window.CURVE={BE,eff,DEFS,B,LB,methods,costX,area,reachX,steps,tot,val,byId:Object.fromEntries(DEFS.map(d=>[d.id,d]))};
}
