// หน้าห้องเรียนและสถานที่ + หน้าดูรูปแบบไม่มีแถบเมนู
(()=>{
const css=document.createElement('style');
css.textContent=`
main:has(#rmp){max-width:900px;margin-inline:auto;padding:24px 16px 120px}
#rmp h1{margin:0 0 14px;font-size:24px;text-align:left}
#rm_q{box-sizing:border-box;width:100%;min-height:44px;margin:0;padding:0 14px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--txt);font:inherit}
.rm-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 16px}
.rm-chips button,.rm-btn{font:inherit;min-height:44px;margin:0;padding:0 16px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--txt);cursor:pointer}
.rm-chips button.on,.rm-btn.go{background:var(--g);border-color:var(--g2);color:#fff}
.rm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media(min-width:720px){.rm-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.rm-card{position:relative;aspect-ratio:4/3;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:var(--panel);cursor:pointer}
.rm-card:hover,.rm-card:focus-visible{border-color:var(--g2)}
.rm-card img{width:100%;height:100%;object-fit:cover}
.rm-cap{position:absolute;left:0;right:0;bottom:0;padding:28px 10px 8px;background:linear-gradient(transparent,rgba(0,0,0,.88));color:#fff;text-align:left;overflow-wrap:anywhere}
.rm-cap b{display:block}.rm-cap small{opacity:.8}
.rm-pen{position:absolute;top:6px;right:6px;width:44px;height:44px;border-radius:50%;border:1px solid var(--g2);background:rgba(10,16,12,.85);color:#fff;cursor:pointer}
body:not(.editing) .rm-ed{display:none!important}
.rm-empty{grid-column:1/-1;padding:28px;text-align:center;border:1px dashed var(--line);border-radius:14px;color:var(--mut)}
#rmd{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.8)}
.rm-box{position:relative;width:min(560px,100%);max-height:90vh;overflow:auto;border:1px solid var(--g2);border-radius:18px;background:var(--panel);color:var(--txt);text-align:left}
.rm-box>img{display:block;width:100%;max-height:45vh;object-fit:cover;cursor:zoom-in}
.rm-in{padding:14px 16px}.rm-in h2{margin:0 0 8px;font-size:20px}.rm-in li{margin:2px 0}.rm-row{padding:8px 0;border-top:1px solid var(--line);font-size:14px}
.rm-x{position:fixed;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.6);color:#fff;font-size:20px;cursor:pointer;z-index:3}
.rm-box .rm-x{position:sticky;float:right;top:8px;margin:8px 8px -52px 0}
#lb{z-index:100}#lb .lbc{display:none!important}
#lbx{border:0;background:none;box-shadow:none;font-size:28px;right:12px;top:calc(12px + env(safe-area-inset-top,0px))}
#lbi{touch-action:none}`;
document.head.appendChild(css);

/* หน้าดูรูป: กากบาท แตะพื้นที่ว่างเพื่อปิด สองนิ้วเพื่อซูม */
const lb=$('#lb'),img=$('#lbi'),shut=()=>$('#zc').click();
const x=document.createElement('button');x.type='button';x.id='lbx';x.className='rm-x';x.textContent='✕';x.setAttribute('aria-label','ปิด');lb.appendChild(x);
x.onclick=e=>{e.stopPropagation();shut()};
let downOut=false;
lb.addEventListener('pointerdown',e=>downOut=e.target==lb);
lb.addEventListener('click',e=>{if(e.target==lb&&downOut){e.stopPropagation();shut()}});
let gap=0,last=null,multi=false,tap=0;
const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
img.addEventListener('touchstart',e=>{const t=e.touches;if(t.length==2){multi=true;gap=dist(t)}else{multi=false;last=[t[0].clientX,t[0].clientY]}},{passive:true});
img.addEventListener('touchmove',e=>{e.preventDefault();const t=e.touches;
 if(t.length==2){const d=dist(t);if(gap)zset(Math.max(1,sc*d/gap));gap=d;if(sc==1){px=py=0;tf()}}
 else if(sc>1&&last){px+=t[0].clientX-last[0];py+=t[0].clientY-last[1];last=[t[0].clientX,t[0].clientY];tf()}},{passive:false});
img.addEventListener('touchend',e=>{
 if(multi){e.stopPropagation();last=null;gap=0;return}
 const now=Date.now();if(now-tap<300){e.preventDefault();zset(sc>1?1:2.5);if(sc==1){px=py=0;tf()}tap=0}else tap=now});
const view=(list,n=0)=>{lbL=list;lbShow(n);lb.classList.add('on')};
/* ลากได้เฉพาะตอนซูมเข้า */
const zoom=v=>{zset(Math.max(1,v));if(sc==1){px=py=0;tf()}};
img.onmousedown=e=>{e.preventDefault();if(sc>1)drag=[e.clientX-px,e.clientY-py]};
img.ondblclick=()=>zoom(sc>1?1:2.5);
lb.onwheel=e=>{e.preventDefault();zoom(sc*(e.deltaY<0?1.15:.87))};
const cur=()=>img.style.cursor=sc>1?'grab':'default';cur();
new MutationObserver(()=>{const c=sc>1?'grab':'default';if(img.style.cursor!=c)cur()}).observe(img,{attributes:true,attributeFilter:['style']});
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(lb.classList.contains('on'))shut();else{const d=$('#rmd');if(d)d.remove()}});
/* รูปในการ์ดคลาสหลายรูป เลื่อนซ้ายขวาได้ */
document.addEventListener('click',e=>{const z=e.target.dataset&&e.target.dataset.zoom;if(!z)return;const [id,i]=z.split(':'),c=D[year].find(v=>v.id==id);if(c&&c.imgs)view(c.imgs,+i)});

