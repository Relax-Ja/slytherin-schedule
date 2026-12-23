(()=>{
const Q=s=>document.querySelector(s),phone=matchMedia('(max-width:640px)');
const I={search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.200-4.200"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',room:'<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 7h7M7 11h4M6 21l3-6M18 21l-3-6"/>',star:'<path d="M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',save:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',moon:'<path d="M20 14.500A8 8 0 019.500 4 8 8 0 1020 14.500z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>';
const css=document.createElement('style');
css.textContent=`
header{display:none!important}
main{padding-top:14px!important}
#sq{position:fixed;z-index:9;width:260px;padding:8px;border-radius:18px;background:var(--panel);border:1px solid var(--line);box-shadow:0 12px 40px rgba(0,0,0,.3)}#sq[hidden]{display:none}#sq input{width:100%;box-sizing:border-box}
@media(max-width:640px){main{padding-top:60px!important}#sq{left:60px!important;right:12px;width:auto;top:calc(6px + env(safe-area-inset-top,0px))!important}}
body{padding-left:84px;transition:padding .28s}body.wide{padding-left:240px}
#side,#spop{--glass:rgba(28,40,33,.82);background:var(--glass);border:1px solid rgba(130,170,145,.25);backdrop-filter:blur(16px);box-shadow:0 12px 40px rgba(0,0,0,.3);color:var(--txt)}
html[data-theme=light] #side,html[data-theme=light] #spop{--glass:rgba(255,255,255,.86)}
#side{position:fixed;left:12px;top:50%;transform:translateY(-50%);width:60px;max-height:calc(100% - 24px);overflow:hidden auto;box-sizing:border-box;padding:8px;border-radius:30px;z-index:8;transition:width .28s,transform .28s}
#side.open{width:216px}
#side button{display:flex;align-items:center;gap:14px;width:100%;height:44px;min-height:44px;padding:0 9px;margin:2px 0;border:1px solid transparent;border-radius:22px;background:none;color:inherit;white-space:nowrap;text-align:left;position:relative}
#side button:hover{background:rgba(120,190,145,.16)}
#side button[aria-current]{background:rgba(110,210,145,.3);border-color:rgba(110,200,140,.6)}
#side svg,#sburger svg{flex:none;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#side img{width:34px;height:34px;object-fit:contain;flex:none}#side button.slogo{padding:0 4px;font-weight:600;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}#side img{pointer-events:none}
#side span{opacity:0;transform:translateX(-10px);transition:.25s}#side.open span{opacity:1;transform:none}
#side hr{border:0;border-top:1px solid rgba(130,160,145,.28);margin:8px 6px}
#side .new::after{content:"";position:absolute;left:28px;top:8px;width:8px;height:8px;border-radius:50%;background:#e5533d}
#spop{position:fixed;z-index:9;padding:14px;border-radius:18px}#spop[hidden]{display:none}
#sburger{display:none}#ednote{left:86px!important}
@media(max-width:640px){
body,body.wide{padding-left:0}
#side{width:232px;transform:translate(-120%,-50%)}#side.open{width:232px;transform:translateY(-50%)}
#side span{opacity:1;transform:none}
#sburger{display:flex;position:absolute;left:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:11;width:44px;height:44px;padding:0;align-items:center;justify-content:center;background:none;color:var(--txt)}
#ednote{left:16px!important}}`;
document.head.appendChild(css);
const side=document.createElement('aside'),pop=document.createElement('div'),burger=document.createElement('button');
side.id='side';pop.id='spop';pop.hidden=true;burger.id='sburger';burger.type='button';burger.innerHTML=svg('menu');burger.setAttribute('aria-label','เปิดเมนู');
document.body.append(side,pop,burger);
const tsw=Q('#tsw');if(tsw)pop.appendChild(tsw);
const sq=document.createElement('div'),q=Q('#q');sq.id='sq';sq.hidden=true;sq.appendChild(q);document.body.appendChild(sq);q.placeholder='ค้นหาวิชาหรืออาจารย์';
q.addEventListener('keydown',e=>{if(e.key=='Escape'||e.key=='Enter'){sq.hidden=true;q.blur()}});
const open=on=>{sq.hidden=true;side.classList.toggle('open',on);document.body.classList.toggle('wide',on);pop.hidden=true};
const sheet=(title,fill)=>{const o=document.createElement('div');o.className='ov on';o.innerHTML='<div class="modal" style="max-height:80vh;overflow:auto"><h1 style="font-size:20px"></h1><div></div><div class="row"><button type="button" class="ghost">ปิด</button></div></div>';o.querySelector('h1').textContent=title;fill(o.querySelector('h1').nextSibling);o.onclick=e=>{e.stopPropagation();if(e.target==o||e.target.closest('.row button'))o.remove()};document.body.appendChild(o)};
const rooms=()=>sheet('ห้องเรียนต่างๆ',box=>{
 box.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px';
 if(!PL.length)box.textContent='ยังไม่มีห้องเรียน';
 for(const p of PL){const f=document.createElement('figure');f.style.cssText='margin:0;text-align:center;cursor:pointer';const m=new Image();m.src=p.img||'';m.alt='';m.style.cssText='width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px';const c=document.createElement('figcaption');c.textContent=p.name;f.append(m,c);if(p.img)f.onclick=()=>showImg(p.img);box.appendChild(f)}});
const seen=()=>{try{return localStorage.getItem('slyth-seen')||''}catch(e){return ''}};
const news=()=>{try{localStorage.setItem('slyth-seen',NT)}catch(e){}dot();sheet('ประกาศ',box=>{box.style.whiteSpace='pre-wrap';box.textContent=NT||'ยังไม่มีประกาศ'})};
const save=async()=>{let b=Q('#exp')||Q('#exp_home');if(!b){go('home');await new Promise(r=>setTimeout(r,400));b=Q('#exp_home')}if(b)b.click()};
const mine=()=>{if(MY){year=MY;go('schedule')}else{go('schedule');toast('กดดาวที่ชั้นปีของคุณก่อน')}};
const items=[['logo','Slytherin',()=>open(!side.classList.contains('open'))],0,
['search','ค้นหา'],['home','หน้าหลัก',()=>go('home')],['cal','ตารางเรียน',()=>go('schedule')],['room','ห้องเรียนต่างๆ',rooms],['star','ชั้นปีของฉัน',mine],['bell','ประกาศ',news],0,
['save','บันทึกรูปภาพ',save],['moon','เปลี่ยนธีม']];
const btn={};let down=0;
for(const it of items){
 if(!it){side.appendChild(document.createElement('hr'));continue}
 const [k,label,run]=it,b=btn[k]=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=(k=='logo'?'<img src="assets/logo.png" alt="">':svg(k))+'<span>'+label+'</span>';
 if(k=='logo'){b.className='slogo';b.addEventListener('pointerdown',()=>{down=Date.now()})}
 b.onclick=e=>{e.stopPropagation();
  if(k=='moon'){sq.hidden=true;pop.hidden=!pop.hidden;if(!pop.hidden){const r=b.getBoundingClientRect(),n=side.getBoundingClientRect();pop.style.left=Math.min(n.right+10,innerWidth-124)+'px';pop.style.top=Math.min(r.top-14,innerHeight-84)+'px'}return}
  if(k=='search'){pop.hidden=true;const was=!sq.hidden;if(phone.matches)open(false);sq.hidden=was;if(!was){const r=b.getBoundingClientRect(),n=side.getBoundingClientRect();sq.style.left=(n.right+10)+'px';sq.style.top=Math.max(8,r.top-8)+'px';q.focus()}return}
  sq.hidden=true;pop.hidden=true;if(k=='logo'&&down&&Date.now()-down>600){down=0;return}run();if(k!='logo'&&phone.matches)open(false);mark()};
 side.appendChild(b);
}
const mark=()=>{for(const [k,p] of [['home','home'],['cal','schedule']])page==p?btn[k].setAttribute('aria-current','page'):btn[k].removeAttribute('aria-current')};
const dot=()=>btn.bell.classList.toggle('new',!!NT&&NT!==seen());
burger.onclick=e=>{e.stopPropagation();open(true)};
document.addEventListener('click',e=>{if(side.contains(e.target)||pop.contains(e.target)||sq.contains(e.target))return;pop.hidden=true;sq.hidden=true;if(phone.matches&&side.classList.contains('open'))open(false);setTimeout(mark)},true);
addEventListener('hashchange',()=>setTimeout(mark));setInterval(dot,2000);mark();dot();
})();
