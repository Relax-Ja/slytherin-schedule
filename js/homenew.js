// หน้าหลักแบบใหม่: จัดหน้าที่ home() ใน app.js วาดไว้ใหม่ ปุ่มและการทำงานเดิมยังใช้ได้
(()=>{
const css=document.createElement('style');
css.textContent=`
html:not([data-theme=light]) body:has(#hn){--bg:#030c08;--panel:#0b1c13;--line:#2b4636;--g:#1d4a30;--g2:#4f9a6c;background:#030c08}
main:has(#hn){position:relative;max-width:1180px;margin-inline:auto}
main:has(#hn)::before{content:"";position:absolute;top:0;right:0;width:min(970px,100%);height:420px;pointer-events:none;background:url(assets/ann/hero.jpg?v=3) right top/cover no-repeat;-webkit-mask:linear-gradient(90deg,transparent,#000 40%),linear-gradient(#000 55%,transparent 95%);-webkit-mask-composite:source-in;mask-composite:intersect}
html[data-theme=light] main:has(#hn)::before{opacity:.22}
main:has(#hn)>*{position:relative}
#m #nx,#m .bar>.sub,#m .bar #exp_home{display:none}
#hn{text-align:left;padding:40px 0 22px}
#hn .eye{font-size:12px;letter-spacing:.2em;color:var(--mut)}
#hn h1{margin:6px 0;font:500 clamp(28px,4.6vw,50px)/1.4 'Noto Serif Thai',serif;text-align:left}#hn h1 em{font-style:normal;color:var(--g2)}
#hn p{margin:0;color:var(--txt);opacity:.85}
.hn-top{display:grid;grid-template-columns:minmax(0,1fr) 297px;gap:24px;text-align:left}
.hn-box{border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--panel) 90%,transparent)}
.hn-next{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center;padding:20px 24px}
.hn-tag{display:inline-block;border:1px solid #a58b3c;color:#b8952c;border-radius:99px;padding:0 12px;font-size:13px}
.hn-sj{margin:8px 0 2px;font:600 24px 'Noto Serif Thai',serif;overflow-wrap:anywhere}.hn-mu{color:var(--mut);font-size:14px}
.hn-go{display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-end;align-self:stretch;gap:18px;margin:0 -10px -8px 0}
.hn-cd{font-size:28px;font-weight:600;color:var(--g2)}
#m .hn-go button{min-height:36px;margin:0;padding:2px 12px;font-size:13px;border:1px solid var(--line);border-radius:11px;background:var(--panel);color:var(--txt)}
.hn-side{padding:12px;display:flex;flex-direction:column;justify-content:center}
#m .hn-side button{display:flex;justify-content:space-between;width:100%;min-height:44px;margin:0;padding:0 14px;border:0;border-radius:10px;background:none;color:var(--txt);text-align:left;align-items:center}
#m .hn-side button:hover{background:var(--g);color:#fff}
.hn-h{display:flex;align-items:center;gap:13px;margin:26px 0 12px;font:600 20px 'Noto Serif Thai',serif;white-space:nowrap}.hn-h::after{content:"";flex:1;border-top:1px solid var(--line)}
.hn-help{display:none;margin:14px 0 0;padding:10px 16px;border:1px dashed #a58b3c;border-radius:12px;text-align:left;font-size:14px}body.editing .hn-help{display:block}
#m:has(#hn) .nt{border:1px solid #a58b3c!important;border-radius:13px;padding:12px 18px!important;margin:16px 0 0!important;text-align:left;background:color-mix(in srgb,var(--panel) 90%,transparent)!important}
#m:has(#hn) .nc-row{margin:16px 0 0}#m:has(#hn) .nc-row>.nt{margin:0!important;flex:1}
/* เลือกสัปดาห์: ‹ สัปดาห์ที่ N ⌄ › ไม่มีบรรทัดวันที่ (บอกไว้ใต้ชื่อหน้าแล้ว) */
#m:has(#hn) .wbar{justify-content:flex-start;align-items:center;gap:6px;margin:0 0 12px}
#m:has(#hn) .wbar .sub{display:none}
#m:has(#hn) .wbar>button.ghost{width:40px;min-height:44px;padding:0;border:0;background:none;font-size:22px}
#m:has(#hn) .wbar h1{display:flex;align-items:center;gap:14px;font-size:21px;cursor:pointer}
#m:has(#hn) .wbar .chev{display:grid;place-items:center;width:34px;height:34px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
#m:has(#hn) .wbar .chev svg{width:18px;height:18px}
#m .wbar .hn-today,#m .hn-all{min-height:40px;padding:0 16px;border:1px solid var(--line);border-radius:14px;background:var(--panel);color:var(--txt)}
#m tr.hn-empty{display:none}body.editing #m tr.hn-empty,#m.hn-showall tr.hn-empty{display:table-row}
.hn-tip{padding:8px 12px;font-size:13px;color:var(--mut);text-align:left}
.hn-note{color:var(--mut);font-size:14px;text-align:left}body.editing .hn-note{display:none}
body.editing #m:has(#hn) .chip{border-style:dashed;border-left-style:solid;cursor:pointer}body.editing #m:has(#hn) .chip .cs::after{content:" ✎"}
@media(max-width:860px){.hn-top{grid-template-columns:minmax(0,1fr)}.hn-go{flex-basis:100%;align-items:flex-start;margin:0;gap:8px}#hn{padding-top:64px}main:has(#hn)::before{opacity:.45;height:260px}}`;
document.head.appendChild(css);
const m=$('#m');let showAll=false,timer=0,lastMY=-1;
const el=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;return d};
const time=x=>(String(x.time).match(/\d{1,2}[:.]\d{2}/)||[''])[0];
const at=x=>{const [h,mi]=(time(x)||'23:59').split(/[:.]/).map(Number),d=new Date(2026,10,16+(x.wk-1)*7+x.day);d.setHours(h<5?h+24:h,mi,0,0);return +d};
function nextClass(){
 const l=[];(MY?[MY]:[1,2,3,4,5,6,7]).forEach(y=>D[y].forEach(x=>{if(!x.cancel&&!past(x))l.push({...x,y})}));
 return l.sort((a,b)=>at(a)-at(b))[0];
}
const left=x=>{const s=Math.floor((at(x)-Date.now())/60000);if(s<=0)return'กำลังเรียน';const d=Math.floor(s/1440),h=Math.floor(s/60)%24;return'อีก '+(d?d+' วัน '+h+' ชม.':(h?h+' ชม. ':'')+s%60+' นาที')};
function nextHtml(){
 const x=nextClass();if(!x)return'<div><span class="hn-tag">คลาสถัดไป</span><div class="hn-sj">ยังไม่มีคลาสถัดไป</div></div>';
 return `<div><span class="hn-tag">คลาสถัดไป · ปี ${x.y}</span><div class="hn-sj">${esc(x.subject)}</div><div class="hn-mu">${x.topic?'หัวข้อ: '+esc(x.topic)+' · ':''}${DAYS[x.day]} ${esc(time(x))}${x.loc?' · '+esc(x.loc):''}</div></div><div class="hn-go"><div class="hn-cd">${left(x)}</div>${x.loc?`<button type="button" data-rt="${esc(x.loc)}">📍 ดูเส้นทาง</button>`:''}</div>`;
}
function dress(){
 const table=m.querySelector('table.ov7');
 if(page!='home'||!table||m.querySelector('#hn'))return;
 /* ติดดาวหรือเอาดาวออก: ตารางแสดงตามปีที่ติดดาว (ยังเลือกดูปีอื่นจากรายการได้) */
 if(MY!==lastMY){lastMY=MY;if(hy!=MY){hy=MY;hyOpen=0;render();return}}
 const pick=m.querySelector('.ybtn>span:not(.tstar):not(.ycv)');
 if(pick)pick.textContent=!hy?(MY?'ทุกชั้นปี':'☆ เลือกปีของฉัน'):hy==MY?'ปีของฉัน: ปี '+hy:'ชั้นปี '+hy;
 const menu=m.querySelector('.ymenu');
 if(menu){const tip=el('hn-tip','กด ☆ เพื่อตั้งเป็นปีของฉัน');menu.prepend(tip)}
 const head=m.firstElementChild,range=rng();
 head.id='hn';head.removeAttribute('style');
 head.innerHTML=`<div class="eye">SLYTHERIN 2015</div><h1>ตารางเรียน<em>บ้านสลิธีริน</em></h1><p>ประจำปี 2015 · สัปดาห์ที่ ${wk} · ${range}</p>`;
 const top=el('hn-top',`<div class="hn-box hn-next">${nextHtml()}</div><div class="hn-box hn-side">${[['mine','☆ ชั้นปีของฉัน'],['rooms','🏰 ห้องเรียนต่างๆ'],['rules','📜 ประกาศสำคัญ']].map(([p,t])=>`<button type="button" data-hn="${p}">${t}<span>›</span></button>`).join('')}</div>`);
 head.after(top);
 const wbar=m.querySelector('.wbar'),nt=m.querySelector('.nc-row')||m.querySelector('.nt'),title=el('hn-h','ตารางประจำสัปดาห์');
 const help=el('hn-help','โหมดแก้ไข: แตะการ์ดคลาสเพื่อแก้หรือลบ · แตะ ＋ ในช่องว่างเพื่อเพิ่ม · แก้ประกาศที่ปุ่ม ⋯ ท้ายแถบ 📌');
 top.after(help);if(nt)help.after(nt);
 (nt||help).after(title);title.after(wbar);
 const today=document.createElement('button');today.type='button';today.className='hn-today';today.textContent='วันนี้';
 today.onclick=e=>{e.stopPropagation();const t=Math.max(0,dnum(new Date()));wk=Math.floor(t/7)+1;mdi=t%7;render()};
 wbar.appendChild(today);
 /* ซ่อนชั้นปีที่ไม่มีคลาส */
 const hidden=[];table.querySelectorAll('tr').forEach(tr=>{const y=tr.querySelector('td.yr');if(y&&!tr.querySelector('.chip')&&!hy){tr.classList.add('hn-empty');hidden.push(y.textContent.replace('ปี ',''))}});
 m.classList.toggle('hn-showall',showAll);
 const pills=m.querySelector('.pills');
 if(pills&&hidden.length&&!EDIT){
  const all=document.createElement('button');all.type='button';all.className='hn-all';
  const note=el('hn-note','');
  const label=()=>{all.textContent=showAll?'ซ่อนชั้นปีที่ว่าง':'แสดงทุกชั้นปี';all.setAttribute('aria-pressed',showAll);note.textContent=showAll?'':'ซ่อนชั้นปีที่ไม่มีคลาส: ปี '+hidden.join(', ')};
  all.onclick=e=>{e.stopPropagation();showAll=!showAll;m.classList.toggle('hn-showall',showAll);label()};
  pills.appendChild(all);m.querySelector('.wrap').after(note);label();
 }
}
/* ปุ่มทางลัด และในโหมดแก้ไขแตะการ์ดคลาสเพื่อแก้ได้เลย */
m.addEventListener('click',e=>{
 const s=e.target.closest('[data-hn]');if(s){e.stopPropagation();go(s.dataset.hn);return}
 const c=e.target.closest('.chip');
 if(EDIT&&page=='home'&&c&&c.dataset.id){e.stopPropagation();year=+c.dataset.y;openEd(D[year].find(v=>v.id==c.dataset.id))}
},true);
new MutationObserver(dress).observe(m,{childList:true});
timer=setInterval(()=>{const b=page=='home'&&m.querySelector('.hn-next');if(b)b.innerHTML=nextHtml()},30000);
dress();
})();
