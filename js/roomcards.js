// การ์ดห้องเรียนจัดวางแบบ Pinterest และเอฟเฟกต์ชี้เมาส์แบบเบาๆ
(()=>{
const css=document.createElement('style');
css.textContent=`
#rmp .rm-grid{display:block;columns:2;column-gap:12px}
@media(min-width:720px){#rmp .rm-grid{columns:3}}
#rmp .rm-empty{column-span:all}
#rmp .rm-card{display:block;width:100%;aspect-ratio:auto;min-height:130px;margin:0 0 12px;break-inside:avoid;border-radius:20px;border:2px solid rgba(180,200,190,.18);background:linear-gradient(45deg,#111713,#1d2a22);box-shadow:0 0 20px rgba(0,0,0,.3)}
#rmp .rm-card>img{display:block;width:100%;height:auto;min-height:130px;max-height:420px;object-fit:cover}
#rmp .rm-cap{text-align:center;padding:36px 10px 12px}
#rmp .rm-cap b{font-size:16px;font-weight:700;color:#eafff2}
#rmp .rm-cap small{font-size:12px;color:#c6d3cc}
/* ชี้เมาส์: ขอบเขียว ยกขึ้นเล็กน้อย เอียง 3D เบาๆ ไม่มีแสงวิ่ง */
#rmp .rm-card,.card.sx{transition:transform .25s ease-out,translate .2s,border-color .2s,box-shadow .2s}
#rmp .rm-card:hover,#rmp .rm-card:focus-visible{translate:0 -2px;border-color:var(--g2)}
/* ขอบตามสีคลาส: คลาสหลักเขียว คลาสรองเหลือง */
/* ตารางเรียน: เอียงเฉพาะแผ่นพื้นหลังและกรอบ (::before) เนื้อหาอยู่ตรง ตัวอักษรจึงไม่เบลอ */
#m .card.sx:not(.past):not(.cx){isolation:isolate;background:transparent;border-color:transparent;box-shadow:none;transform:none}
#m .card.sx:not(.past):not(.cx)::before{content:"";position:absolute;inset:-1px -1px -1px -4px;z-index:-1;border:1px solid var(--line);border-left:4px solid var(--ac);border-radius:14px;background:var(--panel);transform:var(--tl,none);transition:transform .25s ease-out,border-color .2s;pointer-events:none}
#m .card.sx.sx-next:not(.past):not(.cx)::before{border-color:var(--g2);border-left-color:var(--ac)}
#m .card.sx:not(.past):not(.cx):hover::before{border-color:var(--ac)}
/* เฉพาะการ์ดห้องเรียน: ตามเมาส์ไวขึ้น */
#rmp .rm-card{transition:transform .14s ease-out,translate .2s,border-color .2s,box-shadow .2s}
/* ปกติมีแค่ขอบหน้าตามประเภทคลาส ขอบด้านอื่นขึ้นตอนชี้ ("ถัดไป" ดูจากป้าย) */
#m .card.sx:not(.past):not(.cx)::before,#m .card.sx.sx-next:not(.past):not(.cx)::before{border-color:transparent;border-left-color:var(--ac)}
#m .card.sx:not(.past):not(.cx):hover::before{border-color:var(--ac)}
#m .card.sx.past,#m .card.sx.cx{border-color:transparent;border-left-color:var(--ac)}#m .card.sx.past:hover,#m .card.sx.cx:hover{border-color:var(--ac)}
/* ปุ่มแก้ไขสถานที่: เหลือแค่ดินสอ ไม่มีวงกลม (ยังกดได้ในพื้นที่เท่าเดิม) */
#rmp .rm-card .rm-pen{border:0;background:none;box-shadow:none;font-size:18px;text-shadow:0 0 4px #000,0 0 8px #000}
/* ปุ่มปิดหน้ารายละเอียดสถานที่และหน้าดูรูป: ไม่มีวงกลม */
#rmd .rm-box .rm-x,#lbx.rm-x{border:0;background:none;box-shadow:none;color:#fff;font-size:26px;text-shadow:0 0 4px #000,0 0 8px #000}
/* ปุ่มดินสอและ ✕ ทุกหน้า: ไม่มีวงกลมหรือกรอบ (ยกเว้นหน้าต่างเพิ่มคลาส/แก้ไขรายการ #ed) */
#m .card .rb,#m .card .rb:hover{border:0!important;background:none!important;box-shadow:none!important;text-shadow:0 0 4px rgba(0,0,0,.6)}
#rlp .rl-box button[data-be]{border:0;background:none;box-shadow:none}
#rg .top button[data-a=x]{border:0;background:none;box-shadow:none}
#rlf .rl-pics button[data-rm]{border:0;background:none;box-shadow:none;font-size:20px;text-shadow:0 0 4px #000,0 0 8px #000}
@media(prefers-reduced-motion:reduce){#rmp .rm-card,.card.sx{transition:none;translate:none!important;transform:none!important}#m .card.sx::before{transform:none!important}}`;
document.head.appendChild(css);
/* เอียงตามตำแหน่งเมาส์แบบต่อเนื่อง องศาน้อยเพื่อไม่ให้เวียนหัว */
function tilt(c,x,y){
 if(c.dataset.tilt)return;c.dataset.tilt=1;
 c.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const r=c.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5;
  const t=`perspective(900px) rotateX(${(-v*2*x).toFixed(2)}deg) rotateY(${(u*2*y).toFixed(2)}deg)`;
  if(c.classList.contains('sx'))c.style.setProperty('--tl',t);else c.style.transform=t});
 c.addEventListener('pointerleave',()=>{c.style.transform='';c.style.removeProperty('--tl')});
}
const dress=()=>{document.querySelectorAll('#rmp .rm-card').forEach(c=>tilt(c,6,6));
 document.querySelectorAll('#m .card.sx:not(.past):not(.cx)').forEach(c=>tilt(c,3,2))};
new MutationObserver(dress).observe($('#m'),{childList:true,subtree:true});
dress();
})();
