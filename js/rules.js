// หน้า "ประกาศสำคัญ": สารบัญกฎ หน้าในของแต่ละหัวข้อ เพิ่ม/แก้ไขได้ในโหมดแก้ไข (แยกจากประกาศปักหมุดหน้าหลัก)
let RL=[];
try{const v=JSON.parse(localStorage.getItem('slyth-rules')||'[]');if(Array.isArray(v))RL=v}catch(e){}
(()=>{
const css=document.createElement('style');
css.textContent=`
main:has(#rlp){max-width:720px;margin-inline:auto;padding:20px 16px 48px}
#rlp{text-align:left;line-height:1.5}#rlp h1{margin:0;font-size:24px;text-align:left}.rl-mu{color:var(--mut);font-size:14px}
#rlp button,#rlf button,#rlf input,#rlf select,#rlf textarea,#rl_q{box-sizing:border-box;font:inherit;color:var(--txt);background:var(--panel);border:1px solid var(--line);border-radius:12px;min-height:44px;margin:0;padding:8px 14px}
#rlp button,#rlf button{cursor:pointer}#rlp button:disabled{opacity:.35}
#rl_q{width:100%;margin-top:14px}
.rl-chips{display:flex;gap:8px;align-items:center;margin:10px 0 14px}.rl-chips button{flex:none;border-radius:99px!important;white-space:nowrap}
#rlp #rl_dd{display:flex;align-items:center;gap:10px;background:var(--g);border-color:var(--g2);color:#fff;box-shadow:0 0 0 3px rgba(63,191,108,.22);max-width:70%;overflow:hidden}
.rl-ar{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.2);font-size:20px;line-height:1;transition:transform .3s}#rl_dd[aria-expanded=true] .rl-ar{transform:rotate(180deg)}
.rl-opts{display:flex;gap:8px;min-width:0;overflow-x:auto;padding:3px;visibility:hidden;opacity:0;transform:translateX(-24px);clip-path:inset(0 100% 0 0);transition:.35s}.rl-opts.open{visibility:visible;opacity:1;transform:none;clip-path:inset(0)}
#rlp .rl-row{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border-radius:14px;padding:14px;margin-bottom:10px}#rlp .rl-row.imp{border-left:4px solid #d9b84a}
.rl-ic{font-size:26px}.rl-grow{flex:1;min-width:0;overflow-wrap:anywhere}.rl-grow b{display:block}.rl-tag{font-size:12px;border:1px solid #d9b84a;color:#b8952c;border-radius:99px;padding:1px 8px}
#rlp #rl_add{width:100%;border-style:dashed;border-color:var(--g2)}
body:not(.editing) .rl-ed{display:none!important}
.rl-jump{position:sticky;top:env(safe-area-inset-top,0px);z-index:2;display:flex;gap:6px;overflow-x:auto;background:var(--bg);padding:10px 0}#rlp .rl-jump button{flex:none;border-radius:99px}
#rlp h2{font-size:18px;margin:18px 0 8px;scroll-margin-top:70px;color:var(--g2);text-align:left}
.rl-r{display:flex;gap:10px;padding:8px 10px;border-radius:12px;overflow-wrap:anywhere}.rl-r b{min-width:30px}.rl-r.warn{border:1px solid #d9b84a;background:color-mix(in srgb,#d9b84a 14%,var(--panel));margin:6px 0}
#rlp mark{background:#d9b84a;color:#111}
.rl-pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin-top:14px}.rl-pics div{position:relative}.rl-pics img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;cursor:zoom-in}#rlf .rl-pics button{position:absolute;top:4px;right:4px;width:44px;padding:0;background:rgba(0,0,0,.7);color:#fff}
.rl-bar{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:16px}
#rlf{z-index:50}#rlf .box{box-sizing:border-box;width:min(520px,100%);max-height:90vh;overflow:auto;padding:16px;border:1px solid var(--g2);border-radius:18px;background:var(--bg);color:var(--txt);text-align:left}
#rlf h2{margin:0;font-size:20px}#rlf label{display:block;margin-top:12px;font-size:14px}#rlf label>input:not([type=checkbox]),#rlf label>select,#rlf textarea{width:100%;margin-top:4px}#rlf textarea{min-height:130px}
#rlf .chk{display:flex;gap:10px;align-items:center}#rlf .chk input{width:22px;min-height:22px}#rlf .go{background:var(--g);border-color:var(--g2);color:#fff}#rl_err{color:#e5635d;font-size:14px}
main:has(.rl-topic){max-width:860px}
.rl-box{margin-top:16px;border:1px solid var(--line);border-radius:18px;background:var(--panel);overflow:hidden}.rl-box>.rl-h{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 18px;border-bottom:1px solid var(--line)}
#rlp .rl-box h2{margin:0;overflow-wrap:anywhere;min-width:0}.rl-box .rl-h span{flex:none}
.rl-in{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;padding:14px 18px;line-height:1.7}.rl-in.pic{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}
.rl-in ol{margin:0;padding-left:26px;font-size:17px;overflow-wrap:anywhere}.rl-in li{padding:5px 0}
.rl-in li.warn{list-style-position:inside;border:1px solid #d9b84a;background:color-mix(in srgb,#d9b84a 14%,var(--panel));border-radius:10px;padding:5px 10px;margin:4px 0 4px -26px}
.rl-in img{width:100%;height:auto;max-height:420px;object-fit:contain;border-radius:12px;align-self:start;cursor:zoom-in}
@media(max-width:640px){.rl-in.pic{grid-template-columns:minmax(0,1fr)}}
#rlp #rl_badd{width:100%;margin-top:16px;border-style:dashed;border-color:var(--g2)}
.rl-acts{display:flex;gap:8px;margin-top:8px}.rl-pn{margin-top:20px}.rl-foot{display:grid;grid-template-columns:1fr 1.6fr;gap:8px;margin-top:16px}
html:not([data-theme=light]) .rl-tag{color:#e6cd73}
@media(max-width:600px){#rlf{align-items:flex-end;padding:0}#rlf .box{width:100%;border-radius:18px 18px 0 0}}`;
document.head.appendChild(css);
let view='',pick='',dd=false,find='',armed=false;
const lines=x=>String(x.body||'').split('\n').map(s=>s.trim()).filter(Boolean);
const count=x=>lines(x).filter(s=>s[0]!='#').length;
const day=t=>new Date(t).toLocaleDateString('th-TH',{day:'numeric',month:'numeric',year:'numeric'});
const byId=id=>RL.find(x=>x.id==id);
const hash=h=>{if(location.hash!=h)history.replaceState(null,'',location.pathname+location.search+h)};
const store=next=>{const old=RL;RL=next;try{localStorage.setItem('slyth-rules',JSON.stringify(RL));return true}catch(e){RL=old;toast('พื้นที่เก็บข้อมูลเต็ม ลองลดจำนวนรูป');return false}};
const seen=()=>{const t=Math.max(0,...RL.map(x=>x.t||0));try{localStorage.setItem('slyth-rules-seen',t)}catch(e){}};
const hl=t=>{const q=find.trim().toLowerCase(),k=q?t.toLowerCase().indexOf(q):-1;return k<0?esc(t):esc(t.slice(0,k))+'<mark>'+esc(t.slice(k,k+q.length))+'</mark>'+esc(t.slice(k+q.length))};
/* กล่องกฎ: หัวข้อเดิมที่พิมพ์ด้วย # จะถูกแปลงเป็นกล่องให้ */
const boxesOf=x=>{if(x.boxes)return x.boxes.map(b=>({...b}));const out=[];let c=null;
 lines(x).forEach(s=>{if(s[0]=='#'){c={t:s.slice(1).trim(),b:'',img:''};out.push(c)}else{if(!c){c={t:'กฎระเบียบ',b:'',img:''};out.push(c)}c.b+=(c.b?'\n':'')+s}});return out};
/* body เก็บข้อความรวมไว้ให้ค้นหาและนับข้อ */
const textOf=bx=>bx.map(b=>'# '+b.t+'\n'+b.b.split('\n').map(s=>s.trim().replace(/^#+\s*/,'')).join('\n')).join('\n');
const saveBoxes=(x,bx)=>store(RL.map(r=>r.id==x.id?{...r,boxes:bx,body:textOf(bx),t:Date.now()}:r));
function list(){
 const q=find.trim().toLowerCase(),l=RL.filter(x=>(!pick||x.id==pick)&&(x.title+'\n'+x.body).toLowerCase().includes(q));
 $('#rl_list').innerHTML=l.map(x=>{const hit=q&&lines(x).find(s=>s.toLowerCase().includes(q));return `<button type="button" class="rl-row${x.imp?' imp':''}" data-v="${esc(x.id)}"><span class="rl-ic">${esc(x.icon)}</span><span class="rl-grow"><b>${esc(x.title)}</b><span class="rl-mu">${hit?'พบ: '+esc(hit.replace(/^[#!]\s*/,'')):count(x)+' ข้อ · อัปเดต '+day(x.t)}</span></span>${x.imp?'<span class="rl-tag">สำคัญ</span>':''}<span>›</span></button>`}).join('')||`<p class="rl-mu">${RL.length?'ไม่พบหัวข้อ':'ยังไม่มีประกาศสำคัญ'}</p>`;
}
function draw(){
 const x=byId(view);if(pick&&!byId(pick))pick='';seen();
 if(!x){
  view='';if(page=='rules')hash('#rules');
  const cur=byId(pick);
  $('#m').innerHTML=`<div id="rlp"><h1>ประกาศสำคัญ</h1><input id="rl_q" type="search" placeholder="🔍 ค้นหากฎ..." aria-label="ค้นหากฎ">
<div class="rl-chips"><button type="button" id="rl_dd" aria-expanded="${dd}">เลือกกฎ: ${esc(cur?cur.title:'ทั้งหมด')} <span class="rl-ar">›</span></button><div class="rl-opts${dd?' open':''}">${[{id:'',title:'ทั้งหมด'},...RL].filter(o=>o.id!=pick).map(o=>`<button type="button" data-p="${esc(o.id)}">${esc(o.title)}</button>`).join('')}</div></div>
<div id="rl_list"></div><button type="button" id="rl_add" class="rl-ed">+ เพิ่มหัวข้อ</button></div>`;
  const q=$('#rl_q');q.value=find;q.oninput=()=>{find=q.value;list()};list();
 }else{
  hash('#rules-'+x.id);
  const bx=boxesOf(x),n=count(x);
  const boxes=bx.map((c,k)=>`<section class="rl-box"><div class="rl-h"><h2>${hl(c.t)}</h2><span class="rl-ed"><button type="button" data-be="${k}" aria-label="แก้ไขกล่อง">✎</button> <button type="button" data-bd="${k}" aria-label="ลบกล่อง" style="color:#e5635d">${armed==='b'+k?'กดอีกครั้งเพื่อลบ':'🗑'}</button></span></div>
<div class="rl-in${c.img?' pic':''}"><ol>${c.b.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>s[0]=='!'?`<li class="warn">⚠ ${hl(s.slice(1).trim())}</li>`:`<li>${hl(s)}</li>`).join('')}</ol>${c.img?`<img src="${esc(c.img)}" alt="รูปประกอบ ${esc(c.t)}" data-bz="${k}">`:''}</div></section>`).join('');
  const i=RL.indexOf(x);
  $('#m').innerHTML=`<div id="rlp" class="rl-topic"><div class="rl-bar" style="margin:0 0 12px"><button type="button" id="rl_back">← กลับ</button><button type="button" id="rl_link">🔗 คัดลอกลิงก์</button></div><h1>${esc(x.icon)} ${esc(x.title)}</h1><div class="rl-mu">อัปเดต ${day(x.t)} · ${n} ข้อ</div>
${boxes||'<p class="rl-mu">ยังไม่มีกฎในหัวข้อนี้</p>'}<button type="button" id="rl_badd" class="rl-ed">+ เพิ่มกล่อง</button>
${(x.imgs||[]).length?`<div class="rl-pics">${x.imgs.map((u,k)=>`<div><img src="${esc(u)}" alt="รูปประกอบ ${k+1}" data-z="${k}"></div>`).join('')}</div>`:''}
<div class="rl-acts rl-ed"><button type="button" id="rl_edit">✎ แก้ชื่อหัวข้อ</button><button type="button" id="rl_del" style="color:#e5635d">${armed===true?'กดอีกครั้งเพื่อลบ':'🗑 ลบหัวข้อ'}</button></div>
<div class="rl-bar rl-pn"><button type="button" data-v="${i>0?esc(RL[i-1].id):''}"${i>0?'':' disabled'}>‹ หัวข้อก่อน</button><button type="button" data-v="${i<RL.length-1?esc(RL[i+1].id):''}"${i<RL.length-1?'':' disabled'}>หัวข้อถัดไป ›</button></div></div>`;
 }
 $('#rlp').onclick=e=>{e.stopPropagation();
  if(e.target.dataset.bz){lbL=boxesOf(byId(view)).map(c=>c.img).filter(Boolean);lbShow(lbL.indexOf(e.target.getAttribute('src')));$('#lb').classList.add('on');return}
  if(e.target.dataset.z){lbL=byId(view).imgs;lbShow(+e.target.dataset.z);$('#lb').classList.add('on');return}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id=='rl_dd'){dd=!dd;b.setAttribute('aria-expanded',dd);$('.rl-opts').classList.toggle('open',dd);return}
  if(d.p!==undefined){pick=d.p;dd=false;draw()}
  else if(d.v){view=d.v;armed=false;draw();scrollTo(0,0)}
  else if(d.be)boxForm(view,+d.be);else if(b.id=='rl_badd')boxForm(view,-1);
  else if(d.bd){if(armed!=='b'+d.bd){armed='b'+d.bd;draw()}else{const c=byId(view),bx=boxesOf(c);bx.splice(+d.bd,1);armed=false;if(EDIT&&saveBoxes(c,bx))toast('ลบกล่องแล้ว');draw()}}
  else if(b.id=='rl_back'){view='';armed=false;draw()}
  else if(b.id=='rl_link')navigator.clipboard.writeText(location.origin+location.pathname+'#rules-'+view).then(()=>toast('คัดลอกลิงก์แล้ว'),()=>toast('คัดลอกไม่สำเร็จ'));
  else if(b.id=='rl_add')form('');else if(b.id=='rl_edit')form(view);
  else if(b.id=='rl_del'){if(armed!==true){armed=true;draw()}else{armed=false;if(store(RL.filter(x=>x.id!=view))){view='';toast('ลบแล้ว')}draw()}}
 };
}
function form(id){
 if(!EDIT)return;const x=byId(id)||{title:'',icon:'📜',body:'',imp:false,imgs:[]};let pics=[...(x.imgs||[])];
 const o=document.createElement('div');o.className='ov on';o.id='rlf';
 o.innerHTML=`<div class="box" role="dialog" aria-label="ฟอร์มประกาศ"><h2>${id?'แก้ไขหัวข้อ':'เพิ่มหัวข้อ'}</h2><label>ชื่อหัวข้อ *<input id="rl_t"></label><label>ไอคอน<select id="rl_i">${['📜','🏰','🧹','⚠️','🪄'].map(v=>`<option>${v}</option>`).join('')}</select></label>
${(x.imgs||[]).length?'<label>รูปประกอบเดิม</label><div class="rl-pics" id="rl_pre"></div>':'<div class="rl-pics" id="rl_pre" hidden></div>'}
<label class="chk"><input type="checkbox" id="rl_imp">ติดป้ายสำคัญ (แถบสีทอง)</label><div id="rl_err" role="alert"></div><div class="rl-foot"><button type="button" id="rl_no">ยกเลิก</button><button type="button" class="go" id="rl_ok">✓ บันทึก</button></div></div>`;
 document.body.appendChild(o);
 $('#rl_t').value=x.title;$('#rl_i').value=x.icon;$('#rl_imp').checked=!!x.imp;
 const pre=()=>$('#rl_pre').innerHTML=pics.map((u,k)=>`<div><img src="${esc(u)}" alt="รูปที่ ${k+1}"><button type="button" data-rm="${k}" aria-label="เอารูปออก">✕</button></div>`).join('');pre();
 o.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rm){pics.splice(+b.dataset.rm,1);pre()}
  else if(b.id=='rl_no')o.remove();
  else if(b.id=='rl_ok'){
   const n={...x,id:id||Date.now().toString(36),title:$('#rl_t').value.trim(),icon:$('#rl_i').value,imp:$('#rl_imp').checked,imgs:pics,t:Date.now()};
   if(!n.title){$('#rl_err').textContent='กรุณากรอกชื่อหัวข้อ';return}
   if(store(id?RL.map(r=>r.id==id?n:r):[...RL,n])){o.remove();view=n.id;pick='';toast('บันทึกแล้ว');draw();scrollTo(0,0)}
  }};
}
function boxForm(id,k){
 if(!EDIT)return;const x=byId(id),old=boxesOf(x)[k]||{t:'',b:'',img:''};let img=old.img,busy=0;
 const o=document.createElement('div');o.className='ov on';o.id='rlf';
 o.innerHTML=`<div class="box" role="dialog" aria-label="ฟอร์มกล่องกฎ"><h2>${k<0?'เพิ่มกล่อง':'แก้ไขกล่อง'}</h2><label>ชื่อกล่อง *<input id="rl_bt" placeholder="เช่น กฎระเบียบ"></label>
<label>กฎ * (บรรทัดละ 1 ข้อ · ขึ้นต้น ! = ข้อสำคัญ)<textarea id="rl_bb"></textarea></label><label>รูปของกล่องนี้ (ไม่ใส่ก็ได้)<input type="file" id="rl_bf" accept="image/*"></label><div class="rl-pics" id="rl_bp"></div>
<div id="rl_err" role="alert"></div><div class="rl-foot"><button type="button" id="rl_no">ยกเลิก</button><button type="button" class="go" id="rl_ok">✓ บันทึก</button></div></div>`;
 document.body.appendChild(o);$('#rl_bt').value=old.t;$('#rl_bb').value=old.b;
 const pre=()=>$('#rl_bp').innerHTML=img?`<div><img src="${esc(img)}" alt="รูปที่เลือก"><button type="button" data-rm="1" aria-label="เอารูปออก">✕</button></div>`:'';pre();
 $('#rl_bf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image(),u=URL.createObjectURL(f);busy=1;
  im.onload=()=>{const q=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*q;c.height=im.height*q;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);img=c.toDataURL('image/jpeg',.72);busy=0;if(o.isConnected)pre()};
  im.onerror=()=>{busy=0;if(o.isConnected)$('#rl_err').textContent='เปิดรูปนี้ไม่ได้'};im.src=u};
 o.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rm){img='';pre()}else if(b.id=='rl_no')o.remove();
  else if(b.id=='rl_ok'){const n={t:$('#rl_bt').value.trim(),b:$('#rl_bb').value.trim(),img};
   if(!n.t||!n.b){$('#rl_err').textContent='กรุณากรอกชื่อกล่องและกฎ';return}
   if(busy){$('#rl_err').textContent='กำลังเตรียมรูป กรุณารอสักครู่';return}
   const c=byId(id);if(!c){o.remove();return}const bx=boxesOf(c);k<0?bx.push(n):bx[k]=n;
   if(saveBoxes(c,bx)){o.remove();toast('บันทึกแล้ว');draw()}}};
}
const base=render;
render=function(){
 if(page!='rules'||$('#q').value.trim()){const f=$('#rlf');if(f&&page!='rules')f.remove();return base.apply(this,arguments)}
 document.querySelectorAll('nav a').forEach(a=>a.classList.remove('on'));
 if(document.activeElement&&document.activeElement.id=='rl_q')list();else draw();
};
/* เปิดจากลิงก์ที่คัดลอกไว้ */
const link=location.hash.match(/^#rules(?:-(\w+))?$/);
if(link)addEventListener('load',()=>{view=link[1]||'';go('rules')});
})();
