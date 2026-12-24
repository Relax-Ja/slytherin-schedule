// ดูเส้นทางแบบทีละขั้น: บรรทัดที่ n คู่กับรูปเส้นทางรูปที่ n
(()=>{
const css=document.createElement('style');
css.textContent=`
#rg{position:fixed;inset:0;z-index:60;background:var(--bg);color:var(--txt);text-align:left;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
#rg *{box-sizing:border-box}
#rg .w{max-width:960px;height:100%;margin:auto;padding:12px 16px;display:flex;flex-direction:column;gap:10px}
#rg h1{margin:0;font-size:20px;text-align:left}#rg .mu{color:var(--mut);font-size:14px}
#rg button{font:inherit;color:var(--txt);background:var(--panel);border:1px solid var(--line);border-radius:12px;min-height:48px;margin:0;padding:0 12px;cursor:pointer}
#rg button:disabled{opacity:.35;cursor:default}
#rg .top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}#rg .top button{border:0;background:none;font-size:24px}
#rg .bar{display:flex;gap:6px}#rg .bar button{flex:1;min-width:0;min-height:24px;border:0;background:none;padding:9px 0}
#rg .bar button::after{content:"";display:block;height:6px;border-radius:9px;background:var(--line)}#rg .bar .done::after{background:var(--g2)}
#rg .body,#rg .view{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}
#rg .pic{flex:1;min-height:160px;border:1px solid var(--line);border-radius:16px;overflow:hidden;display:grid;place-items:center;background:#0d110e;color:#8b978f}
#rg .pic img{width:100%;height:100%;min-height:0;object-fit:contain;cursor:zoom-in}
#rg .step{display:flex;gap:12px;align-items:flex-start;font-size:19px;font-weight:600;overflow-wrap:anywhere;max-height:25vh;overflow:auto}
#rg .no{flex:none;width:32px;height:32px;border-radius:50%;background:var(--g);color:#fff;display:grid;place-items:center;font-size:16px}
#rg .nav{display:grid;grid-template-columns:1fr 1.6fr;gap:8px}#rg .nav .go{background:var(--g);border-color:var(--g2);color:#fff}
#rg .list{display:none;overflow:auto}#rg .list.open{display:block;max-height:30vh}
#rg .list button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:8px 10px;margin-bottom:6px}#rg .list .on{border-color:var(--g2)}
@media(min-width:760px){#rg .body{flex-direction:row}#rg .list,#rg .list.open{display:block;width:300px;max-height:none}#rg #rg_all{display:none}}`;
document.head.appendChild(css);
let S=[],i=0,open=false,name='';
const lbOn=()=>$('#lb').classList.contains('on');
const close=()=>{const o=$('#rg');if(o)o.remove()};
const move=n=>{i=Math.max(0,Math.min(S.length-1,n));draw()};
function draw(){
 const o=$('#rg'),s=S[i],many=S.length>1,last=i==S.length-1,p=PL.find(p=>p.name==name);
 o.innerHTML=`<div class="w"><div class="top"><div><h1>เส้นทางไป ${esc(name)}</h1><div class="mu">${p&&p.from?'เริ่มจาก: '+esc(p.from)+' · ':''}${s?`ขั้นที่ ${i+1} จาก ${S.length}`:''}</div></div><button type="button" data-a="x" aria-label="ปิด">✕</button></div>
${many?`<div class="bar">${S.map((_,n)=>`<button type="button" data-n="${n}" class="${n<=i?'done':''}" aria-label="ขั้นที่ ${n+1}"></button>`).join('')}</div>`:''}
<div class="body"><div class="view"><div class="pic">${s&&s.img?`<img src="${esc(s.img)}" alt="รูปขั้นที่ ${i+1}">`:s?'ยังไม่มีรูปของขั้นนี้':'ยังไม่มีเส้นทางสำหรับที่นี่'}</div>
${s?`<div class="step" aria-live="polite"><div class="no">${i+1}</div><div>${esc(s.text)||'ดูตามรูป'}${s.hint?`<div class="mu">จุดสังเกต: ${esc(s.hint)}</div>`:''}</div></div>`:''}
${many?`<div class="nav"><button type="button" data-a="prev"${i?'':' disabled'}>‹ ก่อนหน้า</button><button type="button" data-a="next" class="go">${last?'✓ ถึงแล้ว · เริ่มใหม่':'ถัดไป ›'}</button></div><button type="button" id="rg_all" data-a="all" aria-expanded="${open}">${open?'ซ่อนขั้นตอน ⌃':'ดูทุกขั้นตอน ⌄'}</button>`:''}
${p&&EDIT?'<button type="button" data-a="ed">✎ แก้ไขเส้นทาง</button>':''}</div>
${many?`<div class="list${open?' open':''}">${S.map((x,n)=>`<button type="button" data-n="${n}" class="${n==i?'on':''}"><span class="no">${n+1}</span>${esc(x.text)||'ดูตามรูป'}</button>`).join('')}</div>`:''}</div></div>`;
 const pic=o.querySelector('.pic');let x=0;
 pic.ontouchstart=e=>x=e.touches[0].clientX;
 pic.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50){e.preventDefault();move(i+(d<0?1:-1))}};
}
openRT=function(n){
 const p=PL.find(p=>p.name==n),lines=((p&&p.route)||'').split(/\r?\n/).map(s=>s.trim().replace(/^\d+[.)]\s*/,'')).filter(Boolean),imgs=(p&&p.rimgs)||[];
 S=Array.from({length:Math.max(lines.length,imgs.length)},(_,k)=>{const [text,...h]=(lines[k]||'').split('|');return{text:text.trim(),hint:h.join('|').trim(),img:imgs[k]}});
 name=n;i=0;open=false;close();
 const o=document.createElement('div');o.id='rg';o.setAttribute('role','dialog');document.body.appendChild(o);
 o.onclick=e=>{e.stopPropagation();
  if(e.target.tagName=='IMG'){const list=S.map(s=>s.img).filter(Boolean);lbL=list;lbShow(list.indexOf(S[i].img));$('#lb').classList.add('on');return}
  const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(b.dataset.n)move(+b.dataset.n);else if(a=='x')close();else if(a=='prev')move(i-1);else if(a=='next')move(i==S.length-1?0:i+1);
  else if(a=='all'){open=!open;draw()}else if(a=='ed'){close();rtBack=name;openPA(PL.findIndex(p=>p.name==name))}};
 draw();
};
addEventListener('keydown',e=>{if(!$('#rg')||lbOn())return;if(e.key=='Escape')close();if(e.key=='ArrowLeft')move(i-1);if(e.key=='ArrowRight')move(i+1)},true);

