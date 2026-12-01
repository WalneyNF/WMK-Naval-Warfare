import {panelDefs,storageKey,parseLayout,clampPosition,setPanelHidden,setPanelPosition,clampSize,setPanelSize} from './layout-state.js';
export function createLayout({releaseMouse=()=>{},onEdit=()=>{}}={}){
 const $=id=>document.getElementById(id), root=$('layoutTools'), menu=$('layoutMenu'), editButton=$('layoutEdit'), openButton=$('layoutOpen');
 let state={};try{state=parseLayout(localStorage.getItem(storageKey));}catch{}
 let editing=false,drag=null,frame=0;const handles=new Map();
 function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}}
 function applicable(el){return !!el&&!el.hidden&&!el.closest('[hidden]');}
 function resetStyle(el){for(const p of ['position','left','top','right','bottom','transform','width','height'])el.style.removeProperty(p);}
 function apply(id){const el=$(id),p=state[id]||{};if(!el)return;el.classList.toggle('layout-hidden',p.hidden===true);
  if(!Number.isFinite(p.x)||!Number.isFinite(p.y)){resetStyle(el);el.classList.remove('layout-sized');return;}
  if(!applicable(el)||p.hidden)return;
  // Measure before overriding anchored CSS; preserve the width of auto-sized HUDs.
  const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
  const sized=Number.isFinite(p.w)&&Number.isFinite(p.h);const dims=sized?clampSize(0,0,p.w,p.h,innerWidth,innerHeight):{w:r.width,h:r.height};const size=clampPosition(p.x,p.y,dims.w,dims.h,innerWidth,innerHeight);el.classList.toggle('layout-sized',sized);if(sized){el.style.width=dims.w+'px';el.style.height=dims.h+'px';}
  el.style.position='fixed';el.style.left=size.x+'px';el.style.top=size.y+'px';el.style.right='auto';el.style.bottom='auto';el.style.transform='none';
  if(id==='controls'&&!sized)el.style.width=Math.min(innerWidth,r.width)+'px';
 }
 function toggle(id){state=setPanelHidden(state,id,!state[id]?.hidden);apply(id);save();refreshMenu();}
 function showAll(){for(const [id] of panelDefs){state=setPanelHidden(state,id,false);apply(id);}save();refreshMenu();}
 function reset(){state={};for(const [id] of panelDefs)apply(id);save();refreshMenu();}
 function refreshMenu(){for(const [id] of panelDefs){const cb=$('layout-check-'+id);if(cb)cb.checked=!state[id]?.hidden;}editButton.textContent=editing?'CONCLUIR EDIÇÃO':'EDITAR PAINÉIS';editButton.setAttribute('aria-pressed',String(editing));}
 function placeHandles(reapply=false){for(const [id] of panelDefs){const el=$(id);if(!el)continue;if(reapply&&applicable(el)&&!state[id]?.hidden){apply(id);}const handle=handles.get(id);if(!handle)continue;const grip=handle.grip;const r=el.getBoundingClientRect();handle.hidden=!editing||!applicable(el)||!!state[id]?.hidden||r.width<1||r.height<1;grip.hidden=handle.hidden;if(!handle.hidden){grip.style.left=Math.max(0,Math.min(innerWidth-20,r.right-20))+'px';grip.style.top=Math.max(0,Math.min(innerHeight-20,r.bottom-20))+'px';handle.style.left=Math.max(0,Math.min(innerWidth-handle.offsetWidth,r.left))+'px';handle.style.top=Math.max(0,r.top-25)+'px';}}}
 function tick(){placeHandles();if(editing)frame=requestAnimationFrame(tick);}
 function setEdit(v){if(editing===v)return;editing=v;drag=null;onEdit(v);document.body.classList.toggle('layout-editing',v);if(v){releaseMouse();cancelAnimationFrame(frame);tick();}else{cancelAnimationFrame(frame);placeHandles();}refreshMenu();}
 function setMenu(v){menu.hidden=!v;if(v){releaseMouse();refreshMenu();}}
 for(const [id,title,shortcut] of panelDefs){const label=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.id='layout-check-'+id;cb.addEventListener('change',()=>toggle(id));label.append(cb,document.createTextNode(' '+title+' · Shift+'+shortcut));menu.querySelector('.layout-list').append(label);
  const handle=document.createElement('div');handle.className='layout-handle';handle.hidden=true;const move=document.createElement('button');move.type='button';move.textContent='⠿ '+title;move.title='Arraste para mover';const close=document.createElement('button');close.type='button';close.textContent='×';close.title='Ocultar painel';close.setAttribute('aria-label','Ocultar '+title);close.onclick=()=>toggle(id);handle.append(move,close);root.append(handle);handles.set(id,handle);const grip=document.createElement('button');grip.className='layout-grip';grip.type='button';grip.textContent='↘';grip.title='Arraste para redimensionar '+title;grip.hidden=true;root.append(grip);handle.grip=grip;grip.addEventListener('pointerdown',e=>{if(!editing||e.button!==0)return;const r=$(id).getBoundingClientRect();drag={id,resize:true,x:r.left,y:r.top,w:r.width,h:r.height,sx:e.clientX,sy:e.clientY,pointer:e.pointerId};grip.setPointerCapture(e.pointerId);e.preventDefault();});grip.addEventListener('pointermove',e=>{if(drag?.id!==id||!drag.resize||drag.pointer!==e.pointerId)return;const {x,y,w,h,sx,sy}=drag;const pos=clampPosition(x,y,Math.min(w,innerWidth),Math.min(h,innerHeight),innerWidth,innerHeight);const dims=clampSize(pos.x,pos.y,w+e.clientX-sx,h+e.clientY-sy,innerWidth,innerHeight);state=setPanelSize(setPanelPosition(state,id,pos.x,pos.y),id,dims.w,dims.h);apply(id);save();});for(const event of ['pointerup','pointercancel','lostpointercapture'])grip.addEventListener(event,()=>{if(drag?.id===id){drag=null;save();}});
  move.addEventListener('pointerdown',e=>{if(!editing||e.button!==0)return;const el=$(id),r=el.getBoundingClientRect();drag={id,dx:e.clientX-r.left,dy:e.clientY-r.top,pointer:e.pointerId};move.setPointerCapture(e.pointerId);e.preventDefault();});
  move.addEventListener('pointermove',e=>{if(drag?.id!==id||drag.resize||drag.pointer!==e.pointerId)return;const r=$(id).getBoundingClientRect(),pos=clampPosition(e.clientX-drag.dx,e.clientY-drag.dy,r.width,r.height,innerWidth,innerHeight);state=setPanelPosition(state,id,pos.x,pos.y);apply(id);save();});
  const end=()=>{if(drag?.id===id){drag=null;save();}};move.addEventListener('pointerup',end);move.addEventListener('pointercancel',end);move.addEventListener('lostpointercapture',end);
 }
 openButton.onclick=()=>setMenu(menu.hidden);editButton.onclick=()=>{setEdit(!editing);if(editing)setMenu(false);};$('layoutRestore').onclick=showAll;$('layoutReset').onclick=reset;$('layoutClose').onclick=()=>setMenu(false);
 $('layoutExport').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='wmk-layout.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};$('layoutImport').onclick=()=>$('layoutFile').click();$('layoutFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const raw=await file.text(),obj=JSON.parse(raw);if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Formato inválido');state=parseLayout(raw);for(const [id] of panelDefs)apply(id);save();refreshMenu();}catch(err){alert('Layout inválido: '+err.message);}finally{e.target.value='';}};
 // Capture before the game input listener. Shift digits must never switch equipment.
 window.addEventListener('keydown',e=>{const form=/INPUT|SELECT|TEXTAREA/.test(e.target?.tagName||'');if($('modal')?.open)return;
  if(e.code==='F6'&&!e.shiftKey&&!e.ctrlKey&&!e.altKey&&!form){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle('airFlight');return;}
  if(e.code==='F2'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){setEdit(!editing);setMenu(false);}return;}
  if(e.code==='Escape'&&editing){e.preventDefault();e.stopImmediatePropagation();setEdit(false);return;}
  const def=e.shiftKey&&!e.ctrlKey&&!e.altKey&&panelDefs.find(([, ,key])=>e.code===(key.startsWith('F')?key:'Digit'+key));
  if(def&&!form){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle(def[0]);return;}
  if(e.code==='F3'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)showAll();return;}
  if(editing&&!form){e.stopImmediatePropagation();if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();}
 },true);
 window.addEventListener('resize',()=>placeHandles(true));
 // Context-specific visibility is managed by the game; apply saved coordinates when a panel becomes available.
 const availability=new Map(panelDefs.map(([id])=>[id,applicable($(id))]));const observer=new MutationObserver(()=>{let changed=false;for(const [id] of panelDefs){const current=applicable($(id));if(current!==availability.get(id)){availability.set(id,current);if(current)apply(id);changed=true;}}if(changed&&editing)placeHandles();});for(const id of ['battle',...panelDefs.map(d=>d[0])])if($(id))observer.observe($(id),{attributes:true,attributeFilter:['hidden']});
 for(const [id] of panelDefs)apply(id);refreshMenu();
 return {toggle,showAll,reset,isEditing:()=>editing,blocksGame:()=>editing||!menu.hidden,refresh:()=>placeHandles(true)};
}
