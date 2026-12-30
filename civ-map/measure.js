// 행동 공간의 크기 S (2026-12-21에 정한 측도)
// 각 축 xᵢ ≥ −δ (바닥: 맨몸 수준보다 10^δ배 아래, δ = 1). 맨몸 수준 이하는 공짜(c = 0)라 T₀의 영역도 부피 δⁿ > 0.
// 예산 나누는 규칙: Σcᵢ² ≤ b². 라플라스 변환이 축별 적분의 곱으로 갈라지므로 안장점 근사로 되돌린다(축이 많아 정확).
// 크기 S = (1/6) Σ_{k=0..5} log₁₀ V(10^{−k}) : 예산 1, 1/10, …, 1/10⁵ 층마다 부피가 몇 배가 됐는지를 같은 무게로 평균(기하평균).
//   가장 큰 예산 층이 모든 것을 덮어 버리지 않으므로, 이미 닿던 행동이 싸지는 것(쉬워짐)도 드러난다.
// 축의 상태: {type:'rec', f}  기록 축: 최고 기록 f(10배가 몇 번), 비용 몫 c(x) = (10ˣ − 1)/(10^f − 1)
//            {type:'cur', ms:[{k, cap}]}  비용 곡선 축: x = 0에서의 예산 몫 k, 닿는 x 상한 cap (방법마다 하나)
{
const {exp,log}=Math,FLOOR=1,LEVELS=[0,1,2,3,4,5];
const S0=1e-9,SMAX=8,NR=100;            // 기록 축: 비용 몫 c를 로그 눈금으로 나눠 적분
const CSTEP=.12,CFLOOR=2;               // 비용 곡선 축: x 간격, 바닥을 2만큼 더 내림(가장 작은 예산 층에서도 맨몸 영역이 비지 않게)
const memo=new Map();
// 축 하나 → 비용² G와 길이 W의 목록. ∫ e^{−λc²} dx ≈ Σ W e^{−λG}
function grid(st){const key=st.type==='rec'?st.f:st.ms.map(m=>m.k+','+m.cap).join();let g=memo.get(key);if(!g)memo.set(key,g=makeGrid(st));return g}
function makeGrid(st){
 const G=[],W=[];
 if(st.type==='rec'){
  if(st.f<=0)return {G:[0],W:[FLOOR]};
  const D=10**st.f-1,a=Math.log(S0),h=(Math.log(SMAX)-a)/NR;
  G.push(0);W.push(FLOOR+Math.log10(1+D*S0));                     // 공짜인 부분
  for(let j=0;j<=NR;j++){const s=Math.exp(a+j*h);G.push(s*s);W.push((j===0||j===NR?h/2:h)*D*s/((1+D*s)*Math.LN10))}
  return {G,W}}
 // 방법마다 상한이 다르면 그 자리에서 비용이 뛰므로 구간을 나눈다
 let lo=-FLOOR-CFLOOR,ms=st.ms.filter(m=>m.cap>lo);
 while(ms.length){
  const k=Math.min(...ms.map(m=>m.k)),end=Math.min(Math.min(...ms.map(m=>m.cap)),Math.log10(SMAX/k));
  if(end>lo){const n=Math.ceil((end-lo)/CSTEP),h=(end-lo)/n;
   for(let j=0;j<=n;j++){const c=k*10**(lo+j*h);G.push(c*c);W.push(j===0||j===n?h/2:h)}lo=end}
  const rest=ms.filter(m=>m.cap>lo+1e-12);if(rest.length===ms.length)break;ms=rest}
 return {G,W}}
const warm=[];                           // 지난 단계의 λ에서 시작하면 뉴턴법이 두세 번에 끝난다
function logV(Q,b,k){
 const t=b*b;
 const terms=lam=>{let lp=0,d1=0,d2=0;
  for(const {G,W} of Q){let L=0,L1=0,L2=0;
   for(let j=0;j<G.length;j++){const z=lam*G[j];if(z>40)break;const e=W[j]*exp(-z);L+=e;L1+=G[j]*e;L2+=G[j]*G[j]*e}
   lp+=log(L);const m=L1/L;d1-=m;d2+=L2/L-m*m}
  return {lp,d1,d2}};
 // φ′(λ) = t + (log L)′ − 1/λ = 0 : ln λ에 대한 뉴턴법, 벗어나면 이분법
 let lo=-14,hi=40,u=warm[k]??log(Q.length/(2*t)),T;
 for(let it=0;it<60;it++){const lam=Math.exp(u);T=terms(lam);const g=t+T.d1-1/lam;if(g<0)lo=u;else hi=u;
  let v=u-g/(lam*(T.d2+1/(lam*lam)));if(!(v>lo&&v<hi))v=(lo+hi)/2;if(Math.abs(v-u)<1e-7)break;u=v}
 warm[k]=u;const lam=Math.exp(u),p2=T.d2+1/(lam*lam);
 return (lam*t+T.lp-Math.log(lam)-.5*Math.log(2*Math.PI*p2))/Math.LN10}
// w: 크기 S, v: 예산 전부로 닿는 부피, e: 예산 1/10로 닿는 부피 (모두 log₁₀)
function sizes(S){const Q=S.map(grid),lv=LEVELS.map(k=>logV(Q,10**-k,k));
 return {w:lv.reduce((a,b)=>a+b,0)/lv.length,v:lv[0],e:lv[1]}}
window.MV={sizes};
}