/* ปุ่มไปหน้าเส้นทาง บนหน้าดูรูป */
const go=document.createElement('button');go.type='button';go.id='lbgo';go.hidden=true;
go.style.cssText='position:absolute;left:50%;top:calc(12px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:3;width:max-content;max-width:calc(100% - 128px);min-height:44px;padding:8px 18px;border-radius:999px;border:1px solid var(--g2);background:var(--g);color:#fff;font:inherit;cursor:pointer';
$('#lb').appendChild(go);
let dest='';
const sync=()=>{const src=$('#lbi').getAttribute('src');let p;dest='';
 if(lbOn()&&!$('#rg')){
  p=PL.find(p=>p.img==src||(p.rimgs||[]).includes(src));
  if(!p)for(let y=1;y<=7&&!p;y++){const c=D[y].find(c=>(c.imgs||[]).includes(src));if(c)p=PL.find(q=>q.name==c.loc)}
  if(p&&((p.route||'').trim()||(p.rimgs||[]).length))dest=p.name;
 }
 go.hidden=!dest;go.textContent='📍 ดูเส้นทางไป '+dest+' ›';place()};
/* วางปุ่มเหนือรูปเล็กน้อย ถ้าที่ไม่พอให้ชิดขอบบน */
const place=()=>{if(!go.hidden)go.style.top=Math.max(12,$('#lbi').offsetTop-go.offsetHeight-48)+'px'};
$('#lbi').addEventListener('load',place);addEventListener('resize',place);
const watch=new MutationObserver(sync);
watch.observe($('#lb'),{attributes:true,attributeFilter:['class']});watch.observe($('#lbi'),{attributes:true,attributeFilter:['src']});
go.onclick=e=>{e.stopPropagation();const n=dest,d=$('#rmd');$('#zc').click();if(d)d.remove();openRT(n)};

/* ช่องจุดเริ่มต้นในหน้าแก้ไขสถานที่ */
const from=document.createElement('input');from.id='pa_from';from.placeholder='เริ่มจากตรงไหน เช่น ประตูหลัก';from.setAttribute('aria-label','จุดเริ่มต้นของเส้นทาง');
const help=document.createElement('div');help.style.cssText='font-size:13px;color:var(--mut);margin:4px 0';help.textContent='บรรทัดที่ 1 คู่กับรูปที่ 1 · เพิ่มจุดสังเกตด้วยเครื่องหมาย | เช่น ลงบันไดซ้าย | รูปปั้นอัศวิน';
$('#pa_route').before(from,help);
const open0=openPA;openPA=function(k){open0(k);from.value=(PL[k]&&PL[k].from)||''};
const save0=$('#pa_save').onclick;
$('#pa_save').onclick=function(e){const k=paEdit,n=$('#pa_name').value.trim(),v=from.value.trim();save0.call(this,e);
 const p=k>=0?PL[k]:PL[PL.length-1];if(n&&p&&p.name==n){p.from=v;savePL();if($('#rg'))draw()}};
new MutationObserver(()=>{if(!$('#pa').classList.contains('on'))from.value=''}).observe($('#pa'),{attributes:true,attributeFilter:['class']});
})();
