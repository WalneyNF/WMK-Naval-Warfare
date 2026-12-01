// Interface de assistência para a simulação arcade fictícia. Não altera a mira nem dispara.
import {clamp, torpedoSide, torpedoLane} from './sim.js';
export function launcherState(ship,i){
 const t=ship.spec.torpedoes?.[i];if(!t)return null;
 const remaining=Math.max(0,ship.torpedoCool[i]);const active=torpedoSide(ship)===t.side;
 return {i,active,remaining,count:t.count,available:remaining===0?t.count:0,progress:clamp(1-remaining/t.reload,0,1),status:remaining>0?'reload':active?'ready':'blocked',side:t.side===-1?'Boreste':'Bombordo'};
}
export function visualLane(ship,i,wide){
 const lane=torpedoLane(ship,i,wide);if(!lane)return null;
 return lane.corners;
}
export function placeLabels(items,size=320){
 const used=[],result=[];
 const overlaps=(a,b)=>a.x<b.x+b.w+2&&a.x+a.w+2>b.x&&a.y<b.y+b.h+2&&a.y+a.h+2>b.y;
 for(const item of items){const w=Math.min(size-8,Math.max(24,item.w+6)),h=14;let chosen;
  for(let r=12;r<=100&&!chosen;r+=12){for(const [dx,dy] of [[0,-r],[r,0],[-r,0],[0,r],[r,-r],[-r,-r],[r,r],[-r,r]]){let a={x:clamp(item.x+dx-w/2,3,size-w-3),y:clamp(item.y+dy-h/2,3,size-h-3),w,h};if(!used.some(b=>overlaps(a,b))){chosen=a;break;}}}
  if(chosen){used.push(chosen);result.push({...item,...chosen,anchorX:item.x,anchorY:item.y});}
 }
 return result;
}
