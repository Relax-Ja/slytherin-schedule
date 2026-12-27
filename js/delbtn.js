// ปุ่มลบทุกจุดใช้หน้าตาเดียวกัน (ดีไซน์จาก Uiverse.io โดย Tsiangana)
(()=>{
const SEL='#b_del,#nm_del,#f_subject_del,#f_teacher_del,#pl_mode,#pl_dd,#rl_del,[data-bd],[data-cx=del],[data-cx=yes],[data-nd],[data-ndy],.nc-del,button.del';
const ICON='<svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/></svg>';
const css=document.createElement('style');
css.textContent=`
button.xdel.xdel:not(#_){box-sizing:border-box;display:inline-flex;align-items:center;justify-content:flex-start;flex:none;align-self:center;position:relative;gap:0!important;width:45px!important;min-width:45px!important;max-width:none!important;height:45px!important;min-height:45px!important;padding:0!important;border:0!important;border-radius:50%!important;overflow:hidden;cursor:pointer;color:#fff!important;font-family:inherit;box-shadow:2px 2px 10px rgba(0,0,0,.199)!important;background:linear-gradient(250deg,rgba(255,135,65,1) 15%,rgba(255,65,65,1) 65%)!important;transition-duration:.3s}
button.xdel>*{pointer-events:none}
button.xdel.xdel:not(#_){justify-self:start;margin-right:auto!important;flex-basis:auto!important}
.xsign{display:flex;align-items:center;justify-content:center;width:100%;transition-duration:.3s}
.xsign svg{width:17px;height:17px}
.xtext{position:absolute;right:0;width:0;opacity:0;overflow:hidden;white-space:nowrap;color:#fff;font-size:14px;font-weight:600;transition-duration:.3s}
button.xdel.xdel:not(#_):hover,button.xdel.xdel:not(#_):focus-visible{width:125px!important;border-radius:40px!important}
button.xdel:hover .xsign,button.xdel:focus-visible .xsign{width:30%;padding-left:20px}
button.xdel:hover .xtext,button.xdel:focus-visible .xtext{width:70%;opacity:1;padding-right:10px}
button.xdel:active{transform:translate(2px,2px)}button.xdel:disabled{opacity:.45}
/* ข้อความยาว (ยืนยันลบ) และรายการในเมนู: กางค้างให้พอดีข้อความ */
button.xdel.xdel:not(#_).xon{width:auto!important;min-width:125px!important;border-radius:40px!important}
button.xdel.xon .xsign{width:auto;padding-left:20px}
button.xdel.xon .xtext{position:static;width:auto;opacity:1;padding:0 18px 0 10px}
.nc-menu button.xdel.xdel:not(#_){display:flex;width:100%!important}
`;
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
 /* ป้ายปกติใช้ Delete ตามต้นฉบับ ส่วนข้อความยืนยันคงภาษาไทย */
 b.lastChild.textContent=b.classList.contains('xon')||b.id=='pl_mode'?label:'Delete';
}
const run=()=>document.querySelectorAll(SEL).forEach(skin);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
run();
})();
