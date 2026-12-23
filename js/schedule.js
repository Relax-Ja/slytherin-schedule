// หน้าตารางเรียนแบบเส้นเวลา (แทน sched() เดิมใน app.js)
(()=>{
const SD=['จ.','อ.','พ.','พฤ.','ศ.','ส.','อา.'];
const css=document.createElement('style');
css.textContent=`
.sx-row{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin:12px 0 0}
.sx-b{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;min-height:52px;padding:4px 0;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--txt);cursor:pointer}
.sx-b.on{background:var(--g);border-color:var(--g2);color:#fff}.sx-b>b,.sx-b>small,.sx-dots{pointer-events:none}
.sx-b .tstar{position:absolute;top:2px;right:2px;margin:0;transform:scale(.7)}
.sx-dots{display:flex;gap:3px;height:6px}.sx-dots i{width:6px;height:6px;border-radius:50%;background:var(--g2)}.sx-b.on .sx-dots i{background:#fff}
.sx-head{display:flex;justify-content:space-between;align-items:center;margin:22px 0 12px}
.sx-it{display:grid;grid-template-columns:48px 14px minmax(0,1fr);gap:8px;text-align:left}.sx-tm{padding-top:16px;font-weight:600;font-variant-numeric:tabular-nums}
.sx-ln{position:relative}.sx-ln::before{content:"";position:absolute;left:6px;top:0;bottom:0;width:2px;background:var(--line)}.sx-ln::after{content:"";position:absolute;left:1px;top:21px;width:8px;height:8px;border-radius:50%;border:2px solid var(--g2);background:var(--panel)}
.card.sx{display:block;position:relative;margin:0 0 12px;padding:14px 16px;border:1px solid var(--line);border-left:4px solid var(--g2);border-radius:14px;background:var(--panel);color:var(--txt);text-align:left}
.card.sx.sec{border-left-color:#c9b97a}.card.sx.nx{border-color:var(--g2)}.card.sx.sec.nx{border-left-color:#c9b97a}
.sx .hd{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding-right:44px}.sx .badge{position:static}
.sx-tag{font-size:12px;border-radius:99px;padding:2px 10px;background:var(--g);color:#fff}
.card.sx .sx-stamp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(78%,360px);height:auto;max-height:90%;object-fit:contain;margin:0;z-index:2;pointer-events:none;opacity:.95}
.sx .sj{font-size:19px;font-weight:700;margin:8px 0 2px;overflow-wrap:anywhere}.sx .sj small,.sx .mu,.sx .inf small{font-weight:400;font-size:13px;opacity:.65}
.sx .inf{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:12px}.sx .inf small{display:block}
.sx .map{display:flex;justify-content:flex-start;align-items:center;gap:8px}.sx .map .rtb{flex:none;margin:0}
.sx .note{margin-top:12px;padding:8px 12px;border-radius:10px;background:rgba(127,140,132,.14);font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}
.card.sx .thumbs{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;padding:0}.card.sx .thumbs img{flex:none;width:180px!important;max-width:100%;height:120px!important;object-fit:cover;border-radius:10px;cursor:zoom-in}
@media(max-width:640px){.card.sx .thumbs img{width:calc(50% - 4px)!important;height:96px!important}.card.sx .thumbs img:only-child{width:180px!important;height:120px!important}}
.sx.cx .sj,.sx.cx .tt{text-decoration:line-through;opacity:.55}`;
document.head.appendChild(css);
const today=()=>dnum(new Date());
const card=(x,nx)=>`<div class="card sx${tp(x.type)=='คลาสรอง'?' sec':''}${past(x)?' past':''}${x.cancel?' cx':''}${nx?' nx':''}" data-id="${x.id}"><button class="rb" aria-label="แก้ไขรายการ">✎</button>
<div class="hd"><span class="badge">${esc(tp(x.type))}</span>${nx?'<span class="sx-tag">ถัดไป</span>':''}</div>${x.cancel?'<img class="sx-stamp" src="assets/cancel-stamp.png" alt="ยกเลิกคลาส">':''}
<div class="sj">${esc(x.subject)}${x.major?` <small>(เอก : ${esc(x.major)})</small>`:''}</div>${x.topic?`<div>${esc(x.topic)}</div>`:''}
<div class="mu"><span class="tt">${esc(x.time)||'-'}</span> · ${fmtD(x.day)}</div>
<div class="inf"><div><small>สอนโดย</small>${esc(x.teacher)||'-'}</div><div><div class="map"><div><small>สถานที่</small>${esc(x.loc)||'-'}</div>${x.loc?`<button class="rtb" data-rt="${esc(x.loc)}">${IC.pin}<span>ดูเส้นทาง</span></button>`:''}</div>
${x.imgs&&x.imgs.length?`<div class="thumbs">${x.imgs.map((s,i)=>`<img src="${s}" alt="รูปสถานที่ ${i+1}" onerror="imgErr(this)" data-zoom="${x.id}:${i}">`).join('')}</div>`:''}</div></div>
${x.note?`<div class="note">📝 ${esc(x.note)}</div>`:''}</div>`;
sched=function(){
 const all=D[year],l=all.filter(x=>x.day==dayi&&x.wk==wk).sort(sortT),start=(wk-1)*7;
 const next=year==MY?all.filter(x=>!x.cancel&&!past(x)).sort((a,b)=>a.wk-b.wk||a.day-b.day||a.time.localeCompare(b.time))[0]:null;
 const days=SD.map((n,i)=>{const c=all.filter(x=>x.day==i&&x.wk==wk).length,d=new Date(2026,10,16+start+i).getDate();
  return `<div class="sx-b${i==dayi?' on':''}" data-d="${i}" role="button" aria-label="${DAYS[i]} ${c} คลาส"><small>${n}</small><b>${d}</b><span class="sx-dots">${'<i></i>'.repeat(Math.min(c,4))}</span></div>`}).join('');
 const years=[1,2,3,4,5,6,7].map(y=>`<div class="sx-b${y==year?' on':''}" data-y="${y}" role="button" aria-label="ชั้นปี ${y}"><b>${y}</b>${STARB(y)}</div>`).join('');
 $('#m').innerHTML=wbar()+`<div class="sx-row">${years}</div><div class="sx-row">${days}</div>
<div class="bar" hidden><button id="exp">บันทึกตาราง</button></div>
<div id="sched" style="padding:0"><div class="sx-head"><h1 style="margin:0;font-size:18px">ชั้นปี ${year} · ${DAYS[dayi]} · ${l.length?l.length+' คลาส':'ไม่มีเรียน'}</h1><button class="ghost" type="button" id="sx-today">วันนี้</button></div>
<div class="items" style="padding:0">${l.length?l.map(x=>`<div class="sx-it"><div class="sx-tm">${esc((String(x.time).match(/\d{1,2}[:.]\d{2}/)||['-'])[0])}</div><div class="sx-ln"></div>${card(x,next&&next.id==x.id)}</div>`).join(''):'<div class="empty">ไม่มีเรียน</div>'}</div></div>
<button data-add="${dayi}" style="margin-top:12px">+ เพิ่มรายการ</button>`;
 $('#sx-today').onclick=e=>{e.stopPropagation();const n=Math.max(0,today());wk=Math.floor(n/7)+1;dayi=n%7;render()};
};
if(page=='schedule')render();
})();
