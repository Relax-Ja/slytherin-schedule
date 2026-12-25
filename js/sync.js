(()=>{
const NAMES=['y1','y2','y3','y4','y5','y6','y7','opts','places','notice','rules'];
const Q=s=>document.querySelector(s);
const msg=t=>{const e=Q('#synmsg');if(e)e.textContent=t};
const RAW={},SEEN={},APP={},MISS={},IMGS={},dirty=new Set();
let db=null,READY=0,CAN=true,OWNER=false,apT=0,flT=0,busy=0,FORCE=0,NEW={},miss=0;
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=((a<<5)+a+c)|0;b=((b<<5)^b^c)|0}return (a>>>0).toString(36)+(b>>>0).toString(36)+s.length.toString(36)};
const isImg=v=>typeof v=='string'&&/^data:image\/(jpeg|png|webp|gif)/.test(v);
const ser=v=>JSON.stringify(v,(k,x)=>{if(isImg(x)){const h=hash(x);if(!IMGS[h])NEW[h]=x;return 'dbimg:'+h}return x});
const de=raw=>{miss=0;return JSON.parse(raw,(k,x)=>{if(typeof x=='string'&&x.startsWith('dbimg:')){const d=IMGS[x.slice(6)];if(d)return d;miss=1}return x})};
const cur=n=>n[0]=='y'?D[+n[1]]:n=='opts'?OPTS:n=='places'?PL:n=='rules'?RL:NT;
const fit=src=>new Promise(res=>{if(src.length<=235000)return res(src);const im=new Image();im.onload=()=>{let k=Math.sqrt(235000/src.length)*.9,q=.7,out=src;const c=document.createElement('canvas');for(let t=0;t<6&&out.length>235000;t++){c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);k*=.8;q=Math.max(.5,q-.05)}res(out)};im.onerror=()=>res(src);im.src=src});
let AUTH_ON=0,AUTHED=0,WHO=null;
const relock=()=>{try{firebase.auth().signOut()}catch(e){}AUTHED=0;CAN=false;if(typeof EDIT!='undefined'&&EDIT)setEdit(0);toast('ไม่มีสิทธิ์แก้ไข กรุณาเข้าสู่ระบบใหม่')};
async function flush(){
 if(!db||!READY||!CAN||busy)return;busy=1;
 const names=[...dirty];dirty.clear();const force=FORCE;FORCE=0;
 const todo=[];
 for(const n of names){NEW={};const s=ser(cur(n));if(!force&&s===SEEN[n])continue;todo.push([n,s,NEW])}
 for(const [n,s,nw] of todo){
  const prev=SEEN[n];
  try{
   for(const h of Object.keys(nw)){if(IMGS[h])continue;const f=await fit(nw[h]);await db.doc('img/'+h).set({d:f});IMGS[h]=f}
   SEEN[n]=s;
   const t=Date.now();
   await db.doc('app/'+n).set({j:s,t,by:WHO.name,uid:WHO.uid});
   db.doc('log/'+t+'-'+n).set({n,t,by:WHO.name,uid:WHO.uid}).catch(()=>{});
   RAW[n]=s;APP[n]=s;
  }catch(e){
   SEEN[n]=prev;delete APP[n];
   if(e&&(e.code=='invalid_argument'||e.code=='permission-denied')){relock()}else toast('บันทึกข้อมูลกลางไม่สำเร็จ ลองใหม่อีกครั้ง');
   queueApply();break;
  }
 }
 busy=0;if(dirty.size)flT=setTimeout(flush,300);
}
const mark=ns=>{if(!db||!READY||!CAN)return;ns.forEach(n=>dirty.add(n));clearTimeout(flT);flT=setTimeout(flush,700)};
const KM={'slyth-sched-v2':NAMES.slice(0,7),'slyth-opts':['opts'],'slyth-places':['places'],'slyth-notice':['notice'],'slyth-rules':['rules']};
const _set=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){_set.call(this,k,v);if(this===localStorage&&KM[k])mark(KM[k])};
const seedIfEmpty=()=>{if(READY&&CAN&&!NAMES.some(n=>RAW[n]!=null)){NAMES.forEach(n=>dirty.add(n));FORCE=1;flush()}};
function queueApply(){clearTimeout(apT);apT=setTimeout(applyAll,150)}
function applyAll(){
 if(Q('.ov.on')||dirty.size||busy){apT=setTimeout(applyAll,1200);return}
 let any=0;
 for(const n of NAMES){
  const raw=RAW[n];if(raw==null)continue;if(APP[n]===raw&&!MISS[n])continue;
  let v;try{v=de(raw)}catch(e){continue}
  MISS[n]=miss;APP[n]=raw;any=1;
  if(n[0]=='y'){if(Array.isArray(v))D[+n[1]]=v}
  else if(n=='opts'){if(v&&v.subject&&v.teacher)OPTS=v}
  else if(n=='places'){if(Array.isArray(v))PL=v}
  else if(n=='rules'){if(Array.isArray(v))RL=v}
  else NT=typeof v=='string'?v:'';
 }
 if(any){render();try{renderPL()}catch(e){}}
}
function onImg(snap){snap.docs.forEach(d=>{const x=d.data();if(x&&typeof x.d=='string')IMGS[d.id]=x.d});if(Object.values(MISS).some(Boolean))queueApply()}
function onApp(snap){
 let ch=0;
 snap.docs.forEach(d=>{const x=d.data(),j=x&&x.j;if(typeof j!='string'||!NAMES.includes(d.id)||SEEN[d.id]===j)return;SEEN[d.id]=j;RAW[d.id]=j;ch=1});
 if(!READY&&!snap.metadata.fromCache){
  READY=1;
  if(ch)queueApply();seedIfEmpty();
  msg('🟢 เชื่อมข้อมูลกลางแล้ว');
 }else if(ch)queueApply();
}
(async()=>{
 const C=window.FIREBASE_CONFIG;
 if(!window.firebase||!C||!C.projectId||/YOUR_/.test((C.apiKey||'')+C.projectId)){msg('ข้อมูลเก็บเฉพาะเครื่องนี้ · ยังไม่ได้ตั้งค่า Firebase (ดู README.md)');return}
 try{
  firebase.initializeApp(C);const fs=firebase.firestore();
  db={doc:p=>({set:d=>fs.doc(p).set(d)}),collection:c=>({onSnapshot:(n,e)=>fs.collection(c).onSnapshot(s=>n({docs:s.docs.map(d=>({id:d.id,data:()=>d.data()})),metadata:{fromCache:s.metadata.fromCache}}),e)})};
 }catch(e){msg('เชื่อม Firebase ไม่สำเร็จ · ข้อมูลเก็บเฉพาะเครื่องนี้');return}
 let au=null;try{au=firebase.auth()}catch(e){}
 AUTH_ON=1;CAN=false;
 if(au){
  const box=Q('#pw'),err=t=>{Q('#pw_err').textContent=t},ok=Q('#pw_ok');
  const check=async u=>{
   AUTHED=0;CAN=false;if(!u)return 0;
   try{const c=(await u.getIdTokenResult()).claims.firebase||{};if(c.sign_in_provider!='oidc.discord')return -1;
    const at=c.sign_in_attributes||{};AUTHED=1;CAN=true;WHO={uid:u.uid,name:String(u.displayName||at.preferred_username||at.nickname||u.uid).slice(0,80)};seedIfEmpty();return 1}catch(e){}
   return -1};
  let ready=new Promise(res=>{const off=au.onAuthStateChanged(async u=>{off();await check(u);res()})});
  let warmed=0;
  const warm=()=>{if(warmed)return;warmed=1;['https://'+C.authDomain,'https://apis.google.com','https://discord.com'].forEach(h=>{const l=document.createElement('link');l.rel='preconnect';l.href=h;document.head.appendChild(l)})};
  const label=ok.textContent;
  const busyBtn=on=>{ok.disabled=on;ok.textContent=on?'กำลังเปิด Discord...':label;ok.style.opacity=on?'.6':'';ok.style.cursor=on?'wait':''};
  const open=t=>{warm();err(t||'');box.classList.add('on')};
  const denied=()=>'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่';
  ok.onclick=async()=>{
   err('');busyBtn(true);
   try{const p=new firebase.auth.OAuthProvider('oidc.discord');p.addScope('identify');p.addScope('email');
    const res=await au.signInWithPopup(p);
    if(await check(res.user)==1){box.classList.remove('on');setEdit(1)}else err(denied())}
   catch(e){err('เข้าสู่ระบบไม่สำเร็จ ('+((e&&e.code)||e)+')')}
   busyBtn(false)};
  Q('#pw_cancel').onclick=()=>box.classList.remove('on');
  const enter=async()=>{
   if(EDIT){setEdit(0);return}
   await ready;
   if(au.currentUser&&await check(au.currentUser)==1){setEdit(1);return}
   open('')};
  const logo=Q('#side .slogo');let t=0;
  const stop=()=>clearTimeout(t);
  logo.addEventListener('pointerdown',()=>{stop();t=setTimeout(enter,1800)});
  ['pointerup','pointerleave','pointercancel'].forEach(n=>logo.addEventListener(n,stop));
  logo.addEventListener('contextmenu',e=>e.preventDefault());
  logo.draggable=false;
  window.editEnd=()=>{clearTimeout(flT);if(dirty.size)flush()};
  const ico=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
  const css=document.createElement('style');
  css.textContent=`
#ednote{position:fixed;left:16px;bottom:calc(28px + env(safe-area-inset-bottom,0px));z-index:15;padding:6px 14px;border-radius:999px;background:rgba(10,16,12,.9);border:1px solid rgba(255,213,74,.35);color:#ffd54a;font-size:13px;pointer-events:none}
body:not(.editing) #ednote,body:not(.editing) #edmain,body:not(.editing) #edout{display:none}
body.editing .fabs .fab{position:relative}
.fabs svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
body.editing #fadd,body.editing #fed,#edout{transition:opacity .18s,transform .18s,visibility .18s}
body.editing .fabs:not(.open) #fadd,body.editing .fabs:not(.open) #fed,body.editing .fabs:not(.open) #edout{opacity:0;visibility:hidden;transform:translateY(16px) scale(.7)}
#edmain{background:var(--g);color:#fff}
#edmain svg{transition:transform .2s}
.fabs.open #edmain svg{transform:rotate(90deg)}
.fabs.open .fab[data-tip]::before{content:attr(data-tip);position:absolute;right:calc(100% + 10px);white-space:nowrap;font-size:13px;line-height:1.6;padding:4px 10px;border-radius:8px;background:rgba(10,16,12,.92);color:#e4eae6}`;
  document.head.appendChild(css);
  const note=document.createElement('div');note.id='ednote';note.innerHTML=ico('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.500 6.500l4 4"/>')+'<span>อยู่ในโหมดแก้ไข</span>';document.body.appendChild(note);
  const fabs=Q('.fabs'),mk=(id,label,d)=>{const x=document.createElement('button');x.type='button';x.id=id;x.className='fab';x.setAttribute('aria-label',label);x.innerHTML=ico(d);fabs.appendChild(x);return x};
  const out=mk('edout','ออกจากระบบ','<path d="M10 4H5v16h5"/><path d="M15 8l4 4-4 4M19 12H9"/>');
  const main=mk('edmain','เมนูแก้ไข','<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>');
  out.dataset.tip='ออกจากระบบ';Q('#fadd').dataset.tip='เพิ่มรายการ';Q('#fed').dataset.tip='เสร็จแล้ว';
  const menu=on=>{fabs.classList.toggle('open',on);main.setAttribute('aria-expanded',on)};
  main.onclick=()=>menu(!fabs.classList.contains('open'));
  document.addEventListener('click',e=>{if(e.target.closest('#edmain'))return;menu(false)});
  document.addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
  out.onclick=async()=>{
   out.disabled=true;clearTimeout(flT);if(dirty.size)flush();
   for(let i=0;i<50&&(dirty.size||busy);i++)await new Promise(r=>setTimeout(r,200));
   if(dirty.size||busy){toast('ยังบันทึกไม่เสร็จ ลองกดออกอีกครั้ง')}
   else{setEdit(0);AUTHED=0;CAN=false;WHO=null;try{await au.signOut();toast('ออกจากระบบแล้ว')}catch(e){toast('ออกจากระบบไม่สำเร็จ')}}
   out.disabled=false};
 }
 setTimeout(()=>{if(!READY)msg('ยังเชื่อมข้อมูลกลางไม่ได้ · แสดงข้อมูลในเครื่องนี้ไปก่อน')},10000);
 db.collection('img').onSnapshot(onImg,()=>{});
 db.collection('app').onSnapshot(onApp,e=>{msg('เชื่อมข้อมูลกลางไม่สำเร็จ ('+(e&&e.code)+') · ใช้ข้อมูลในเครื่องนี้ชั่วคราว')});
})();
})();
