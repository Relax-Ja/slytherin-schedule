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
.card.sx.past{filter:grayscale(1);opacity:.7}`;
document.head.appendChild(css);
const today=()=>dnum(new Date());
const card=(x,nx)=>`<div class="card sx${tp(x.type)=='คลาสรอง'?' sec':''}${past(x)?' past':''}${x.cancel?' cx':''}${nx?' sx-next':''}" data-id="${x.id}"><button class="rb" aria-label="แก้ไขรายการ">✎</button>
<div class="hd"><div><span class="badge">${esc(tp(x.type))}</span>${nx?'<span class="sx-tag">ถัดไป</span>':''}</div>${x.cancel?'<img class="sx-stamp" src="assets/cancel-stamp.png" alt="ยกเลิกคลาส">':''}</div>
<div class="bd"><div>
<div class="sj">วิชา : ${esc(x.subject)}${x.major?` <small>(เอก : ${esc(x.major)})</small>`:''}</div>${x.topic?`<div class="tp">หัวข้อ : ${esc(x.topic)}</div>`:''}
<div class="mu">🕕 <span class="tt">${esc(x.time)||'-'}</span> · ${fmtD(x.day)}</div>
<div class="tc"><small>สอนโดย</small>${esc(x.teacher)||'-'}</div></div>
<div><div class="map"><div><small>สถานที่</small>${esc(x.loc)||'-'}</div>${x.loc?`<button class="rtb" data-rt="${esc(x.loc)}">${IC.pin}<span>ดูเส้นทาง</span></button>`:''}</div>
${x.imgs&&x.imgs.length?`<div class="thumbs">${x.imgs.map((s,i)=>`<img src="${esc(s)}" alt="รูปสถานที่ ${i+1}" onerror="imgErr(this)" data-zoom="${x.id}:${i}">`).join('')}</div>`:''}</div></div>
${x.note?`<div class="note">📝 ${esc(x.note)}</div>`:''}</div>`;
sched=function(){
 const all=D[year],l=all.filter(x=>x.day==dayi&&x.wk==wk).sort(sortT),start=(wk-1)*7;
 const next=year==MY?all.filter(x=>!x.cancel&&!past(x)).sort((a,b)=>a.wk-b.wk||a.day-b.day||a.time.localeCompare(b.time))[0]:null;
 const days=SD.map((n,i)=>{const c=all.filter(x=>x.day==i&&x.wk==wk).length,d=new Date(2026,10,16+start+i).getDate();
  return `<div class="sx-b${i==dayi?' on':''}" data-d="${i}" role="button" aria-label="${DAYS[i]} ${c} คลาส"><small>${n}</small><b>${d}</b><span class="sx-dots">${c?'x'+c:''}</span></div>`}).join('');
 const date=d=>new Date(2026,10,16+start+d),sel=date(dayi);
 const years=[1,2,3,4,5,6,7].map(y=>`<div class="sx-b sx-y${y==year?' on':''}" data-y="${y}" role="button" aria-label="ชั้นปี ${y}"><b>${y}</b>${STARB(y)}</div>`).join('');
 $('#m').innerHTML=`<div class="sx-top"><div><h1>ตารางเรียน</h1><div class="sx-mu">ชั้นปี ${year}${year==MY?' ★ ปีของฉัน':''}</div></div>${wbar()}</div>
<div class="sx-row">${days}</div><div class="sx-row">${years}</div>
<div class="bar" hidden><button id="exp">บันทึกตาราง</button></div>
<div id="sched" style="padding:0"><div class="sx-head"><b>${DAYS[dayi]} ${sel.getDate()} ${MN[sel.getMonth()]} · ${l.length?l.length+' คลาส':'ไม่มีเรียน'}</b><button class="ghost" type="button" id="sx-today">วันนี้</button></div>
<div class="items" style="padding:0">${l.length?l.map(x=>`<div class="sx-it${next&&next.id==x.id?' sx-next':''}"><div class="sx-tm">${esc((String(x.time).match(/\d{1,2}[:.]\d{2}/)||['-'])[0])}</div><div class="sx-ln"></div>${card(x,next&&next.id==x.id)}</div>`).join(''):'<div class="sx-empty">ไม่มีเรียนวันนี้ เลือกวันที่มีจุดเพื่อดูคลาส</div>'}</div></div>
<button data-add="${dayi}" style="margin-top:12px">+ เพิ่มรายการ</button>`;
 $('#m').querySelectorAll('.sx-y').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-star]')&&year==+b.dataset.y)return;e.stopPropagation();year=+b.dataset.y;render()});
 $('#sx-today').onclick=e=>{e.stopPropagation();const n=Math.max(0,today());wk=Math.floor(n/7)+1;dayi=n%7;render()};
};
if(page=='schedule')render();
})();
