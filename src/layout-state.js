// Estado independente da simulação e da visibilidade contextual do HUD.
export const panelDefs = [
 ['info','Ficha da embarcação','1'],['fleet','Catálogo da frota','2'],
 ['mission','Missão e placar','3'],['navhud','Navegação e integridade','4'],
 ['subDepth','Profundidade e autonomia','5'],['weapons','Equipamentos e recarga','6'],
 ['mapbox','Mapa / radar / sonar','7'],['contact','Contato de superfície','8'],
 ['subContacts','Contatos submarinos','9'],['controls','Legenda dos controles','0'],
 ['airGroups','Operações aéreas','F4'],['airFlight','Instrumentos de voo','F5'],['airRadar','Radar aéreo','F6'],['airExercise','Equipamentos aéreos','F7'],['carrierCommand','Central de operações','F8'],['academyPanel','Objetivos da academia','F9']
];
export const storageKey='wmk-panel-layout-v1';
export function clampPosition(x,y,w,h,vw,vh){
 const maxX=Math.max(0,vw-w),maxY=Math.max(0,vh-h);
 return {x:Math.round(Math.min(maxX,Math.max(0,x))),y:Math.round(Math.min(maxY,Math.max(0,y)))};
}
export function parseLayout(raw){
 let input;try{input=JSON.parse(raw||'{}');}catch{return {};}
 if(!input||typeof input!=='object'||Array.isArray(input))return {};
 const result={};for(const [id] of panelDefs){const p=input[id];if(!p||typeof p!=='object')continue;
 const item={hidden:p.hidden===true};if(Number.isFinite(p.x)&&Number.isFinite(p.y)){item.x=p.x;item.y=p.y;}if(Number.isFinite(p.w)&&Number.isFinite(p.h)&&p.w>0&&p.h>0){item.w=p.w;item.h=p.h;}result[id]=item;}
 return result;
}
export function setPanelHidden(state,id,hidden){if(!panelDefs.some(([key])=>key===id))return state;return {...state,[id]:{...state[id],hidden:!!hidden}};}
export function setPanelPosition(state,id,x,y){if(!panelDefs.some(([key])=>key===id)||!Number.isFinite(x)||!Number.isFinite(y))return state;return {...state,[id]:{...state[id],x,y}};}

export function clampSize(x,y,w,h,vw,vh){const roomW=Math.max(1,vw-x),roomH=Math.max(1,vh-y);return {w:Math.round(Math.min(roomW,Math.max(Math.min(120,roomW),w))),h:Math.round(Math.min(roomH,Math.max(Math.min(48,roomH),h)))};}
export function setPanelSize(state,id,w,h){if(!panelDefs.some(([key])=>key===id)||!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return state;return {...state,[id]:{...state[id],w,h}};}
