// หน้า "เพิ่มคลาส" แบบใหม่ (หน้าแก้ไขรายการยังเป็นแบบเดิม)
(()=>{
const css=document.createElement('style');
css.textContent=`
#ed.add .edm{max-width:520px}
#ed.add .edbody{display:flex;flex-direction:column;gap:12px}
#ed.add .frow{display:contents}
#ed.add .fld{margin:0;min-width:0}
#ed.add #fw_topic{display:block;margin:0}
#fw_major>.fld{order:11}
#fw_type{order:1}#fw_subject{order:2}#fw_topic{order:3}#fw_time{order:4}#fw_teacher{order:5}#fw_loc{order:6}
#ac_more{order:7}#fw_years{order:8}#fw_day{order:9}#fw_rep{order:10}#fw_major{order:11}#fw_note{order:12}
#ed.add:not(.more) #fw_years,#ed.add:not(.more) #fw_day,#ed.add:not(.more) #fw_rep,#ed.add:not(.more) #fw_major>.fld,#ed.add:not(.more) #fw_note{display:none!important}
#ac_more,#ac_time{display:none}
#ed.add #ac_more{display:block;min-height:44px;text-align:left;background:none;border:0;padding:0;color:var(--txt);cursor:pointer}
#ed.add #fw_time>.ctl{display:none}
#ed.add #ac_time{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#ac_time label{font-size:13px;color:var(--mut)}
#ac_time input{box-sizing:border-box;width:100%;min-height:44px;margin:4px 0 0;padding:0 10px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--txt);font:inherit}`;
document.head.appendChild(css);
const ed=$('#ed'),body=ed.querySelector('.edbody');
const more=document.createElement('button');more.type='button';more.id='ac_more';body.appendChild(more);
const label=()=>{const on=ed.classList.contains('more');more.textContent=(on?'▾':'▸')+' เพิ่มเติม (ชั้นปี วัน สัปดาห์ หมายเหตุ)';more.setAttribute('aria-expanded',on)};
more.onclick=()=>{ed.classList.toggle('more');label()};
const box=document.createElement('div');box.id='ac_time';
box.innerHTML='<label>เริ่ม<input type="time" id="ac_s"></label><label>จบ<input type="time" id="ac_e"></label>';
$('#fw_time').appendChild(box);
const join=()=>{const s=$('#ac_s').value,e=$('#ac_e').value;$('#f_time').value=s?(e?s+' - '+e:s):''};
box.oninput=join;box.onchange=join;
const sub=()=>{if(ed.classList.contains('add'))$('#est').textContent=`${$('#ydd_t').textContent} · ${DAYS[+$('#f_day').value]} · สัปดาห์ที่ ${wk}`};
$('#f_day').addEventListener('change',sub);
new MutationObserver(sub).observe($('#ydd_t'),{childList:true,characterData:true,subtree:true});
const open0=openEd;
openEd=function(item,day){
 open0(item,day);
 ed.classList.toggle('add',!item);ed.classList.remove('more');
 if(!item&&typeof ydRender=='function')ydRender([year]);
 if(!item){$('#et').textContent='เพิ่มคลาส';$('#ac_s').value=$('#ac_e').value='';label();sub()}
};
})();
