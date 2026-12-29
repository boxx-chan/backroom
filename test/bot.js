const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:412,height:860},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));
await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(require('path').join(require.resolve('three'),'../three.min.js'))}));await p.route('**/fonts.g*',r=>r.abort());
await p.goto('file://'+require('path').join(__dirname,'../index.html'));await p.waitForTimeout(1500);
// 실제 터치: 시작 → 스틱으로 이동
await p.tap('#go');await p.waitForTimeout(1800);const c=await p.context().newCDPSession(p);const pos=()=>p.evaluate(()=>[LO.P.x,LO.P.z,LO.P.yaw,LO.P.gait]);
const a=await pos();const T=(t,pts)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:pts});
await T('touchStart',[{x:90,y:600,id:1}]);await T('touchMove',[{x:90,y:552,id:1}]);await p.waitForTimeout(700);const m=await pos();await T('touchStart',[{x:90,y:552,id:1},{x:300,y:400,id:2}]);await T('touchMove',[{x:90,y:552,id:1},{x:220,y:400,id:2}]);await p.waitForTimeout(200);const n=await pos();await T('touchEnd',[]);
console.log('touch',JSON.stringify([a,m,n]));
const r=await p.evaluate(()=>{const L=LO,out={};L.G.mode='x';
 for(const kind of['careful','walker','runner']){const res=[];for(let k=0;k<25;k++){L.spawn(0);L.G.mode='play';let f,ft=0;
  while(L.G.mode==='play'&&L.G.t<600){const t=L.target();if(!t)break;if(ft<=0){f=L.fieldAt(t.x,t.z);ft=.2}ft-=1/30;
   const X=L.cell(L.P.x),Z=L.cell(L.P.z);let x=t.x,z=t.z;const h=f[X*L.N+Z];if(h>0)for(let d=0;d<4;d++)if(!L.blocked(X,Z,d)&&f[(X+L.DIR[d][0])*L.N+Z+L.DIR[d][1]]===h-1){x=L.cc(X+L.DIR[d][0]);z=L.cc(Z+L.DIR[d][1]);break}
   const dx=x-L.P.x,dz=z-L.P.z,D=Math.hypot(dx,dz);L.P.yaw=Math.atan2(-dx,-dz);const e=L.ents[0];let g=1;
   if(kind==='runner')g=1.5;else if(kind==='careful'){if(e.state==='chase')g=1.5;else if(e.near<9||L.G.pdark&&e.near<14)g=.3;if(e.near<8&&e.state!=='wander'&&L.P.cans&&!e.lure0){L.throwCan();e.lure0=1}}
   L.I.mag=D<.15&&h===0?0:g;L.I.mx=0;L.I.mz=-1;L.step(1/30)}
  res.push([L.G.mode==='load'?1:0,L.G.t])}
  const w=res.filter(r=>r[0]),av=a=>a.length?Math.round(a.reduce((s,r)=>s+r[1],0)/a.length):0;out[kind]={win:w.length+'/25',winSec:av(w),loseSec:av(res.filter(r=>!r[0])),stuck:res.filter(r=>r[1]>=600).length}}
 return out});console.log(JSON.stringify(r));await b.close()})()
