(()=>{
const Q=s=>document.querySelector(s),phone=matchMedia('(max-width:640px)');
const I={gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7"/>',out:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.200-4.200"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',room:'<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 7h7M7 11h4M6 21l3-6M18 21l-3-6"/>',star:'<path d="M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',save:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',moon:'<path d="M20 14.500A8 8 0 019.500 4 8 8 0 1020 14.500z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>';
const css=document.createElement('style');
css.textContent=`
header{display:none!important}
.fabs{display:none!important}body:not(.editing) #side button.sgear{display:none}
/* ฟันเฟืองจาก Uiverse.io โดย andrew-demchenk0: หมุนตอนชี้ */
#side button.sgear svg{stroke-width:1.5}#side button.sgear:hover svg,#side button.sgear:focus-visible svg{animation:gspin 2s linear infinite}@keyframes gspin{to{transform:rotate(360deg)}}
#sg{position:fixed;z-index:9;min-width:190px;padding:8px;border-radius:18px;background:var(--panel);border:1px solid var(--line);box-shadow:0 12px 40px rgba(0,0,0,.35)}#sg[hidden]{display:none}
#sg button{display:flex;align-items:center;gap:12px;width:100%;height:46px;padding:0 10px;background:none;color:var(--txt);border-radius:12px;text-align:left}#sg button:hover{background:rgba(120,190,145,.18)}
#sg svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#nbtn,#exp_home,#exp{display:none!important}
main{padding-top:14px!important}
#sq{position:fixed;z-index:9;width:260px;padding:8px;border-radius:18px;background:var(--panel);border:1px solid var(--line);box-shadow:0 12px 40px rgba(0,0,0,.3)}#sq[hidden]{display:none}#sq input{width:100%;box-sizing:border-box}
@media(max-width:640px){main{padding-top:60px!important}#sq{left:60px!important;right:12px;width:auto;top:calc(6px + env(safe-area-inset-top,0px))!important}}
body{padding-left:84px;transition:padding .28s}body.wide{padding-left:240px}
#side,#spop{--glass:rgba(28,40,33,.82);background:var(--glass);border:1px solid rgba(130,170,145,.25);backdrop-filter:blur(16px);box-shadow:0 12px 40px rgba(0,0,0,.3);color:var(--txt)}
html[data-theme=light] #side,html[data-theme=light] #spop{--glass:rgba(255,255,255,.86)}
#side{position:fixed;left:12px;top:max(12px,calc(50% - 250px));width:60px;max-height:calc(100% - 24px);overflow:hidden auto;box-sizing:border-box;padding:8px;border-radius:30px;z-index:8;transition:width .28s,transform .28s}
#side.open{width:216px}
#side button{display:flex;align-items:center;gap:14px;width:100%;height:44px;min-height:44px;padding:0 9px;margin:2px 0;border:1px solid transparent;border-radius:22px;background:none;color:inherit;white-space:nowrap;text-align:left;position:relative}
#side .smore{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .4s,visibility .4s}#side.drop .smore{grid-template-rows:1fr;visibility:visible}#side .smore>div{min-height:0;overflow:hidden}
#side button.sdrop{height:28px;min-height:28px;justify-content:flex-start;padding:0 9px}#side .sdrop svg{transition:transform .3s}#side.drop .sdrop svg{transform:rotate(180deg)}#side:not(.drop) .sdrop.new::after{top:2px}
#intro{position:fixed;inset:0;z-index:200;background:var(--bg);transition:background-color .6s}body.srise #side{animation:srise .5s ease both}@keyframes srise{from{opacity:0}}
#intro canvas{position:absolute;left:0;top:0;width:100%;height:100%}#intro img{position:absolute;left:calc(50% - 100px);top:calc(50% - 100px);width:200px;height:200px;object-fit:contain;opacity:0}
#side button:hover{background:rgba(120,190,145,.16)}
#side button[aria-current]{background:rgba(110,210,145,.3);border-color:rgba(110,200,140,.6)}
#side svg,#sburger svg{flex:none;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#side img{width:34px;height:34px;object-fit:contain;flex:none}#side button.slogo{padding:0 4px;font-weight:600;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}#side img{pointer-events:none}
#side span{opacity:0;transform:translateX(-10px);transition:.25s}#side.open span{opacity:1;transform:none}
#side hr{border:0;border-top:1px solid rgba(130,160,145,.28);margin:8px 6px}
#side .new::after{content:"";position:absolute;left:28px;top:8px;width:8px;height:8px;border-radius:50%;background:#e5533d}
#spop[hidden]{display:none}
#side #tsw{zoom:.66;margin-left:14px;visibility:hidden;opacity:0;transition:opacity .25s,visibility .25s}#side.open.themeon #tsw{visibility:visible;opacity:1}
#side{top:12px;height:100px;width:64px;display:flex;flex-direction:column;overflow:hidden;transition:height .4s,width .28s,transform .28s}
#side.drop{height:calc(100% - 24px)}#side.open{width:240px}body.wide{padding-left:264px}
#side>button{flex:none}#side .smore,#side .sdrop~.smore{flex:1;min-height:0;display:flex;flex-direction:column}
#side .smore>div{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden auto;scrollbar-width:none}
#side .smore button{flex:none;height:52px;gap:18px;padding:0 9px;font-size:16px;border-radius:16px}#side .smore svg{width:28px;height:28px}#side .smore span{line-height:1.4}
#side .smore hr{flex:none;width:calc(100% - 12px)}#side .smore hr~hr{margin-top:auto}
@media(max-width:640px){body.wide{padding-left:0}#side{width:248px;height:calc(100% - 24px)}#side.open{width:248px}#side.open~#sburger{visibility:hidden}}
#ednote{left:auto!important;right:16px;bottom:auto!important;top:calc(12px + env(safe-area-inset-top,0px));z-index:7!important;display:flex;align-items:center;gap:6px}body:not(.editing) #ednote{display:none}@media(min-width:641px) and (max-width:1200px){body.editing main{padding-top:56px!important}}#ednote svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media(max-height:700px){#side .smore button{height:44px;margin:0}#side .smore hr{margin:4px 6px}}
#sburger{display:none}#sburger img{width:36px;height:36px;object-fit:contain}
@media(max-width:640px){
body,body.wide{padding-left:0}
#side{width:232px;transform:translateX(-120%)}#side.open{width:232px;transform:none}
#side .smore{grid-template-rows:1fr;visibility:visible}#side button.sdrop{display:none}
#side span{opacity:1;transform:none}
#sburger{display:flex;position:absolute;left:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:11;width:44px;height:44px;padding:0;align-items:center;justify-content:center;background:none;color:var(--txt)}
}`;
document.head.appendChild(css);
const side=document.createElement('aside'),pop=document.createElement('div'),burger=document.createElement('button');
side.id='side';pop.id='spop';pop.hidden=true;burger.id='sburger';burger.type='button';burger.innerHTML='<img src="assets/logo.png" alt="">';burger.setAttribute('aria-label','เปิดเมนู');
document.body.append(side,pop,burger);
const tsw=Q('#tsw');
const sq=document.createElement('div'),q=Q('#q');sq.id='sq';sq.hidden=true;sq.appendChild(q);document.body.appendChild(sq);q.placeholder='ค้นหาวิชาหรืออาจารย์';
q.addEventListener('keydown',e=>{if(e.key=='Escape'||e.key=='Enter'){sq.hidden=true;q.blur()}});
const sg=document.createElement('div');sg.id='sg';sg.hidden=true;document.body.appendChild(sg);
const gear=b=>{if(!sg.hidden){sg.hidden=true;return}sg.textContent='';
 const add=(k,label,id)=>{const t=Q(id);if(!t||(id=='#fadd'&&getComputedStyle(t).display=='none'))return;const x=document.createElement('button');x.type='button';x.innerHTML=svg(k)+'<span>'+label+'</span>';x.onclick=e=>{e.stopPropagation();sg.hidden=true;if(phone.matches)open(false);if(EDIT)Q(id).click()};sg.appendChild(x)};
 add('plus','เพิ่มรายการ','#fadd');add('ok','เสร็จแล้ว','#fed');add('out','ออกจากระบบ','#edout');
 sg.hidden=false;const r=b.getBoundingClientRect(),n=side.getBoundingClientRect();sg.style.left=Math.min(n.right+10,innerWidth-206)+'px';sg.style.top=Math.max(8,Math.min(r.top-8,innerHeight-sg.offsetHeight-8))+'px'};
const open=on=>{sg.hidden=true;sq.hidden=true;side.classList.toggle('open',on);document.body.classList.toggle('wide',on);pop.hidden=true};
const sheet=(title,fill)=>{const o=document.createElement('div');o.className='ov on';o.innerHTML='<div class="modal" style="max-height:80vh;overflow:auto"><h1 style="font-size:20px"></h1><div></div><div class="row"><button type="button" class="ghost">ปิด</button></div></div>';o.querySelector('h1').textContent=title;fill(o.querySelector('h1').nextSibling);o.onclick=e=>{e.stopPropagation();if(e.target==o||e.target.closest('.row button'))o.remove()};document.body.appendChild(o)};
const rooms=()=>go('rooms');
const seen=()=>{try{return localStorage.getItem('slyth-seen')||''}catch(e){return ''}};
const news=()=>{try{localStorage.setItem('slyth-seen',NT)}catch(e){}dot();sheet('ประกาศ',box=>{box.style.whiteSpace='pre-wrap';box.textContent=NT||'ยังไม่มีประกาศ';
 if(!EDIT)return;
 // ปุ่มจัดการ เฉพาะคนที่อยู่ในโหมดแก้ไข
 const o=box.closest('.ov'),row=o.querySelector('.row'),close=row.firstChild;
 const add=(label,cls,run)=>{const x=document.createElement('button');x.type='button';x.className=cls;x.textContent=label;x.onclick=e=>{e.stopPropagation();run(x)};row.insertBefore(x,close)};
 const edit=()=>{o.remove();openNM();Q('#nm_t').textContent=NT?'แก้ไขประกาศ':'เพิ่มประกาศ'};
 if(!NT){add('เพิ่มประกาศ','',edit);return}
 add('ลบประกาศ','ghost del',x=>{if(!x.dataset.c){x.dataset.c=1;x.textContent='ยืนยันลบ?';return}if(!EDIT){o.remove();return}NT='';try{localStorage.setItem('slyth-notice','')}catch(e){}o.remove();render();dot();toast('ลบประกาศแล้ว')});
 add('แก้ไข','',edit)})};
const save=async()=>{let b=Q('#exp')||Q('#exp_home');if(!b){go('home');await new Promise(r=>setTimeout(r,400));b=Q('#exp_home')}if(b){toast('กำลังสร้างรูป…');b.click()}};
const mine=()=>go('mine');
const items=[['logo','Slytherin',()=>{const on=!side.classList.contains('open');if(on)drop(true);open(on)}],0,
['search','ค้นหา'],['home','หน้าหลัก',()=>go('home')],['cal','ตารางเรียน',()=>go('schedule')],['room','ห้องเรียนต่างๆ',rooms],['star','ชั้นปีของฉัน',mine],['bell','ประกาศสำคัญ',()=>go('rules')],0,
['gear','จัดการการแก้ไข'],['save','บันทึกรูปภาพ',save],['moon','เปลี่ยนธีม']];
const more=document.createElement('div'),inner=document.createElement('div');more.className='smore';more.appendChild(inner);
const btn={};let down=0;
for(const it of items){
 if(!it){inner.appendChild(document.createElement('hr'));continue}
 const [k,label,run]=it,b=btn[k]=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=(k=='logo'?'<img src="assets/logo.png" alt="">':svg(k))+'<span>'+label+'</span>';
 if(k=='gear'){b.className='sgear';const g=b.querySelector('svg');g.setAttribute('viewBox','0 0 20 20');g.innerHTML='<circle cx="10" cy="10" r="2.5"/><path d="m8.39079 2.80235c.53842-1.51424 2.67991-1.51424 3.21831-.00001.3392.95358 1.4284 1.40477 2.3425.97027 1.4514-.68995 2.9657.82427 2.2758 2.27575-.4345.91407.0166 2.00334.9702 2.34248 1.5143.53842 1.5143 2.67996 0 3.21836-.9536.3391-1.4047 1.4284-.9702 2.3425.6899 1.4514-.8244 2.9656-2.2758 2.2757-.9141-.4345-2.0033.0167-2.3425.9703-.5384 1.5142-2.67989 1.5142-3.21831 0-.33914-.9536-1.4284-1.4048-2.34247-.9703-1.45148.6899-2.96571-.8243-2.27575-2.2757.43449-.9141-.01669-2.0034-.97028-2.3425-1.51422-.5384-1.51422-2.67994.00001-3.21836.95358-.33914 1.40476-1.42841.97027-2.34248-.68996-1.45148.82427-2.9657 2.27575-2.27575.91407.4345 2.00333-.01669 2.34247-.97026z"/>';}
 if(k=='logo'){b.className='slogo';b.addEventListener('pointerdown',()=>{down=Date.now()})}
 b.onclick=e=>{e.stopPropagation();
  if(k=='moon'){if(e.target.closest('#tsw'))return;sq.hidden=true;sg.hidden=true;if(!phone.matches&&!side.classList.contains('open'))open(true);themeSw(!side.classList.contains('themeon'));return}
  themeSw(false);
  if(k=='gear'){sq.hidden=true;pop.hidden=true;gear(b);return}
  sg.hidden=true;
  if(k=='search'){pop.hidden=true;const was=!sq.hidden;if(phone.matches)open(false);sq.hidden=was;if(!was){const r=b.getBoundingClientRect(),n=side.getBoundingClientRect();sq.style.left=(n.right+10)+'px';sq.style.top=Math.max(8,r.top-8)+'px';q.focus()}return}
  sq.hidden=true;pop.hidden=true;if(k=='logo'&&down&&Date.now()-down>600){down=0;return}run();if(k!='logo'&&phone.matches)open(false);mark()};
 if(k=='logo'){const d=btn.drop=document.createElement('button');d.type='button';d.className='sdrop';d.setAttribute('aria-label','กางหรือเก็บเมนู');d.setAttribute('aria-expanded','false');d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';d.onclick=e=>{e.stopPropagation();drop(!side.classList.contains('drop'))};side.append(b,d,more)}else inner.appendChild(b);
}
/* สวิตช์ธีมอยู่ท้ายคำ "เปลี่ยนธีม" กดตรงไหนในแถวก็สลับได้ */
if(tsw){btn.moon.appendChild(tsw);themeSw(false)}
function themeSw(on){side.classList.toggle('themeon',on);if(tsw)tsw.tabIndex=on?0:-1;if(btn.moon)btn.moon.setAttribute('aria-expanded',on)}
function drop(on){side.classList.toggle('drop',on);btn.drop.setAttribute('aria-expanded',on);if(!on)open(false)}
const mark=()=>{for(const [k,p] of [['home','home'],['cal','schedule'],['star','mine'],['room','rooms'],['bell','rules']])page==p?btn[k].setAttribute('aria-current','page'):btn[k].removeAttribute('aria-current')};
const newest=()=>typeof RL=='undefined'?0:Math.max(0,...RL.map(x=>x.t||0));
const dot=()=>{let v=0;try{v=+localStorage.getItem('slyth-rules-seen')||0}catch(e){}const n=page!='rules'&&newest()>v;btn.bell.classList.toggle('new',n);btn.drop.classList.toggle('new',n&&!side.classList.contains('drop'))};
burger.onclick=e=>{e.stopPropagation();open(true)};
document.addEventListener('click',e=>{if(e.target.id=='thm'||side.contains(e.target)||pop.contains(e.target)||sq.contains(e.target)||sg.contains(e.target))return;pop.hidden=true;sq.hidden=true;sg.hidden=true;themeSw(false);if(phone.matches&&side.classList.contains('open'))open(false);setTimeout(mark)},true);
addEventListener('hashchange',()=>setTimeout(mark));setInterval(dot,2000);// เปิดเว็บใหม่ให้เริ่มที่หน้าหลักเสมอ
if(location.hash&&location.hash!='#home')history.replaceState(null,'',location.pathname+location.search);
if(page!='home'){go('home');scrollTo(0,0)}
mark();dot();
if(matchMedia('(min-width:1101px)').matches){drop(true);open(true)}
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const o=document.createElement('div'),c=document.createElement('canvas'),g=c.getContext('2d'),logo=new Image(),S=200;
 o.id='intro';logo.alt='';o.append(c,logo);document.body.appendChild(o);
 let done=0,target=null,to=null;
 const end=()=>{done=1;if(target)target.style.opacity='';o.remove();setTimeout(()=>document.body.classList.remove('srise'),400)};o.onclick=end;setTimeout(end,3500);logo.onerror=end;
 logo.onload=()=>{try{
  const W=innerWidth,H=innerHeight,R=Math.min(devicePixelRatio||1,2);c.width=W*R;c.height=H*R;g.scale(R,R);
  const t=document.createElement('canvas'),tg=t.getContext('2d'),n=80,k=n/Math.max(logo.naturalWidth,logo.naturalHeight);
  t.width=t.height=n;tg.drawImage(logo,(n-logo.naturalWidth*k)/2,(n-logo.naturalHeight*k)/2,logo.naturalWidth*k,logo.naturalHeight*k);
  const d=tg.getImageData(0,0,n,n).data,cell=S/n,pts=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;if(d[i+3]<90)continue;
   pts.push({tx:W/2-S/2+x*cell,ty:H/2-S/2+y*cell,sx:Math.random()*W,sy:Math.random()*H,wait:Math.random()*220,sw:(Math.random()-.5)*120,col:`rgb(${d[i]},${d[i+1]},${d[i+2]})`})}
  let start=0;
  // ปลายทาง: โลโก้บนแถบเมนู (ซ่อนไว้จนทรายไปถึง)
  const aim=()=>{target=(phone.matches?burger:btn.logo).querySelector('img');to=target.getBoundingClientRect();target.style.opacity=0;
   const size=Math.max(to.width,to.height);
   for(const q of pts){q.ex=to.left+to.width/2+(q.tx-W/2)*size/S;q.ey=to.top+to.height/2+(q.ty-H/2)*size/S;q.lag=Math.random()*150;q.bend=(Math.random()-.5)*90}};
  // เนื้อหาพุ่งออกจากโลโก้ทีละส่วน
  const emerge=(lx,ly)=>{const main=Q('main');if(!main)return;
   main.getAnimations({subtree:true}).forEach(a=>{try{a.finish()}catch(e){}});
   let list=[...main.children].filter(x=>x.offsetHeight);
   for(let n=0;n<3;n++)list=list.flatMap(x=>{const k=[...x.children].filter(y=>y.offsetHeight);return k.length&&(x.offsetHeight>260&&!x.matches('table,.wrap'))?k:[x]});
   list.forEach((x,i)=>{const r=x.getBoundingClientRect(),n=Math.min(110,30+Math.round(r.width/9));
    for(let j=0;j<n;j++)trail.push({x:r.left+Math.random()*r.width,y:r.top+Math.random()*Math.min(r.height,320),at:Math.min(i,9)*55+40+Math.random()*190,bend:(Math.random()-.5)*70,z:1+Math.random()*2.2,col:pts[Math.random()*pts.length|0].col});dx=(lx-r.left-r.width/2)*.6,dy=(ly-r.top-Math.min(r.height,300)/2)*.6;
    x.animate([{opacity:0,translate:`${dx}px ${dy}px`,scale:'.3',filter:'blur(8px)'},{opacity:1,translate:'0 0',scale:'1',filter:'blur(0px)'}],{duration:620,delay:Math.min(i,9)*55,easing:'cubic-bezier(.2,.85,.25,1)',fill:'backwards'})});
  };  // โลโก้ถึงที่แล้ว: ทรายกระจายออก แล้วหน้าเว็บค่อยโผล่
  let burst=0,lx=0,ly=0;const trail=[];
  const scatter=()=>{burst=1;document.body.classList.add('srise');o.style.backgroundColor='transparent';o.style.pointerEvents='none';
   Object.assign(logo.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px',opacity:1});
   lx=to.left+to.width/2;ly=to.top+to.height/2;emerge(lx,ly);
   const far=Math.hypot(W,H);for(const q of pts){const a=Math.random()*6.283,r=(.15+Math.random()*.85)*far;q.ox=Math.cos(a)*r;q.oy=Math.sin(a)*r}};
  const step=now=>{if(done)return;start=start||now;const el=now-start;g.clearRect(0,0,W,H);
   if(el>=950&&!to)aim();
   if(el>=1550){if(!burst)scatter();const u=Math.min(1,(el-1550)/600),e=1-(1-u)**3;
    g.globalAlpha=(1-u)*.9;for(const q of pts){g.fillStyle=q.col;g.fillRect(q.ex+q.ox*e,q.ey+q.oy*e,cell*.7,cell*.7)}
    let live=u<1;const t=el-1550;
    for(const q of trail){const v=(t-q.at)/620;if(v>=1)continue;live=true;if(v<=0)continue;
     const k=1-(1-v)**3,w=Math.sin(Math.PI*v)*q.bend;g.globalAlpha=Math.min(1,v*5)*(1-v*v)*.85;g.fillStyle=q.col;
     g.fillRect(lx+(q.x-lx)*k+w,ly+(q.y-ly)*k-w*.4,q.z,q.z)}
    if(live)requestAnimationFrame(step);else end();return}
   for(const q of pts){let x,y,sz,al=1;
    if(!to){const u=Math.min(1,Math.max(0,(el-q.wait)/620)),e=1-(1-u)**3,w=Math.sin(Math.PI*u)*q.sw;
     x=q.sx+(q.tx-q.sx)*e+w;y=q.sy+(q.ty-q.sy)*e-w*.5;sz=cell*(.7+.4*e);al=Math.min(1,.25+u)}
    else{const u=Math.min(1,Math.max(0,(el-950-q.lag)/480)),e=u<.5?4*u*u*u:1-(-2*u+2)**3/2,w=Math.sin(Math.PI*u)*q.bend;
     x=q.tx+(q.ex-q.tx)*e+w;y=q.ty+(q.ey-q.ty)*e+w;sz=cell*(1.1-.6*e)}
    g.globalAlpha=al;g.fillStyle=q.col;g.fillRect(x,y,sz,sz)}
   const sharp=to?Math.max(0,1-(el-950)/90):Math.min(1,Math.max(0,(el-780)/150));logo.style.opacity=sharp;c.style.opacity=to?1:1-sharp*.9;
   requestAnimationFrame(step)};
  requestAnimationFrame(step)}catch(e){end()}};
 logo.src='assets/logo.png';
})();
})();
