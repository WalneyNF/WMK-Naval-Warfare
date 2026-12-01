import {stepSignal} from './operations.js';
// Sistemas exclusivamente arcade; nenhuma modelagem de sensores ou armamentos reais.
import {segmentHull} from './navigation.js';
export const isSub=s=>s.spec.id==='leviathan';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function initSub(s){if(!isSub(s))return;s.sub={battery:100,air:100,depthRate:0,trim:0,ballast:0,bottom:65,signalStock:8,signalCool:0,signalAge:null,signalScore:0,tubes:Array.from({length:6},(_,i)=>({id:i+1,bank:i<4?'proa':'popa',cool:0,total:1})),sonar:'passivo',mark:null,markTime:0,pulse:0,pingCool:0,repairCool:0,bank:'proa',ammo:'direct',alarm:'',stage:0};}
export function floorDepth(x,z){return 65+6*Math.sin(x*.003)*Math.cos(z*.002)+3*Math.sin(z*.007);}
export function safeDepth(s){return Math.min(s.spec.maxDepth??40,Math.max(0,floorDepth(s.x,s.z)-9));}
export function updateSub(s,dt){if(!s.sub)return;const a=s.sub;stepSignal(a,dt);a.bottom=floorDepth(s.x,s.z);a.ballast=clamp(a.ballast+(s.depthTarget/(s.spec.maxDepth||40)*100-a.ballast)*Math.min(1,dt*.8),0,100);a.trim+=(clamp(-a.depthRate*.06,-.18,.18)-a.trim)*Math.min(1,dt*2);for(const t of a.tubes)t.cool=Math.max(0,t.cool-dt);for(const k of ['pingCool','pulse','repairCool','markTime'])a[k]=Math.max(0,a[k]-dt);if(!a.markTime||a.mark?.hp<=0)a.mark=null;
 if(s.depth>10){a.battery=clamp(a.battery-dt*(.15+.35*Math.abs(s.speed)/s.spec.speed),0,100);a.air=clamp(a.air-dt*.22,0,100);}else{a.battery=clamp(a.battery+dt*.9,0,100);a.air=clamp(a.air+dt*1.8,0,100);}
 const limit=safeDepth(s);a.alarm='';if(s.depthTarget>limit||s.depth>limit){s.depthTarget=Math.min(s.depthTarget,limit);s.depth=Math.min(s.depth,limit);a.alarm='LIMITE DO FUNDO';}if(a.battery<=0||a.air<=0){s.depthTarget=0;s.power=1;a.alarm='RETORNO À SUPERFÍCIE';}else if(a.battery<20||a.air<20)a.alarm='AUTONOMIA BAIXA';
 if(a.stage===0&&s.depth>=19)a.stage=1;if(a.stage===1&&a.pulse>0)a.stage=2;if(a.stage===2&&s.depth<1)a.stage=3;
}
export function contactList(s,targets){return targets.filter(t=>t.hp>0&&Math.hypot(t.x-s.x,t.z-s.z)<=(s.sub?.pulse>0?2600:1500)).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z));}
export function pulse(s,target){const a=s.sub;if(!a||a.pingCool>0)return false;a.sonar='ativo';a.pulse=5;a.pingCool=9;if(target&&target.team==='red'&&contactList(s,[target]).length){a.mark=target;a.markTime=14;}return true;}
export function repair(s){const a=s.sub;if(!a||a.repairCool>0||s.hp>=s.spec.hp||s.hp<=0)return false;s.hp=Math.min(s.spec.hp,s.hp+900);a.repairCool=35;return true;}
export function launchSub(s,shots){const a=s.sub;if(!a||s.hp<=0)return 0;const ammo=s.spec.subEquipment[a.ammo];if(!ammo||a.ammo==='guided'&&(!a.mark||!a.markTime||a.mark.hp<=0))return 0;const t=a.tubes.find(t=>t.bank===a.bank&&t.cool<=0);if(!t)return 0;const dir=s.yaw+(a.bank==='popa'?Math.PI:0),x=s.x+Math.sin(dir)*s.spec.length*.51,z=s.z+Math.cos(dir)*s.spec.length*.51;
 // Tokens do jogo com animação abstrata; o tipo guiado usa somente o contato virtual marcado.
 shots.push({kind:'torpedo',subToken:true,owner:s,x,z,y:-s.depth,vx:Math.sin(dir)*ammo.speed,vz:Math.cos(dir)*ammo.speed,life:ammo.duration,damage:ammo.damage,tube:t.id,gameMark:a.ammo==='guided'?a.mark:null,visualSpeed:ammo.speed});t.cool=t.total=ammo.reload;return 1;}
export function stepSubToken(p,targets,dt){const t=p.gameMark;if(t&&t.hp>0&&t.team!==p.owner.team){const dx=t.x-p.x,dz=t.z-p.z,len=Math.hypot(dx,dz)||1;p.vx=dx/len*p.visualSpeed;p.vz=dz/len*p.visualSpeed;p.y+=clamp(-t.depth-p.y,-dt*8,dt*8);} }
export function tokenCanHit(p,t){return !p.subToken?t.depth<=5:Math.abs(p.y+(t.depth||0))<=(isSub(t)?6:10);}
