// ปุ่มลบทุกจุดใช้หน้าตาเดียวกัน (ดีไซน์จาก Uiverse.io โดย Tsiangana)
(()=>{
const SEL='#b_del,#nm_del,#f_subject_del,#f_teacher_del,#pl_mode,#pl_dd,#rl_del,[data-bd],[data-cx=del],[data-cx=yes],[data-nd],[data-ndy],.nc-del,button.del';
const ICON='<svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/></svg>';
const css=document.createElement('style');
css.textContent=`
button.xdel.xdel{display:inline-flex;align-items:center;justify-content:center;flex:none;width:auto!important;min-width:45px!important;height:45px!important;min-height:45px!important;padding:0!important;border:0!important;border-radius:40px!important;overflow:hidden;color:#fff!important;cursor:pointer;background:linear-gradient(250deg,#ff8741 15%,#ff4141 65%)!important;box-shadow:2px 2px 10px rgba(0,0,0,.2);font-weight:600;transition:transform .15s}
button.xdel>*{pointer-events:none}
.xsign{display:flex;flex:none;width:45px;justify-content:center}
.xtext{max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transition:max-width .3s,opacity .3s,padding .3s}
button.xdel:hover .xtext,button.xdel:focus-visible .xtext,button.xdel.xon .xtext{max-width:240px;opacity:1;padding-right:16px}
button.xdel:active{transform:translate(2px,2px)}button.xdel:disabled{opacity:.45}
.nc-menu button.xdel.xdel{display:flex;width:100%!important;justify-content:flex-start}`;
document.head.appendChild(css);
function skin(b){
 if(b.querySelector(':scope>.xsign'))return;
 const raw=b.textContent.replace(/🗑️?/g,'').trim();
 /* ปุ่มสลับโหมดลบสถานที่: ตอนที่ข้อความไม่ใช่ "ลบ" ให้กลับเป็นปุ่มปกติ */
 if(raw&&!raw.includes('ลบ')){b.classList.remove('xdel','xon');return}
 const label=raw||'ลบ';
 b.classList.add('xdel');b.style.color='';
 /* ตอนรอยืนยัน หรือมีจำนวนที่เลือก ให้กางข้อความไว้เลย */
 b.classList.toggle('xon',/ยืนยัน|อีกครั้ง|\(\d+\)|\?/.test(label)||b.classList.contains('nc-del'));
 b.setAttribute('aria-label',label);
 b.innerHTML='<span class="xsign">'+ICON+'</span><span class="xtext"></span>';
 b.lastChild.textContent=label;
}
const run=()=>document.querySelectorAll(SEL).forEach(skin);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
run();
})();