/* หมวดของสถานที่ */
const sel=document.createElement('select');sel.id='pa_cat';sel.setAttribute('aria-label','หมวดสถานที่');
sel.innerHTML='<option value="room">ห้องเรียน</option><option value="other">จุดอื่นๆ</option>';$('#pa_name').after(sel);
const open0=openPA;openPA=function(i){open0(i);if(PL[i])sel.value=PL[i].cat||'room'};
const save0=$('#pa_save').onclick;
$('#pa_save').onclick=function(e){const i=paEdit,n=$('#pa_name').value.trim(),c=sel.value;save0.call(this,e);
 const p=i>=0?PL[i]:PL[PL.length-1];if(n&&p&&p.name==n){p.cat=c;savePL();sel.value='room';render()}};
const add=()=>{paEdit=-1;paImg='';paR=[];paRv();$('#pa_t').textContent='เพิ่มสถานที่';$('#pa_pv').innerHTML='';$('#pa_name').value='';$('#pa_route').value='';sel.value='room';$('#pa').classList.add('on')};

/* หน้าสถานที่ */
let cat='all',find='';
const time=v=>(String(v).match(/\d{1,2}[:.]\d{2}/)||['-'])[0];
const classes=name=>{const t=dnum(new Date()),w=Math.floor(t/7)+1,l=[];for(let y=1;y<=7;y++)D[y].forEach(c=>{if(c.loc==name&&c.wk==w&&!c.cancel)l.push({...c,y})});return l.sort((a,b)=>a.day-b.day||time(a.time).localeCompare(time(b.time)))};
const status=name=>{const t=dnum(new Date()),c=classes(name).find(c=>(c.wk-1)*7+c.day==t&&!past(c));return c?'วันนี้ '+time(c.time):'ไม่มีคลาสที่รออยู่วันนี้'};
const close=()=>{const d=$('#rmd');if(d)d.remove()};
function detail(i){
 const p=PL[i];if(!p)return;close();
 const steps=(p.route||'').split(/\r?\n/).map(s=>s.trim().replace(/^\d+[.)]\s*/,'')).filter(Boolean),l=classes(p.name);
 const o=document.createElement('div');o.id='rmd';
 o.innerHTML=`<div class="rm-box" role="dialog" aria-label="${esc(p.name)}"><button type="button" class="rm-x" aria-label="ปิด">✕</button>${p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}">`:''}<div class="rm-in"><h2>${esc(p.name)}</h2>
${steps.length?`<ol>${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}<button type="button" class="rm-btn go">📍 ดูเส้นทาง</button>
<h2 style="margin-top:16px;font-size:16px">คลาสที่ใช้สัปดาห์นี้</h2>${l.map(c=>`<div class="rm-row"><b>${DAYS[c.day]} ${esc(time(c.time))}</b> · ปี ${c.y} · ${esc(c.subject)}</div>`).join('')||'<div class="rm-row">ไม่มีคลาส</div>'}</div></div>`;
 document.body.appendChild(o);
 o.onclick=e=>{e.stopPropagation();
  if(e.target==o||e.target.closest('.rm-x'))close();
  else if(e.target.tagName=='IMG')view([p.img,...(p.rimgs||[])]);
  else if(e.target.closest('.go')){close();openRT(p.name)}};
}
function grid(){
 const g=$('#rm_g');if(!g)return;
 const l=PL.map((p,i)=>[p,i]).filter(([p])=>(cat=='all'||(p.cat||'room')==cat)&&p.name.toLowerCase().includes(find.toLowerCase()));
 g.innerHTML=l.map(([p,i])=>`<div class="rm-card" data-i="${i}" role="button" tabindex="0">${p.img?`<img src="${esc(p.img)}" alt="">`:''}<div class="rm-cap"><b>${esc(p.name)}</b><small>${status(p.name)}</small></div><button type="button" class="rm-pen rm-ed" aria-label="แก้ไขสถานที่">✎</button></div>`).join('')||'<div class="rm-empty">ไม่พบสถานที่</div>';
}
function draw(){
 $('#m').innerHTML=`<div id="rmp"><h1>ห้องเรียนและสถานที่</h1><input id="rm_q" type="search" placeholder="🔍 ค้นหาสถานที่..." aria-label="ค้นหาสถานที่">
<div class="rm-chips">${[['all','ทั้งหมด'],['room','ห้องเรียน'],['other','จุดอื่นๆ']].map(([k,n])=>`<button type="button" data-c="${k}" class="${k==cat?'on':''}">${n}</button>`).join('')}<button type="button" class="rm-btn rm-ed" data-add-pl>+ เพิ่มสถานที่</button></div><div class="rm-grid" id="rm_g"></div></div>`;
 const q=$('#rm_q');q.value=find;q.oninput=()=>{find=q.value;grid()};
 $('#rmp').onclick=e=>{e.stopPropagation();const c=e.target.closest('[data-c]'),card=e.target.closest('.rm-card');
  if(c){cat=c.dataset.c;draw()}else if(e.target.closest('[data-add-pl]'))add();
  else if(card){if(e.target.closest('.rm-pen'))openPA(+card.dataset.i);else detail(+card.dataset.i)}};
 $('#rmp').onkeydown=e=>{if(e.key=='Enter'&&e.target.classList.contains('rm-card'))detail(+e.target.dataset.i)};
 grid();
}
const base=render;
render=function(){
 if(page!='rooms'){close();return base()}
 if($('#q').value.trim())return base();
 document.querySelectorAll('nav a').forEach(a=>a.classList.remove('on'));
 if(document.activeElement&&document.activeElement.id=='rm_q')grid();else draw();
};
})();
