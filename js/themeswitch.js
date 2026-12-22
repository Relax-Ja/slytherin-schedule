(()=>{
const old=document.querySelector('#thm');if(!old)return;
const root=document.documentElement,isLight=()=>root.dataset.theme=='light';
const css=document.createElement('style');
css.textContent=`#thm{display:none!important}
#tsw{position:relative;flex:none;width:88px;height:44px;border-radius:14px;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}
#tsw i{position:absolute;top:-1px;left:0;width:46px;height:46px;border-radius:13px}
#tsw canvas{position:absolute;left:-12px;top:-12px;width:70px;height:70px;pointer-events:none}
html.thfade *{transition:background-color .5s,color .5s,border-color .5s!important}`;
document.head.appendChild(css);
const sw=document.createElement('div');sw.id='tsw';sw.tabIndex=0;sw.setAttribute('role','switch');sw.setAttribute('aria-label','ธีมสว่าง');
sw.innerHTML='<i><canvas></canvas></i>';old.after(sw);
const knob=sw.firstChild,cv=knob.firstChild,g=cv.getContext('2d'),R=Math.min(devicePixelRatio||1,3);
cv.width=cv.height=70*R;g.scale(R*70/150,R*70/150);
const mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t))+')';
const moon=[],sun=[],S=4.6;
for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++)if(x*x+y*y<=64&&(x-4.5)**2+(y+3.5)**2>36)moon.push([x*S,y*S,1]);
[[6,-7],[8,-4],[4,-4]].forEach(([x,y])=>moon.push([x*S,y*S,.7]));
for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)sun.push([x*S,y*S,1]);
for(let a=0;a<8;a++)for(let r=6;r<=8;r++){const k=a*Math.PI/4;sun.push([Math.cos(k)*r*S,Math.sin(k)*r*S,1])}
const dots=Array.from({length:Math.max(moon.length,sun.length)},(_,i)=>({a:moon[i%moon.length],b:sun[i%sun.length],ang:Math.random()*6.28,far:8+Math.random()*30,ph:Math.random()*6.28}));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=isLight()?1:0,goal=t,drag=null,raf=0,timer=0;
function paint(now){
 const k=Math.min(1,Math.max(0,(t-.2)/.6)),m=k*k*(3-2*k),burst=calm?0:Math.sin(Math.PI*k);
 sw.style.background=mix([9,9,12],[226,224,220],t);
 sw.style.boxShadow=`inset 0 2px 6px rgba(0,0,0,${.6-.42*t})`;
 knob.style.transform=`translateX(${t*42}px)`;
 knob.style.background=`linear-gradient(145deg,${mix([62,62,72],[255,255,255],t)},${mix([30,30,38],[240,237,232],t)})`;
 const glow=mix([150,160,255],[255,160,40],t),side=(t*2-1)*4;
 knob.style.boxShadow=`inset ${side*-.3}px -1px 0 ${glow},${side}px 3px 12px -2px ${glow},0 3px 7px rgba(0,0,0,.3)`;
 g.clearRect(0,0,150,150);g.fillStyle=mix([245,246,255],[66,62,58],m);
 for(const d of dots){
  const w=burst*Math.sin(now/180+d.ph)*3,s=3.6*(1-burst*.4);
  const x=75+d.a[0]+(d.b[0]-d.a[0])*m+Math.cos(d.ang)*d.far*burst+w;
  const y=75+d.a[1]+(d.b[1]-d.a[1])*m+Math.sin(d.ang)*d.far*burst+w;
  g.globalAlpha=(d.a[2]+(d.b[2]-d.a[2])*m)*(1-burst*.25);g.fillRect(x-s/2,y-s/2,s,s);
 }
 sw.setAttribute('aria-checked',isLight());
}
// ธีมสลับด้วยปุ่มเดิม เมื่อปุ่มเลื่อนผ่านกึ่งกลาง
const sync=v=>{if(v==isLight())return;root.classList.add('thfade');old.click();clearTimeout(timer);timer=setTimeout(()=>root.classList.remove('thfade'),600)};
function loop(now){
 raf=0;
 if(!drag){t+=(goal-t)*(calm?1:.09);if(Math.abs(goal-t)<.002)t=goal}
 sync(t>.5);paint(now||0);
 if(drag||t!==goal)run();
}
const run=()=>{if(!raf)raf=requestAnimationFrame(loop)};
sw.onpointerdown=e=>{sw.setPointerCapture(e.pointerId);drag={x:e.clientX,t,moved:false};run()};
sw.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.moved=true;if(drag.moved)t=Math.min(1,Math.max(0,drag.t+dx/42))};
sw.onpointerup=()=>{if(!drag)return;goal=drag.moved?(t>.5?1:0):1-goal;drag=null;run()};
sw.onpointercancel=()=>{drag=null;run()};
sw.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();goal=1-goal;run()}};
paint(0);
})();
