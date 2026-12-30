// 자료 오차를 넣은 순위 범위를 다시 계산해 uncert.js를 쓴다. 자료(data.js, curves.js)를 고친 뒤에 돌린다.
//   node tools/uncert.js [횟수=400]
// 추정값(est)은 로그 표준편차 0.5(약 3배), 나머지는 0.1(약 1.26배)로 흔들고, 기록이 뒤로 가지 않게 순서를 지킨다.
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'..'),N=+process.argv[2]||400;
const code=Object.fromEntries(['data','calc','curves','measure','rank'].map(f=>[f,new vm.Script(fs.readFileSync(path.join(dir,f+'.js'),'utf8'))]));
let seed=20261230;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
const gauss=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
function run(shake){const c=vm.createContext({location:{hash:''}});c.window=c;code.data.runInContext(c);
 if(shake)for(const a of c.AXES){const up=a.dir===-1?-1:1;
  const j=(v,est)=>v*10**(gauss()*(est?.5:.1));
  let prev=a.t0[0]=j(a.t0[0],a.t0[2]);
  for(const e of a.ev){let v=j(e[1],e[4]);if((v-prev)*up<0)v=prev;e[1]=prev=v}}
 for(const f of ['calc','curves','measure','rank'])code[f].runInContext(c);
 const r=c.RK.rank();return {total:r.final.w-r.base.w,rows:[...r.rows].sort((a,b)=>b.frac-a.frac)}}
const q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*s.length))]};
const base=run(false),tot=[],by={};
for(let i=0;i<N;i++){const r=run(true);tot.push(r.total);r.rows.forEach((x,j)=>(by[x.tech]??=[]).push([j+1,x.frac]));
 for(const {tech} of base.rows)if((by[tech]??=[]).length<=i)by[tech].push([base.rows.length,0])} // 흔들린 기록에 가려 아무것도 못 넓힌 경우
const n4=x=>+x.toFixed(4),out={n:N,total:[q(tot,.1),base.total,q(tot,.9)].map(n4),tech:{}};
// 순위 범위는 흔들지 않은 순위를 항상 포함하게 넓힌다(맨 아래쪽은 0배끼리 순서가 뒤섞여 벗어날 수 있음)
base.rows.forEach(({tech:t},i)=>{const v=by[t];out.tech[t]=[Math.min(i+1,q(v.map(x=>x[0]),.1)),Math.max(i+1,q(v.map(x=>x[0]),.9)),n4(q(v.map(x=>x[1]),.1)),n4(q(v.map(x=>x[1]),.9))]});
fs.writeFileSync(path.join(dir,'uncert.js'),`// tools/uncert.js가 만든 파일. 직접 고치지 않는다. 추정값은 로그 표준편차 0.5(약 3배), 나머지는 0.1로 ${N}번 흔든 결과.\n// total: [10%, 흔들지 않은 값, 90%], tech: [순위 10%, 순위 90%, log10 배수 10%, 90%]\nwindow.UNC=${JSON.stringify(out)};\n`);
const rk=base.rows.map((x,i)=>[x.tech,i+1,...out.tech[x.tech].slice(0,2)]);
console.log('총',out.total,'범위 밖:',rk.filter(([,i,a,b])=>i<a||i>b).map(x=>x.join(' ')).join(', ')||'없음');
console.log(rk.slice(0,15).map(x=>x.join(' ')).join(' | '));
