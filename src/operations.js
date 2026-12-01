// WMK: gestão e observação fictícias, sem modelagem de sensores reais.
export const dutyNames=['Coordenação','Oficina','Apoio humanitário'];
export function initOperations(){return {duty:0,radarLayer:"all",work:0,rescue:0,inspections:0,service:0};}
export function setDuty(o,n){if(!o||!Number.isInteger(n)||n<0||n>=dutyNames.length)return false;o.duty=n;return true;}
export function stepOperations(o,c,dt){if(!o||!Number.isFinite(dt)||dt<0)return;const parked=c.groups.filter(g=>['deck','service'].includes(g.state)).length;if(o.duty===1&&parked){o.work+=dt*parked/4;if(o.work>=12){o.inspections+=Math.floor(o.work/12);o.work%=12;}}if(o.duty===2){o.rescue+=dt;if(o.rescue>=20){o.service+=Math.floor(o.rescue/20);o.rescue%=20;}}}
export function operationsSnapshot(c,ship,targets){const all=[ship,...targets].filter(t=>t.hp>0);return {deck:c.groups.filter(g=>g.state==='deck').reduce((n,g)=>n+g.aircraft.length,0),service:c.groups.filter(g=>g.state==='service').reduce((n,g)=>n+g.aircraft.length,0),air:c.groups.filter(g=>!['deck','service'].includes(g.state)).reduce((n,g)=>n+g.aircraft.length,0),allies:all.filter(t=>t.team==='blue').length,opponents:all.filter(t=>t.team==='red').length,integrity:100*ship.hp/ship.spec.hp};}
export function subNavigation(s){const rate=s.sub?.depthRate||0;return {trim: s.sub?.trim||0,rate,ballast:s.sub?.ballast||0,clearance:Math.max(0,(s.sub?.bottom||0)-s.depth),status:rate>.03?'DESCENDO':rate<-.03?'SUBINDO':'ESTÁVEL'};}
// Foguete de jogo: animação cenográfica e evento de HP virtual independente.
// Sem balística, sensores, guiagem ou parâmetros de armamento real.
export function signalExercise(s,target=null){const a=s.sub;if(!a||s.hp<=0||a.signalCool>0||a.signalStock<=0)return false;a.signalStock--;a.signalCool=6;a.signalAge=0;a.signalScore++;a.signalTarget=target?.team==='red'&&target.hp>0&&target!==s?target:null;a.signalPending=false;return true;}
export function stepSignal(a,dt){a.signalCool=Math.max(0,a.signalCool-dt);if(a.signalAge!==null){a.signalAge+=dt;if(a.signalAge>=2.5){a.signalAge=null;a.signalPending=true;}}}
export function signalVisual(s){const t=s.sub?.signalAge;if(t==null)return null;return {x:s.x,z:s.z,y:-s.depth+7+Math.sin(Math.PI*Math.min(1,t/2.5)/2)*20,alpha:1-t/2.5};}
export function consumeSignalImpact(s,targets,onHit=()=>{}){const a=s.sub;if(!a?.signalPending)return 0;a.signalPending=false;const t=a.signalTarget;a.signalTarget=null;if(!t||!targets.includes(t)||t.team!=='red'||t.hp<=0)return 0;const damage=Math.min(650,t.hp);t.hp-=damage;onHit(t,{x:t.x,z:t.z,y:-t.depth+3,kind:'foguete'},damage);return damage;}

export function radarLayer(c,targets,planes){const mode=c.manual?"all":c.operations?.radarLayer||"all";return {targets:mode==="air"?[]:targets,planes:mode==="surface"?[]:planes.filter(p=>c.manual||p.airborne)};}
export function setRadarLayer(o,mode){if(!["all","air","surface"].includes(mode))return false;o.radarLayer=mode;return true;}
