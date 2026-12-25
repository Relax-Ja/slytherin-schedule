// ปุ่มจัดการประกาศบนแถบปักหมุดในหน้าหลัก (แสดงเฉพาะโหมดแก้ไข)
(()=>{
const css=document.createElement('style');
css.textContent=`
#nbtn{display:none!important}
.nc-row{display:flex;align-items:center;justify-content:flex-start;text-align:left;flex-wrap:wrap;gap:10px;margin:0 0 12px}
.nc-row>.nt{margin:0!important;min-width:0;max-width:calc(100% - 56px);overflow-wrap:anywhere}
.nc-wrap{position:relative;flex:none}
.nc-wrap>button,.nc-add{min-width:44px;min-height:44px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--txt);font:inherit;cursor:pointer}
.nc-add{border-style:dashed;border-color:var(--g2);padding:0 18px}
.nc-menu{position:absolute;right:0;top:calc(100% + 6px);z-index:8;min-width:190px;padding:6px;border:1px solid var(--g2);border-radius:14px;background:var(--panel);box-shadow:0 12px 30px rgba(0,0,0,.35);text-align:left}
.nc-menu button{display:block;width:100%;min-height:44px;margin:0;padding:0 12px;border:0;border-radius:10px;background:none;color:var(--txt);font:inherit;text-align:left;cursor:pointer}
.nc-menu button:hover{background:rgba(120,190,145,.16)}.nc-menu .nc-del{color:#e5635d}`;
document.head.appendChild(css);
const close=()=>{document.querySelectorAll('.nc-menu').forEach(m=>m.remove());document.querySelectorAll('.nc-wrap>button').forEach(b=>b.setAttribute('aria-expanded','false'))};
const edit=()=>{openNM();$('#nm_t').textContent=NT?'แก้ไขประกาศ':'เพิ่มประกาศ'};
function menu(wrap){
 const m=document.createElement('div');m.className='nc-menu';
 m.innerHTML='<button type="button" data-a="edit">✏️ แก้ไขข้อความ</button><button type="button" data-a="copy">📋 คัดลอกข้อความ</button><button type="button" data-a="del" class="nc-del">🗑 ลบประกาศ</button>';
 m.onclick=async e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.a=='edit'){close();edit()}
  else if(b.dataset.a=='copy'){close();try{await navigator.clipboard.writeText(NT);toast('คัดลอกแล้ว')}catch(x){toast('คัดลอกไม่สำเร็จ')}}
  else if(!b.dataset.c){b.dataset.c=1;b.textContent='กดอีกครั้งเพื่อยืนยันลบ'}
  else{NT='';try{localStorage.setItem('slyth-notice','')}catch(x){}toast('ลบประกาศแล้ว');render()}};
 wrap.appendChild(m);
 if(m.getBoundingClientRect().left<8){m.style.right='auto';m.style.left='0'} /* ข้อความสั้น: กันเมนูล้นขอบซ้าย */
}
function add(){
 if(page!='home'||!EDIT||$('.nc-row')||$('.nc-add'))return;
 const anchor=$('#nbtn');if(!anchor)return;
 const row=document.createElement('div');row.className='nc-row';
 const nt=NT&&$('#m .nt');
 if(nt){
  nt.before(row);row.appendChild(nt);
  const w=document.createElement('div');w.className='nc-wrap';w.innerHTML='<button type="button" aria-label="จัดการประกาศ" aria-expanded="false">⋯</button>';
  row.appendChild(w);
  w.firstChild.onclick=e=>{e.stopPropagation();const open=w.querySelector('.nc-menu');close();if(!open){menu(w);w.firstChild.setAttribute('aria-expanded','true')}};
 }else if(!NT){
  row.innerHTML='<button type="button" class="nc-add">📌 + เพิ่มประกาศ</button>';anchor.closest('.bar').before(row);
  row.firstChild.onclick=e=>{e.stopPropagation();edit()};
 }
}
document.addEventListener('click',close);
addEventListener('keydown',e=>{if(e.key=='Escape')close()});
const base=render;render=function(){base.apply(this,arguments);add()};
new MutationObserver(add).observe($('#m'),{childList:true});
add();
})();
