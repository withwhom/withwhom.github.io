// 기술 순위: 모든 축으로 된 공간에서 기술을 나온 순서대로 하나씩 더하며 크기(measure.js)가 몇 배가 됐는지 잰다.
// 화면과 상관없는 계산만 있다. region.js(그림)와 tools/uncert.js(오차 계산)가 함께 쓴다.
{
const {AXES,TECHS,CALC,CURVE:CV,MV}=window;
const res=CALC.compute(AXES,TECHS);
const CD=AXES.map(a=>CV.byId[a.id]||null),isC=CD.map(d=>!!d);
// 축마다의 사건 목록. 비용 곡선 축은 곡선이 바뀐 사건, 나머지는 기록이 깨진 사건
const ST=AXES.map((a,i)=>(isC[i]?CV.steps.filter(s=>s.ax===a.id).map(s=>({...s,d:s.dA})):res.steps.filter(s=>s.ax===a.id)).sort((p,q)=>p.year-q.year));
// 단계 = (해, 기술) 한 쌍. 같은 해에 나온 기술도 하나씩 따로 더한다
function order(axes){const ks=new Map();axes.forEach(i=>ST[i].forEach(s=>{const k=s.year+'|'+s.tech;if(!ks.has(k))ks.set(k,{y:s.year,t:s.tech})}));
 const arr=[...ks.values()].sort((a,b)=>a.y-b.y||TECHS[a.t].y-TECHS[b.t].y||(a.t<b.t?-1:1));
 return {tl:[-500000,...arr.map(e=>e.y)],tk:[null,...arr.map(e=>e.t)],ki:new Map(arr.map((e,j)=>[e.y+'|'+e.t,j+1]))}}
const FULL=order(AXES.map((_,i)=>i));
const at=s=>FULL.ki.get(s.year+'|'+s.tech);
const state=k=>AXES.map((a,i)=>{const sts=ST[i].filter(s=>at(s)<=k);
 if(isC[i]){const d=CD[i],y=sts.reduce((m,s)=>Math.max(m,s.year),-1e9);return {type:'cur',ms:CV.methods(d,y).map(m=>({k:m.u*d.q0/CV.B,cap:Math.log10(m.cap/d.q0)}))}}
 return {type:'rec',f:sts.reduce((t,s)=>t+s.d,0)}});
const memo=[];const size=k=>memo[k]??=MV.sizes(state(k));
const times=d=>{const x=10**d;if(x<1e4)return '약 '+(x<10?x.toFixed(1):(+x.toPrecision(2)).toLocaleString())+'배';for(const [k,n] of [[1e12,'조'],[1e8,'억'],[1e4,'만']])if(x>=k&&x<k*1e4)return '약 '+Math.round(x/k).toLocaleString()+n+' 배';return '약 10^'+d.toFixed(1)+'배'};
const evText=(i,s)=>isC[i]?(s.kind==='cap'?'할 수 있는 최대량이 늘어남':'단위 비용이 내려감'):times(s.d);
function rank(){
 const n=FULL.tl.length,by={},sh={};
 // 샤플리 값: 기록 하나를 깨는 데 그 기술과 모든 선행 기술(전이적)이 다 필요하다고 보는 게임에서는, 그 기록의 몫을 이 집합에 똑같이 나누는 것이 정확한 값이다
 const PRE=window.PRE||{},anc={},A=t=>{if(anc[t])return anc[t];const S=new Set([t]);for(const q of PRE[t]||[])if(TECHS[q])for(const u of A(q))S.add(u);return anc[t]=S};
 const row=t=>sh[t]??={tech:t,frac:0,own:0,inh:0,from:{},steps:[]};
 for(let i=1;i<n;i++){const t=FULL.tk[i],y=FULL.tl[i],p=size(i-1),q=size(i),r=by[t]??={tech:t,frac:0,reach:0,easy:0,steps:[]};
  const d={year:y,frac:q.w-p.w,reach:q.v-p.v,easy:q.e-p.e,ev:AXES.flatMap((a,j)=>ST[j].filter(s=>s.year===y&&s.tech===t).map(s=>({ax:a.name,txt:evText(j,s),note:s.note,est:s.est})))};
  r.frac+=d.frac;r.reach+=d.reach;r.easy+=d.easy;r.steps.push(d);
  const S=A(t),part=d.frac/S.size;for(const u of S){const w=row(u);w.frac+=part;if(u===t)w.own+=part;else{w.inh+=part;w.from[t]=(w.from[t]||0)+part}}}
 // 기록은 깼지만 크기를 못 넓힌 기술(예: 코크스 고로. 시간은 줄였지만 에너지가 한계)도 목록에 0으로 남긴다
 for(const t in TECHS)if(!by[t]){const e=AXES.flatMap(a=>a.ev.filter(e=>e[2]===t).map(e=>({y:e[0],ax:a.name,txt:'시간은 줄었지만 에너지가 한계라 영역은 그대로',note:e[3],est:e[4]})));
  by[t]={tech:t,frac:0,reach:0,easy:0,steps:e.map(({y,...ev})=>({year:y,frac:0,reach:0,easy:0,ev:[ev]}))};row(t)}
 for(const r of Object.values(sh)){const m=A(r.tech).size;r.n=m;r.steps=(by[r.tech]?.steps||[]).map(d=>({...d,frac:d.frac/m}))}
 return {rows:Object.values(by),rowsSh:Object.values(sh),base:size(0),final:size(n-1)}}
window.RK={res,CD,isC,ST,FULL,order,size,times,evText,rank};
}
