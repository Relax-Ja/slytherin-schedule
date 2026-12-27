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
/* ชี้เมาส์: ขอบเขียว ยกขึ้นเล็กน้อย ไม่เอียง ไม่มีแสงวิ่ง */
#rmp .rm-card,.card.sx{transition:translate .2s,border-color .2s,box-shadow .2s}
#rmp .rm-card:hover,#rmp .rm-card:focus-visible{translate:0 -2px;border-color:var(--g2);box-shadow:0 6px 20px rgba(63,191,108,.18)}
.card.sx:not(.past):not(.cx):hover{border-color:var(--g2);border-left-color:var(--ac);box-shadow:0 4px 16px rgba(63,191,108,.14)}
@media(prefers-reduced-motion:reduce){#rmp .rm-card,.card.sx{transition:none;translate:none!important}}`;
document.head.appendChild(css);
})();
