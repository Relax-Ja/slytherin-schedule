// หน้า "เพิ่มคลาส" แบบใหม่ (หน้าแก้ไขรายการยังเป็นแบบเดิม)
(()=>{
const css=document.createElement('style');
css.textContent=`
#ed.sim .edm{max-width:520px}
#ed.sim .edbody{display:flex;flex-direction:column;gap:12px}
#ed.sim .frow{display:contents}
#ed.sim .fld{margin:0;min-width:0;border-left:0!important;padding-left:0!important}
#ed.sim .fld::before{display:none}
#ed.sim #fw_topic{display:block;margin:0}
#fw_major>.fld{order:11}
#fw_cancel{order:0}#fw_type{order:1}#fw_subject{order:2}#fw_topic{order:3}#fw_time{order:4}#fw_teacher{order:5}#fw_loc{order:6}
#ac_more{order:7}#fw_years{order:8}#fw_day{order:9}#fw_rep{order:10}#fw_major{order:11}#fw_note{order:12}
#ed.sim:not(.more) #fw_years,#ed.sim:not(.more) #fw_day,#ed.sim:not(.more) #fw_rep,#ed.sim:not(.more) #fw_major>.fld,#ed.sim:not(.more) #fw_note{display:none!important}
#ac_more,#ac_time,#ac_pick{display:none}
#ed.add #ac_pick{display:block;order:0}
#ac_pick .ac_btn{display:block;font-size:16px;padding:14px;text-align:center;border:1px dashed var(--g2);border-radius:12px;background:var(--panel);color:var(--txt);cursor:pointer}
#ac_msg{margin-top:8px;font-size:14px;color:#c9b97a}html[data-theme=light] #ac_msg{color:#6f5c12}
#ed .fld.auto{outline:2px solid #d9b84a;outline-offset:4px;border-radius:8px}
#ed.sim #ac_more{display:block;min-height:44px;text-align:left;background:none;border:0;padding:0;color:var(--txt);cursor:pointer}
#ed.sim #fw_time>.ctl{display:none}
#ed.sim #ac_time{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#ac_time label{font-size:13px;color:var(--mut)}
#ac_time input{box-sizing:border-box;width:100%;min-height:44px;margin:4px 0 0;padding:0 10px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--txt);font:inherit}`;
document.head.appendChild(css);
const ed=$('#ed'),body=ed.querySelector('.edbody');
const more=document.createElement('button');more.type='button';more.id='ac_more';body.appendChild(more);
const label=()=>{const on=ed.classList.contains('more');more.textContent=(on?'▾':'▸')+(ed.classList.contains('add')?' เพิ่มเติม (ชั้นปี วัน สัปดาห์ หมายเหตุ)':' เพิ่มเติม (ชั้นปี วัน หมายเหตุ)');more.setAttribute('aria-expanded',on)};
more.onclick=()=>{ed.classList.toggle('more');label()};
const box=document.createElement('div');box.id='ac_time';
box.innerHTML='<label>เริ่ม<input type="time" id="ac_s"></label><label>จบ<input type="time" id="ac_e"></label>';
$('#fw_time').appendChild(box);
const join=()=>{const s=$('#ac_s').value,e=$('#ac_e').value;$('#f_time').value=s?(e?s+' - '+e:s):''};
box.oninput=join;box.onchange=join;
const sub=()=>{if(ed.classList.contains('add'))$('#est').textContent=`${$('#ydd_t').textContent} · ${DAYS[+$('#f_day').value]} · สัปดาห์ที่ ${wk}`};
$('#f_day').addEventListener('change',sub);
new MutationObserver(sub).observe($('#ydd_t'),{childList:true,characterData:true,subtree:true});
/* เลือกรูปแล้วอ่านตัวหนังสือมากรอกให้ (Tesseract.js ทำงานในเครื่องผู้ใช้) */
const pick=document.createElement('div');pick.id='ac_pick';
pick.innerHTML='<label class="ac_btn">📷 เลือกรูปเพื่อกรอกอัตโนมัติ<input type="file" accept="image/*" id="ac_file" hidden></label><div id="ac_msg" role="status"></div>';
body.appendChild(pick);
const HINT='มีรูปประกาศคลาส? เลือกรูปด้านบนได้เลย หรือกรอกเองด้านล่างก็ได้';
const say=t=>$('#ac_msg').textContent=t;
const lib=()=>window.Tesseract?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
const flat=s=>String(s).toLowerCase().replace(/[^a-z0-9ก-๙]/g,'');
const mark=el=>{const f=el.closest('.fld');if(f)f.classList.add('auto')};
const put=(id,v)=>{const el=$(id);el.value=v;mark(el)};
function fill(text){
 text=text.normalize('NFKC'); /* แปลงอักษรพิเศษ เช่น 𝓟𝓻𝓸𝓯 ให้เป็นอักษรปกติ */
 const lines=text.split('\n').map(s=>s.trim()).filter(Boolean),all=flat(text);let n=0;
 /* ค่าหลังป้ายชื่อ เช่น "หัวข้อ : ..." (ตัวอ่านมักแทรกช่องว่างระหว่างอักษรไทย) */
 const after=words=>{for(const l of lines){for(const w of words){const m=l.match(new RegExp('^\\W*'+[...w].join('\\s*')+'\\s*[:：]\\s*(.+)$','i'));if(m)return m[1].replace(/([ก-๙])\s+(?=[ก-๙])/g,'$1').trim()}}return''};
 const known=list=>list.filter(v=>flat(v).length>2&&all.includes(flat(v))).sort((a,b)=>b.length-a.length)[0];
 const choose=(k,words)=>{const v=known(OPTS[k]),raw=v||after(words);if(!raw)return;const s=$('#f_'+k);
  if(v)s.value=v;else{s.value='__new';$('#f_'+k+'_new').value=raw}
  tnew(k);tdel(k);if(k=='subject')tm();mark(s);n++};
 choose('subject',['วิชา','subject']);
 /* ผู้สอน: เทียบกับรายชื่อในเว็บโดยไม่สนคำนำหน้า ถ้าไม่มีก็พิมพ์ชื่อให้ */
 const title=/(?:prof(?:essor)?\.?|ศาสตราจารย์)/i;
 const bare=v=>String(v).normalize('NFKC').replace(title,'');
 const who=OPTS.teacher.find(v=>{const c=flat(bare(v));return c.length>2&&(all.includes(c)||bare(v).split(/\s+/).some(w=>flat(w).length>4&&all.includes(flat(w))))});
 const line=lines.find(l=>title.test(l));
 const typed=after(['สอนโดย','ผู้สอน','อาจารย์','teacher'])||(line?line.slice(line.search(title)).split(/[|,(]|\s(?:เวลา|สถานที่|ห้อง|วิชา)/)[0].trim():'');
 if(who||typed){const e=$('#f_teacher');if(who)e.value=who;else{e.value='__new';$('#f_teacher_new').value=typed}tnew('teacher');tdel('teacher');mark(e);n++}
 const topic=after(['หัวข้อ','เรื่อง','topic']);if(topic){put('#f_topic',topic);n++}
 const t=text.replace(/[๐-๙]/g,c=>c.charCodeAt(0)-3664).match(/(?<![\d/])([01]?\d|2[0-3])\s*[:.]\s*[0-5]\d(?![\d/])/g);
 if(t){const hm=v=>v.replace(/\s/g,'').replace('.',':').padStart(5,'0');$('#ac_s').value=hm(t[0]);if(t[1])$('#ac_e').value=hm(t[1]);join();mark($('#ac_s'));n++}
 /* สถานที่: ถ้าตรงกับห้องในเว็บ เลือกให้พร้อมรูป ถ้าไม่ตรง ใส่ชื่อตามที่อ่านได้ */
 const raw=after(['สถานที่','ห้องเรียน','เรียนที่','location']),core=v=>flat(String(v).replace(/\(.*?\)/g,''));
 let place=PL.filter(p=>core(p.name).length>2&&all.includes(core(p.name))).sort((a,b)=>b.name.length-a.name.length)[0];
 if(!place&&core(raw).length>3)place=PL.find(p=>core(p.name).includes(core(raw)));
 if(place){put('#f_loc',place.name);tmp=place.img?[place.img]:[];pv();n++}else if(raw){put('#f_loc',raw);n++}
 return n;
}
let job=0;
$('#ac_file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;const me=++job;
 say('กำลังอ่านรูป… ครั้งแรกอาจใช้เวลาสักครู่');
 try{await lib();const r=await Tesseract.recognize(f,'tha+eng');
  if(me!=job||!ed.classList.contains('on'))return;
  const n=fill(r.data.text);
  say(n?`กรอกให้ ${n} ช่อง (กรอบสีเหลือง) กรุณาตรวจก่อนกดบันทึก`:'อ่านข้อมูลจากรูปนี้ไม่ได้ ลองรูปที่ตัวหนังสือชัดขึ้น หรือกรอกเองด้านล่าง')}
 catch(x){if(me==job)say('อ่านรูปไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง หรือกรอกเองด้านล่าง')}
};
const unmark=e=>{const f=e.target.closest('.fld');if(f)f.classList.remove('auto')};
body.addEventListener('input',unmark);body.addEventListener('change',unmark);

const open0=openEd;
openEd=function(item,day){
 open0(item,day);
 ed.classList.add('sim');ed.classList.toggle('add',!item);ed.classList.remove('more');
 if(!item&&typeof ydRender=='function')ydRender([year]);
 if(!item){$('#et').textContent='เพิ่มคลาส';$('#ac_s').value=$('#ac_e').value='';label();sub();job++;say(HINT);body.scrollTop=0}
 if(item){
  /* เติมเวลาเดิมลงช่องเริ่ม/จบ โดยไม่เปลี่ยนค่าที่บันทึกไว้จนกว่าจะแก้ */
  const t=(String(item.time||'').match(/\d{1,2}[:.]\d{2}/g)||[]).map(v=>v.replace('.',':').padStart(5,'0'));
  $('#ac_s').value=t[0]||'';$('#ac_e').value=t[1]||'';
  if(item.note||item.major)ed.classList.add('more');
  label();body.scrollTop=0}
 ed.querySelectorAll('.auto').forEach(f=>f.classList.remove('auto'));
};
})();
