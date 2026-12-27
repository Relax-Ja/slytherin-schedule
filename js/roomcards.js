// การ์ดห้องเรียนแบบ 3D และจัดวางแบบ Pinterest (ใช้คู่กับ rooms.js)
(()=>{
const css=document.createElement('style');
css.textContent=`
#rmp .rm-grid{display:block;columns:2;column-gap:12px}
@media(min-width:720px){#rmp .rm-grid{columns:3}}
#rmp .rm-empty{column-span:all}
#rmp .rm-card{display:block;width:100%;aspect-ratio:auto;min-height:130px;margin:0 0 12px;break-inside:avoid;border-radius:20px;border:2px solid rgba(180,200,190,.18);background:linear-gradient(45deg,#111713,#1d2a22);box-shadow:0 0 20px rgba(0,0,0,.3),inset 0 0 20px rgba(0,0,0,.2);user-select:none;-webkit-user-select:none;transition:transform .7s,filter .3s,border-color .3s;will-change:transform}
#rmp .rm-card>img{display:block;width:100%;height:auto;min-height:130px;max-height:420px;object-fit:cover}
#rmp .rm-card:hover,#rmp .rm-card:focus-visible{transition:transform .125s ease-in-out,filter .3s;filter:brightness(1.1);border-color:var(--g2)}
#rmp .rm-card:active{scale:.95}
#rmp .rm-cap{z-index:2;text-align:center;padding:36px 10px 12px}
#rmp .rm-cap b{font-size:16px;font-weight:800;letter-spacing:1px;color:#eafff2;text-shadow:0 0 12px rgba(63,191,108,.7)}
#rmp .rm-cap small{font-size:12px;letter-spacing:.5px;color:#c6d3cc}
#rmp .rm-pen{z-index:3}
.fx,.fx>*,.fx i{position:absolute;pointer-events:none}.fx{inset:0;z-index:1;overflow:hidden}
.fx .gl{inset:0;background:linear-gradient(125deg,transparent 0%,rgba(255,255,255,.05) 45%,rgba(255,255,255,.14) 50%,rgba(255,255,255,.05) 55%,transparent 100%);opacity:0;transition:opacity .3s}
.fx .ln{left:0;width:100%;height:1px;background:linear-gradient(90deg,transparent,rgba(63,191,108,.55),transparent);transform:scaleX(0)}
.fx .gw{width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(63,191,108,.45),transparent 70%);filter:blur(15px);opacity:0;transition:opacity .3s}
.fx .pt{width:3px;height:3px;border-radius:50%;background:#7dffb0;opacity:0}
.fx .cn{width:15px;height:15px;border:2px solid rgba(192,204,197,.45);transition:.3s}
.fx .sc{inset:0;background:linear-gradient(transparent,rgba(63,191,108,.14),transparent);transform:translateY(-100%)}
:is(.rm-card,.card.sx):is(:hover,:focus-visible) .fx :is(.gl,.gw){opacity:1}
:is(.rm-card,.card.sx):is(:hover,:focus-visible) .fx .cn{border-color:#3fbf6c;box-shadow:0 0 10px rgba(63,191,108,.55)}
:is(.rm-card,.card.sx):is(:hover,:focus-visible) .fx .ln{animation:rcLine 3s linear infinite var(--d)}
:is(.rm-card,.card.sx):is(:hover,:focus-visible) .fx .pt{animation:rcDot 2s infinite}
:is(.rm-card,.card.sx):is(:hover,:focus-visible) .fx .sc{animation:rcScan 2s linear infinite}
@keyframes rcLine{0%,100%{transform:scaleX(0);opacity:0}50%{transform:scaleX(1);opacity:1}}
@keyframes rcDot{0%{transform:translate(0,0);opacity:0}50%{opacity:1}100%{transform:translate(var(--x),var(--y));opacity:0}}
@keyframes rcScan{to{transform:translateY(100%)}}
@media(prefers-reduced-motion:reduce){#rmp .rm-card{transform:none!important;transition:none}.fx .ln,.fx .pt,.fx .sc{display:none}}`;
css.textContent+=`
.card.sx{transition:transform .7s,border-color .3s;will-change:transform}
.card.sx:hover{transition:transform .125s ease-in-out,border-color .3s;border-color:var(--g2);border-left-color:var(--ac)}
.card.sx>.fx{border-radius:inherit}.card.sx:active{scale:.99}
@media(prefers-reduced-motion:reduce){.card.sx{transform:none!important;transition:none}}`;
document.head.appendChild(css);
const at=(cls,st)=>`<i class="${cls}" style="${st}"></i>`;
const FX='<i class="gl"></i>'
 +[20,40,60,80].map((t,i)=>at('ln',`top:${t}%;--d:${[0,1,2,1.5][i]}s;transform-origin:${i%2?'right':'left'}`)).join('')
 +['top:-20px;left:-20px','top:30%;right:-30px','bottom:-20px;left:30%'].map(s=>at('gw',s)).join('')
 +[['40%','20%',30,-30],['60%','80%',-30,-30],['20%','40%',15,30],['80%','60%',-15,30],['30%','60%',30,15],['70%','40%',-30,15]].map(([t,l,x,y])=>at('pt',`top:${t};left:${l};--x:${x}px;--y:${y}px`)).join('')
 +['top:10px;left:10px;border-right:0;border-bottom:0','top:10px;right:10px;border-left:0;border-bottom:0','bottom:10px;left:10px;border-right:0;border-top:0','bottom:10px;right:10px;border-left:0;border-top:0'].map(s=>at('cn',s)).join('')
 +'<i class="sc"></i>';
/* เอียงตามเมาส์เป็นตาราง 5×5 (การ์ดตารางเรียนเอียงน้อยกว่า เพื่อให้อ่านและกดปุ่มง่าย) */
function fit(c,x,y){
 if(c.querySelector(':scope>.fx'))return;
 const fx=document.createElement('span');fx.className='fx';fx.setAttribute('aria-hidden','true');fx.innerHTML=FX;c.appendChild(fx);
 c.onpointermove=e=>{if(e.pointerType!='mouse')return;const r=c.getBoundingClientRect(),cell=v=>Math.max(0,Math.min(4,Math.floor(v*5)))-2;
  c.style.transform=`perspective(800px) rotateX(${-cell((e.clientY-r.top)/r.height)*x}deg) rotateY(${cell((e.clientX-r.left)/r.width)*y}deg)`};
 c.onpointerleave=()=>c.style.transform='';
}
/* คลาสที่ยกเลิกหรือเลยเวลาแล้วเป็นสีเทานิ่งๆ จึงไม่ใส่เอฟเฟกต์ */
const dress=()=>{document.querySelectorAll('#rmp .rm-card').forEach(c=>fit(c,10,5));
 document.querySelectorAll('#m .card.sx:not(.past):not(.cx)').forEach(c=>fit(c,3,1.5))};
new MutationObserver(dress).observe($('#m'),{childList:true,subtree:true});
dress();
})();
