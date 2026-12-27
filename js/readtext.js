// อ่านรูปหรือเอกสาร (จากลิงก์หรือไฟล์) แล้วใส่เป็นข้อความในช่องแก้ไข แยกจากการแนบรูปปกติ
(()=>{
const css=document.createElement('style');
css.textContent=`
.rt{margin-top:12px;padding:12px;border:1px dashed var(--g2);border-radius:12px;text-align:left;font-size:14px}
.rt b{display:block;margin-bottom:8px}
.rt-row{display:flex;gap:8px}.rt input[type=url]{flex:1;min-width:0}
.rt input[type=url],.rt button,.rt .rt-file{box-sizing:border-box;min-height:44px;margin:0;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--txt);font:inherit;cursor:pointer}
.rt .rt-file{display:block;margin-top:8px;text-align:center}.rt-msg{margin-top:8px;color:#c9b97a}html[data-theme=light] .rt-msg{color:#6f5c12}`;
document.head.appendChild(css);
const load=(src,ready)=>ready()?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('lib'))};document.head.appendChild(s)});
const CDN='https://cdnjs.cloudflare.com/ajax/libs/';
async function read(blob){
 if(blob.size>10*1024*1024)throw new Error('big');
 const head=new Uint8Array(await blob.slice(0,4).arrayBuffer()),sig=String.fromCharCode(...head);
 if(sig=='%PDF'){
  await load(CDN+'pdf.js/3.11.174/pdf.min.js',()=>window.pdfjsLib);
  pdfjsLib.GlobalWorkerOptions.workerSrc=CDN+'pdf.js/3.11.174/pdf.worker.min.js';
  const doc=await pdfjsLib.getDocument({data:await blob.arrayBuffer(),isEvalSupported:false}).promise,out=[];
  for(let p=1;p<=Math.min(doc.numPages,30);p++){const c=await(await doc.getPage(p)).getTextContent();out.push(c.items.map(i=>i.str+(i.hasEOL?'\n':'')).join(''))}
  return out.join('\n');
 }
 if(sig.startsWith('PK')){
  await load(CDN+'mammoth/1.8.0/mammoth.browser.min.js',()=>window.mammoth);
  return (await mammoth.extractRawText({arrayBuffer:await blob.arrayBuffer()})).value;
 }
 const image=blob.type.startsWith('image/')||[0x89,0xff].includes(head[0])||sig=='GIF8'||sig=='RIFF';
 if(image){
  await load('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js',()=>window.Tesseract);
  const r=await Tesseract.recognize(blob,'tha+eng');
  return r.data.text.replace(/([ก-๙]) (?=[ก-๙])/g,'$1');
 }
 const t=await blob.text();
 if(/^\s*<(!doctype|html)/i.test(t))throw new Error('page');
 if(t.includes('\u0000'))throw new Error('type');
 return t;
}
async function fromLink(link){
 const u=new URL(link);if(u.protocol!='https:')throw new Error('url');
 let url=u.href;
 const doc=u.hostname=='docs.google.com'&&u.pathname.match(/^\/document\/d\/([\w-]{20,})/);
 if(doc)url=`https://docs.google.com/document/d/${doc[1]}/export?format=txt`;
 let r;try{r=await fetch(url,{credentials:'omit'})}catch(e){throw new Error('blocked')}
 if(!r.ok)throw new Error('blocked');
 return read(await r.blob());
}
const WHY={url:'ใส่ลิงก์ที่ขึ้นต้นด้วย https://',blocked:'เว็บปลายทางไม่ให้อ่านลิงก์นี้ ให้ดาวน์โหลดไฟล์แล้วกด "เลือกไฟล์" แทน',page:'ลิงก์นี้เป็นหน้าเว็บ ไม่ใช่รูปหรือเอกสารโดยตรง ให้ดาวน์โหลดไฟล์แล้วเลือกไฟล์แทน',big:'ไฟล์ใหญ่เกิน 10 MB',type:'ยังอ่านไฟล์ชนิดนี้ไม่ได้ (รองรับรูป, PDF, .docx, .txt)',lib:'โหลดตัวอ่านไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง'};
function attach(area){
 if(area.dataset.rt)return;area.dataset.rt=1;
 const box=document.createElement('div');box.className='rt';
 box.innerHTML='<b>📄 อ่านรูปหรือเอกสารเป็นข้อความ</b><div class="rt-row"><input type="url" placeholder="วางลิงก์รูปหรือเอกสาร" aria-label="ลิงก์รูปหรือเอกสาร"><button type="button">อ่านลิงก์</button></div><label class="rt-file">📁 เลือกไฟล์เพื่ออ่านเป็นข้อความ<input type="file" accept="image/*,.pdf,.docx,.txt" hidden></label><div class="rt-msg" role="status"></div>';
 (area.closest('label')||area).after(box);
 const [url,file]=box.querySelectorAll('input'),btn=box.querySelector('button'),msg=box.querySelector('.rt-msg');
 let busy=false;
 const run=async job=>{
  if(busy)return;busy=true;msg.textContent='กำลังอ่าน… ครั้งแรกอาจใช้เวลาสักครู่';
  try{const text=(await job()).replace(/\r/g,'').split('\n').map(s=>s.trim()).filter(Boolean).join('\n');
   if(!area.isConnected)return;
   if(!text)msg.textContent='ไม่พบตัวหนังสือในไฟล์นี้ (PDF ที่เป็นภาพสแกน ให้แคปเป็นรูปแล้วเลือกรูปแทน)';
   else{area.value=(area.value.trim()?area.value.trim()+'\n':'')+text;area.dispatchEvent(new Event('input',{bubbles:true}));msg.textContent='ใส่ข้อความต่อท้ายให้แล้ว กรุณาตรวจก่อนกดบันทึก'}
  }catch(e){msg.textContent=WHY[e.message]||'อ่านไม่สำเร็จ ลองไฟล์อื่น'}
  finally{busy=false}
 };
 const go=()=>{const v=url.value.trim();if(v)run(()=>fromLink(v))};
 btn.onclick=e=>{e.stopPropagation();go()};
 url.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();go()}};
 file.onchange=()=>{const f=file.files[0];file.value='';if(f)run(()=>read(f))};
}
const scan=()=>document.querySelectorAll('#rlf textarea,#nm textarea').forEach(attach);
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
scan();
})();
