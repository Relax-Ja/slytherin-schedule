// หน้าตารางเรียนแบบเส้นเวลา (แทน sched() เดิมใน app.js)
(()=>{
const SD=['จ.','อ.','พ.','พฤ.','ศ.','ส.','อา.'];
const css=document.createElement('style');
css.textContent=`
/* การ์ดหน้าหลัก: สีขอบเดียวกับหน้าตารางเรียน (หลัก=เขียว รอง=เหลือง) */
.chip.t-main{border-left-color:var(--g2)}.chip.t-sec{border-left-color:#c9b97a}html[data-theme=light] .chip.t-main{border-left-color:var(--g2)}html[data-theme=light] .chip.t-sec{border-left-color:#8a7420}
main:has(.sx-top){max-width:720px;padding:24px 16px 120px}
.sx-top{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center}
.sx-top>div>h1{margin:0;font-size:24px}.sx-mu{color:var(--mut);font-size:14px}
.sx-top .wbar{margin:0;gap:8px;flex-wrap:nowrap;text-align:center}
.sx-top .wbar>button.ghost{width:44px;min-height:44px;padding:0;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--txt)}
.sx-top .wbar h1{font-size:16px;font-weight:700}.sx-top .wbar .sub{font-size:14px}
.sx-top .chev{width:18px;height:18px;margin-left:2px;border:0;background:none}
.sx-top .wmenu{left:50%;transform:translateX(-50%);text-align:left}
.sx-row{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:14px}
.sx-b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;min-height:44px;padding:4px 0;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--txt);cursor:pointer}
.sx-b.on{background:var(--g);border-color:var(--g2);color:#fff}.sx-b>b,.sx-b>small,.sx-dots{pointer-events:none}
.sx-y{flex-direction:row}.sx-y .tstar{width:18px;height:18px;padding:0;margin:0}.sx-y:not(.on) .tstar:not(.fav){display:none}
.sx-dots{height:16px;line-height:16px;font-size:12px;font-weight:700;color:var(--g2)}.sx-b.on .sx-dots{color:#fff}
.sx-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:26px 0 12px}
.sx-it{display:grid;grid-template-columns:52px 16px minmax(0,1fr);gap:8px;text-align:left}.sx-tm{padding-top:16px;font-weight:600;font-variant-numeric:tabular-nums}
.sx-ln{position:relative}.sx-ln::before{content:"";position:absolute;left:7px;top:0;bottom:0;width:2px;background:var(--line)}.sx-ln::after{content:"";position:absolute;left:2px;top:20px;width:8px;height:8px;border-radius:50%;border:2px solid var(--g2);background:var(--bg)}
.sx-it.sx-next .sx-ln::after{background:var(--g2)}
.card.sx{--ac:var(--g2);display:block;margin:0 0 12px;padding:14px 16px;border:1px solid var(--line);border-left:4px solid var(--ac);border-radius:14px;background:var(--panel);color:var(--txt)}
.card.sx.sec{--ac:#c9b97a}html[data-theme=light] .card.sx.sec{--ac:#8a7420}
.card.sx.sx-next{border-color:var(--g2);border-left-color:var(--ac)}
.sx .hd{display:flex;justify-content:space-between;align-items:center;gap:8px}body.editing .sx .hd{padding-right:44px}
.sx .badge{position:static;font-size:12px;padding:2px 10px;background:color-mix(in srgb,var(--ac) 18%,transparent);color:var(--ac)}
.sx-tag{font-size:12px;border-radius:99px;padding:2px 10px;margin-left:8px;background:var(--g);color:#fff}
.card.sx{position:relative}.card.sx .sx-stamp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(78%,360px);height:auto;max-height:90%;object-fit:contain;margin:0;z-index:2;pointer-events:none;opacity:.95}
.sx .sj{font-size:19px;font-weight:700;margin:8px 0 2px;overflow-wrap:anywhere}.sx .sj small{font-weight:400;font-size:14px;color:var(--mut)}
.sx .inf{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:12px}.sx .inf small{display:block;font-size:12px;color:var(--mut)}
.sx .map{display:flex;justify-content:space-between;align-items:center;gap:8px}.sx .map .rtb{flex:none;margin:0;font-size:13px;padding:0 12px;white-space:nowrap}
.sx .note{margin-top:12px;padding:8px 12px;border-radius:10px;background:rgba(127,140,132,.12);font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}
.card.sx .thumbs{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0;padding:0}.card.sx .thumbs img{flex:none;width:76px;height:56px;object-fit:cover;border-radius:10px;cursor:zoom-in}
.sx-empty{border:1px dashed var(--line);border-radius:14px;padding:32px;text-align:center;color:var(--mut)}
.sx .mu{color:var(--mut);font-size:14px}#sx-today{min-height:44px;border-radius:12px;padding:0 16px;background:var(--panel);color:var(--txt)}
.card.sx .map .rtb{display:inline-flex;align-items:center;gap:4px;min-height:44px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--txt);text-decoration:none}.card.sx .rtb span{text-decoration:none;border:0}
.card.sx{container-type:inline-size}body.editing .sx .hd{min-height:40px}
.sx .bd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin-top:10px;align-items:start;overflow-wrap:anywhere}
.sx .bd .sj{margin:0 0 2px}.sx .bd small{display:block;font-size:12px;color:var(--mut)}.sx .bd .sj small{display:inline;font-size:14px}.sx .tc{margin-top:12px}
.sx .map{align-items:flex-start}
.card.sx .thumbs{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin-top:10px}.card.sx .thumbs img{width:100%!important;height:auto!important;max-height:220px;aspect-ratio:16/9}
@container (max-width:460px){.sx .bd{grid-template-columns:minmax(0,1fr)}}
.sx.cx .sj,.sx.cx .tt{text-decoration:line-through;opacity:.55}
.card.sx.cx,.card.sx.past{--ac:#8b8f8d;border-color:var(--line);border-left-color:#8b8f8d;background:color-mix(in srgb,#808080 16%,var(--panel))}
.card.sx.cx:not(.past)>.hd>div,.card.sx.cx:not(.past)>.bd,.card.sx.cx:not(.past)>.note,.card.sx.cx:not(.past)>.rb{filter:grayscale(1)}
.card.sx.past{filter:grayscale(1);opacity:.7}
/* ===== หน้าตารางเรียนแบบใหม่ ===== */
html:not([data-theme=light]) body:has(.sx-top){--bg:#030c08;--panel:#0b1c13;--line:#2b4636;--g:#1d4a30;--g2:#4f9a6c;background:#030c08}
main:has(.sx-top){position:relative;max-width:1000px;margin-inline:auto;padding:24px 16px 120px}
main:has(.sx-top)::before{content:"";position:absolute;top:0;right:0;width:min(620px,100%);height:300px;pointer-events:none;background:url(assets/ann/panel.jpg?v=3) right center/cover no-repeat;opacity:.85;-webkit-mask:linear-gradient(90deg,transparent,#000 45%),linear-gradient(#000 55%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect}
html[data-theme=light] main:has(.sx-top)::before{opacity:.18}
main:has(.sx-top)>*{position:relative}
.sx-top{display:block;text-align:left;padding:28px 0 0}
.sx-top .eye{font-size:12px;letter-spacing:.2em;color:var(--mut)}
.sx-top h1{margin:4px 0;font:500 clamp(30px,5vw,46px)/1.4 'Noto Serif Thai',serif;text-align:left}.sx-top h1 em{font-style:normal;color:var(--g2)}
.sx-pick{margin-top:20px;padding:14px;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--panel) 92%,transparent);text-align:left}
.sx-pick .wbar{justify-content:flex-start;align-items:center;flex-wrap:nowrap;gap:6px;margin:0}
.sx-pick .wbar .wpick{text-align:center}.sx-pick .wbar .sub{margin:0;font-size:14px;line-height:1.4;color:var(--mut)}.sx-pick .wbar .wpick h1{justify-content:center}
.sx-pick .wbar>button.ghost{width:40px;min-height:44px;padding:0;border:0;background:none;color:var(--txt);font-size:22px}
.sx-pick .wbar h1{display:flex;align-items:center;gap:14px;margin:0;font-size:20px;cursor:pointer}
.sx-pick .chev{display:grid;place-items:center;width:34px;height:34px;margin:0;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.sx-pick .chev svg{width:18px;height:18px;stroke-width:3}
.sx-pick .wmenu{left:50%;transform:translateX(-50%)}
.sx-lab{display:block;margin:12px 0 -8px;font-size:13px;color:var(--mut)}
.sx-y .tstar.fav,.sx-y .tstar.fav svg{color:#ffd54a;fill:#ffd54a;stroke:#ffd54a}
.sx-head{justify-content:flex-start;gap:13px;font:600 20px 'Noto Serif Thai',serif}.sx-head::after{content:"";flex:1;border-top:1px solid var(--line)}
.sx-it{display:block}
.card.sx .badge{display:inline-block;border:1px solid var(--ac);background:none;border-radius:99px;font-weight:600}
.card.sx .bd{display:block;margin-top:10px}
.card.sx .sj{margin:0 0 2px;font-size:22px}.card.sx .tp{font-size:17px;opacity:.85}
.sx dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;align-items:center;margin:12px 0 0;padding-top:12px;border-top:1px solid var(--line)}
.sx dt{color:var(--mut)}.sx dd{margin:0;overflow-wrap:anywhere}.sx dd.when{font-weight:600;font-variant-numeric:tabular-nums}
.sx dd.loc{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px}
.card.sx dd .rtb{display:inline-flex;align-items:center;gap:6px;min-height:40px;margin:-8px 0;padding:0 6px;border:0;border-radius:10px;background:none;box-shadow:none;color:var(--g2);font-size:14px;text-decoration:none;white-space:nowrap}
.card.sx dd .rtb>*{pointer-events:none}.card.sx dd .rtb svg{width:36px;height:30px;transition:transform .2s}.card.sx dd .rtb span{border:0;text-decoration:none}
.card.sx dd .rtb:hover svg,.card.sx dd .rtb:focus-visible svg{transform:translateY(-2px) scale(1.12)}
.sx-empty button{display:block;margin:12px auto 0;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:13px;background:var(--panel);color:var(--txt)}`;
document.head.appendChild(css);
const MAP='<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M2 38L11 19l12 4 12-4 11 19-11-4-12 4-12-4z" fill="#f4f1e6"/><path d="M6 34l6-12 10 3v9l-7-2zM26 26l8-3 6 11-6-2-8 3z" fill="#8cc47e"/><path d="M7 31c8-6 12 2 22-1" stroke="#62b7ea" stroke-width="3" fill="none"/><path d="M24 29C18 21 14 17 14 11a10 10 0 0120 0c0 6-4 10-10 18z" fill="#e8403f" stroke="#fff" stroke-width="2"/><circle cx="24" cy="11" r="3.8" fill="#fff"/></svg>';
const when=x=>{const t=String(x.time||'').replace(/\s*น\.?\s*$/,'').trim();return (t?esc(t)+' น.':'-')+' · '+fmtD(x.day)};
const card=(x,nx)=>`<div class="card sx${tp(x.type)=='คลาสรอง'?' sec':''}${past(x)?' past':''}${x.cancel?' cx':''}${nx?' sx-next':''}" data-id="${x.id}"><button class="rb" aria-label="แก้ไขรายการ">✎</button>
<div class="hd"><div><span class="badge">${esc(tp(x.type))}</span>${nx?'<span class="sx-tag">ถัดไป</span>':''}</div>${x.cancel?'<img class="sx-stamp" src="assets/cancel-stamp.png" alt="ยกเลิกคลาส">':''}</div>
<div class="bd"><div class="sj">วิชา : ${esc(x.subject)}${x.major?` <small>(เอก : ${esc(x.major)})</small>`:''}</div>${x.topic?`<div class="tp">หัวข้อ : ${esc(x.topic)}</div>`:''}
<dl><dt>เวลา :</dt><dd class="when"><span class="tt">${when(x)}</span></dd><dt>สถานที่ :</dt><dd class="loc">${esc(x.loc)||'-'}${x.loc?`<button type="button" class="rtb" data-rt="${esc(x.loc)}" aria-label="ดูเส้นทางไป ${esc(x.loc)}">${MAP}<span>← ดูเส้นทาง</span></button>`:''}</dd><dt>สอนโดย :</dt><dd>${esc(x.teacher)||'-'}</dd></dl></div>
${x.note?`<div class="note">📝 ${esc(x.note)}</div>`:''}</div>`;
sched=function(){
 const all=D[year],l=all.filter(x=>x.day==dayi&&x.wk==wk).sort(sortT),start=(wk-1)*7;
 const next=year==MY?all.filter(x=>!x.cancel&&!past(x)).sort((a,b)=>a.wk-b.wk||a.day-b.day||a.time.localeCompare(b.time))[0]:null;
 const days=SD.map((n,i)=>{const c=all.filter(x=>x.day==i&&x.wk==wk).length,d=new Date(2026,10,16+start+i).getDate();
  return `<div class="sx-b${i==dayi?' on':''}" data-d="${i}" role="button" aria-label="${DAYS[i]} ${c} คลาส"><small>${n}</small><b>${d}</b><span class="sx-dots">${c?'x'+c:''}</span></div>`}).join('');
 const date=d=>new Date(2026,10,16+start+d),sel=date(dayi);
 const years=[1,2,3,4,5,6,7].map(y=>`<div class="sx-b sx-y${y==year?' on':''}" data-y="${y}" role="button" aria-label="ชั้นปี ${y}"><b>${y}</b>${STARB(y)}</div>`).join('');
 const here=start+dayi,later=all.filter(x=>!x.cancel&&(x.wk-1)*7+x.day>here).sort((a,b)=>a.wk-b.wk||a.day-b.day||sortT(a,b))[0];
 const empty=`<div class="sx-empty">วันนี้ไม่มีเรียน${later?`<div class="mu">คลาสถัดไป: ${DAYS[later.day]} ${esc((String(later.time).match(/\d{1,2}[:.]\d{2}/)||[''])[0])} · ${esc(later.subject)}</div><button type="button" id="sx-go">ไปดูวันนั้น ›</button>`:'<div class="mu">ยังไม่มีคลาสถัดไป</div>'}</div>`;
 $('#m').innerHTML=`<div class="sx-top"><div class="eye">SLYTHERIN 2015</div><h1>ตาราง<em>เรียน</em></h1><div class="sx-mu">ชั้นปี ${year}${year==MY?' ★ ปีของฉัน':''}</div></div>
<div class="sx-pick">${wbar()}<div class="sx-row">${days}</div><span class="sx-lab">ชั้นปี (★ ปีของฉัน)</span><div class="sx-row">${years}</div></div>
<div class="bar" hidden><button id="exp">บันทึกตาราง</button></div>
<div id="sched" style="padding:0"><div class="sx-head">${DAYS[dayi]} ${sel.getDate()} ${MN[sel.getMonth()]} · ${l.length?l.length+' คลาส':'ไม่มีเรียน'}</div>
<div class="items" style="padding:0">${l.length?l.map(x=>`<div class="sx-it">${card(x,next&&next.id==x.id)}</div>`).join(''):empty}</div></div>
<button data-add="${dayi}" style="margin-top:12px">+ เพิ่มรายการ</button>`;
 $('#m').querySelectorAll('.sx-y').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-star]')&&year==+b.dataset.y)return;e.stopPropagation();year=+b.dataset.y;render()});
 const g=$('#sx-go');if(g)g.onclick=e=>{e.stopPropagation();wk=later.wk;dayi=later.day;render()};
};
if(page=='schedule')render();
})();
