// 각 축에서 기술이 최고 기록을 a→b로 올리면 그 기술에 log10(b/a)(10배가 몇 번인가)를 준다.
(function(){
const R=6371, CAPMAX=2*Math.PI*R*R*2;
const cap=r=>2*Math.PI*R*R*(1-Math.cos(Math.min(r,Math.PI*R)/R));
function val(ax,v){ let x=ax.cap?cap(v):v; return ax.dir===-1?1/x:x; }
function compute(AXES,TECHS){
  const steps=[]; // {ax,tech,year,d,from,to,note,est}
  const axTot={};
  for(const ax of AXES){
    let prev=val(ax,ax.t0[0]), tot=0;
    for(const e of ax.ev){
      const cur=val(ax,e[1]); const d=Math.log10(cur/prev);
      if(d<0) throw new Error('not monotone '+ax.id+' '+e[0]);
      steps.push({ax:ax.id,fam:ax.fam,tech:e[2],year:e[0],d,note:e[3],est:!!e[4]});
      prev=cur; tot+=d;
    }
    axTot[ax.id]=tot;
  }
  return {steps,axTot};
}
function score(res,AXES,mode){ // mode raw | equal
  const n=AXES.length, by={};
  for(const s of res.steps){
    const w = mode==='equal' ? 100/(n*res.axTot[s.ax]) : 1;
    (by[s.tech]??={tot:0,fam:{},ax:{}});
    by[s.tech].tot+=s.d*w;
    by[s.tech].fam[s.fam]=(by[s.tech].fam[s.fam]||0)+s.d*w;
    by[s.tech].ax[s.ax]=(by[s.tech].ax[s.ax]||0)+s.d*w;
  }
  return by;
}
const api={compute,score,cap};
if(typeof module!=='undefined') module.exports=api; else window.CALC=api;
})();
