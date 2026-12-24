// หน้า "ชั้นปีของฉัน"
(()=>{
const css=document.createElement('style');
css.textContent=`
main:has(#myp){max-width:720px;margin-inline:auto;padding:24px 16px 48px}
#myp{line-height:1.5;text-align:left}
#myp button{font:inherit;color:var(--txt);background:var(--panel);border:1px solid var(--line);border-radius:12px;min-height:44px;padding:0 14px;margin:0;cursor:pointer}
#myp button.on,#myp button.my-go{background:var(--g);border-color:var(--g2);color:#fff}
#myp h1{margin:0;font-size:24px}#myp h2{font-size:16px;margin:26px 0 10px;text-align:left}
.my-mut{color:var(--mut);font-size:14px}
.my-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.my-warn{margin-top:16px;padding:10px 14px;border-radius:12px;border:1px solid #b9433d;background:rgba(239,91,85,.14);color:#ff8d88}
.my-hero{margin-top:16px;padding:16px;border-radius:16px;background:var(--panel);border:1px solid var(--g2)}
.my-hd{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.my-tag{font-size:12px;background:var(--g);color:#fff;border-radius:99px;padding:2px 10px}
.my-cd{font-weight:700;color:var(--g2);font-variant-numeric:tabular-nums}
.my-sj{font-size:21px;font-weight:700;margin:10px 0 2px;overflow-wrap:anywhere}
.my-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}
#myp details{border:1px solid var(--line);border-radius:12px;background:var(--panel);margin:0 0 8px}
#myp summary{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px 14px;cursor:pointer;list-style:none;overflow-wrap:anywhere}
#myp summary::-webkit-details-marker{display:none}
#myp details>div{padding:0 14px 12px 76px;font-size:14px}
#myp details.my-past{filter:grayscale(1);opacity:.55}.my-cx b.my-n{text-decoration:line-through;color:var(--mut)}
.my-red{color:#ff8d88;font-size:13px}
.my-day{display:grid;grid-template-columns:64px minmax(0,1fr);gap:10px;padding:12px 0;border-top:1px solid var(--line)}
.my-empty{margin-top:16px;border:1px dashed var(--line);border-radius:14px;padding:28px 16px;text-align:center}
.my-years{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:14px}#myp .my-years button{padding:0}
html[data-theme=light] .my-warn,html[data-theme=light] .my-red{color:#b3261e}`;
document.head.appendChild(css);
let pick=0,target=0;const opened=new Set();
const date=a=>new Date(2026,10,16+a);
const abs=x=>(x.wk-1)*7+x.day;
const first=x=>(String(x.time).match(/\d{1,2}[:.]\d{2}/)||[''])[0];
const startAt=x=>{const [h,m]=(first(x)||'23:59').split(/[:.]/).map(Number),d=date(abs(x));d.setHours(h<5?h+24:h,m,0,0);return +d};
const byTime=(a,b)=>startAt(a)-startAt(b);
const short=d=>d.getDate()+' '+MN[d.getMonth()];
const full=a=>DAYS[((a%7)+7)%7]+' '+short(date(a));
const left=()=>{const s=Math.floor((target-Date.now())/1000);return s>0?`อีก ${Math.floor(s/3600)} ชม. ${Math.floor(s/60)%60} นาที ${s%60} วิ`:'กำลังเรียน'};
const years=()=>`<div class="my-years">${[1,2,3,4,5,6,7].map(y=>`<button type="button" data-my="${y}" class="${y==MY?'on':''}" aria-label="ชั้นปี ${y}">${y}</button>`).join('')}</div>`;
const row=(x,nx)=>{const gone=!x.cancel&&past(x);
 return `<details data-k="${esc(x.id)}" class="${x.cancel?'my-cx':''}${past(x)?' my-past':''}"${opened.has(String(x.id))?' open':''}><summary><b>${esc(first(x))||'-'}</b><span><b class="my-n">${esc(x.subject)}</b><div class="my-mut">${esc(x.loc)||'-'}</div></span><span class="${x.cancel?'my-red':'my-mut'}">${x.cancel?'ยกเลิก':gone?'จบแล้ว':nx?'ถัดไป':''}</span></summary><div>หัวข้อ : ${esc(x.topic)||'-'}<br>สอนโดย ${esc(x.teacher)||'-'}</div></details>`};
function draw(){
 const m=$('#m');target=0;
 if(!MY)m.innerHTML=`<div id="myp"><h1>ชั้นปีของฉัน</h1><div class="my-empty">เลือกชั้นปีของคุณ<div class="my-mut">ระบบจะจำไว้ในเครื่องนี้</div>${years()}</div></div>`;
 else{
  const t=dnum(new Date()),all=D[MY],end=Math.floor(t/7)*7+6;
  const next=all.filter(x=>!x.cancel&&!past(x)).sort(byTime)[0];
  const on=a=>all.filter(x=>abs(x)==a).sort(byTime),list=a=>on(a).map(x=>row(x,next&&next.id==x.id)).join('');
  let hero='<div class="my-empty">ยังไม่มีคลาสถัดไป</div>';
  if(next){
   const today=abs(next)<=t;if(today)target=startAt(next);
   hero=`<div class="my-hero"><div class="my-hd"><span class="my-tag">คลาสถัดไป</span><span class="my-cd"${today?' id="my-cd"':''}>${today?left():full(abs(next))}</span></div>
<div class="my-sj">วิชา : ${esc(next.subject)}</div><div>หัวข้อ : ${esc(next.topic)||'-'}</div>
<div class="my-foot"><div><b>${esc(first(next))||'-'}</b> · ${esc(next.loc)||'-'}<div class="my-mut">สอนโดย ${esc(next.teacher)||'-'}</div></div>${next.loc?`<button type="button" class="my-go" data-rt="${esc(next.loc)}">📍 ดูเส้นทาง</button>`:''}</div></div>`;
  }
  let rest='';
  for(let a=t+1;a<=end;a++)rest+=`<div class="my-day"><b>${['จ.','อ.','พ.','พฤ.','ศ.','ส.','อา.'][((a%7)+7)%7]} ${date(a).getDate()}</b><div>${list(a)||'<div class="my-mut">ไม่มีเรียน</div>'}</div></div>`;
  m.innerHTML=`<div id="myp"><div class="my-top"><div><h1>ชั้นปี ${MY} ★</h1><div class="my-mut">ชั้นปีของฉัน · ${full(t)}</div></div><button type="button" id="my-chg" aria-expanded="${!!pick}">เปลี่ยนชั้นปี</button></div>${pick?years():''}
${on(t+1).filter(x=>x.cancel).map(x=>`<div class="my-warn">⚠ พรุ่งนี้ ${esc(x.subject)} (${esc(first(x))||'-'}) ยกเลิก</div>`).join('')}
${hero}<h2>วันนี้</h2>${list(t)||'<div class="my-mut">วันนี้ไม่มีเรียน</div>'}
<h2>ที่เหลือของสัปดาห์</h2>${rest||'<div class="my-mut">หมดสัปดาห์แล้ว</div>'}</div>`;
 }
 m.querySelectorAll('details').forEach(d=>d.ontoggle=()=>d.open?opened.add(d.dataset.k):opened.delete(d.dataset.k));
 m.querySelectorAll('[data-my]').forEach(b=>b.onclick=e=>{e.stopPropagation();MY=year=+b.dataset.my;try{localStorage.setItem('slyth-my',MY)}catch(er){}pick=0;render()});
 const c=$('#my-chg');if(c)c.onclick=e=>{e.stopPropagation();pick=!pick;render()};
}
const base=render;
render=function(){
 if(page!='mine'||$('#q').value.trim())return base();
 document.querySelectorAll('nav a').forEach(a=>a.classList.remove('on'));draw();
};
setInterval(()=>{const c=page=='mine'&&target&&$('#my-cd');if(c)c.textContent=left()},1000);
})();
