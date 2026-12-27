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
#rmp .rm-card:hover,#rmp .rm-card:focus-visible{translate:0 -2px;border-color:var(--g2);box-shadow:0 6px 20px rgba(63,191,108,.18)}
.card.sx:not(.past):not(.cx):hover{border-color:var(--g2);border-left-color:var(--ac);box-shadow:0 4px 16px rgba(63,191,108,.14)}
/* เฉพาะการ์ดห้องเรียน: ตามเมาส์ไวขึ้น */
#rmp .rm-card{transition:transform .14s ease-out,translate .2s,border-color .2s,box-shadow .2s}
@media(prefers-reduced-motion:reduce){#rmp .rm-card,.card.sx{transition:none;translate:none!important;transform:none!important}}`;
document.head.appendChild(css);
/* เอียงตามตำแหน่งเมาส์แบบต่อเนื่อง องศาน้อยเพื่อไม่ให้เวียนหัว */
function tilt(c,x,y){
 if(c.dataset.tilt)return;c.dataset.tilt=1;
 c.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const r=c.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(900px) rotateX(${(-v*2*x).toFixed(2)}deg) rotateY(${(u*2*y).toFixed(2)}deg)`});
 c.addEventListener('pointerleave',()=>c.style.transform='');
}
const dress=()=>{document.querySelectorAll('#rmp .rm-card').forEach(c=>tilt(c,6,6));
 document.querySelectorAll('#m .card.sx:not(.past):not(.cx)').forEach(c=>tilt(c,3,2))};
new MutationObserver(dress).observe($('#m'),{childList:true,subtree:true});
dress();
})();
