import {initSub,updateSub,stepSubToken,tokenCanHit} from './subsystems.js';
import {segmentHull} from './navigation.js';
export const fleet=await Promise.all(['atlantis','atlas','orion','leviathan','poseidon'].map(async id=>{const url=new URL(`../data/ships/${id}.json`,import.meta.url);if(url.protocol==='file:'){const {readFile}=await import('node:fs/promises');return JSON.parse(await readFile(url,'utf8'));}const r=await fetch(url);if(!r.ok)throw Error(`Navio ${id}: HTTP ${r.status}`);return r.json();}));

export const powers=[-.35,0,.25,.5,.75,1], labels=['RÉ','STOP','1/4','1/2','3/4','FULL'];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const approach=(a,b,d)=>a+clamp(b-a,-d,d);
export function createShip(spec,x=0,z=0,yaw=0){const ship={spec,x,z,yaw,speed:0,power:1,rudder:0,hp:spec.hp,aim:yaw,angles:spec.turretConfig.map(t=>t.facing*Math.PI/180),cool:Array(spec.turrets).fill(0),torpedoCool:(spec.torpedoes||[]).map(()=>0),launcherPreset:0,depth:0,depthTarget:0};initSub(ship);return ship;}
export const steering=(left,right)=>(left?1:0)-(right?1:0);
export function turretAim(s,i){const z=turretZ(s.spec,i);return s.aimPoint?Math.atan2(s.aimPoint.x-s.x-Math.sin(s.yaw)*z,s.aimPoint.z-s.z-Math.cos(s.yaw)*z):s.aim;}
export function permitted(s,i,a=wrap(turretAim(s,i)-s.yaw)){const t=s.spec.turretConfig[i];return Math.abs(wrap(a-t.facing*Math.PI/180))<=t.arc*Math.PI/180;}
export function aligned(s,i){return permitted(s,i)&&Math.abs(wrap(turretAim(s,i)-s.yaw-s.angles[i]))<.025;}
export function turretGoal(s,i){const t=s.spec.turretConfig[i],base=t.facing*Math.PI/180,lim=t.arc*Math.PI/180;return wrap(turretAim(s,i)-s.yaw);}
export function ready(s,i){return s.cool[i]<=0&&aligned(s,i);}
export function moveTarget(s,dt){if(s.hp<=0)return; s.power=s.patrolPower??3;stepShip(s,dt,s.patrolTurn||0);if(Math.hypot(s.x,s.z)>3400)s.patrolTurn=.45;else if(Math.hypot(s.x,s.z)<2800)s.patrolTurn=s.baseTurn||.08;}

export function stepShip(s,dt,steer=0){const previousDepth=s.depth;s.depth=approach(s.depth,s.depthTarget,dt*3);if(s.sub)s.sub.depthRate=dt>0?(s.depth-previousDepth)/dt:0;s.speed=approach(s.speed,s.spec.speed*powers[s.power],dt*(s.spec.type==='Encouraçado'?1.1:2.1));s.rudder=approach(s.rudder,steer,dt*2.5);s.yaw=wrap(s.yaw+s.rudder*s.spec.turn*(s.speed/s.spec.speed)*dt);s.x+=Math.sin(s.yaw)*s.speed*.514444*dt;s.z+=Math.cos(s.yaw)*s.speed*.514444*dt;s.torpedoCool=s.torpedoCool.map(v=>Math.max(0,v-dt));for(let i=0;i<s.cool.length;i++){s.cool[i]=Math.max(0,s.cool[i]-dt);const t=s.spec.turretConfig[i]; const delta=wrap(turretGoal(s,i)-s.angles[i]);s.angles[i]=wrap(s.angles[i]+clamp(delta,-dt*t.rotationSpeed,dt*t.rotationSpeed));}updateSub(s,dt);}
// All distances and damage are fictional arcade game parameters.
export const AIM_HEIGHT=6;
export function turretZ(spec,i){return spec.length*spec.turretConfig[i].mount;}
export function fire(s,shots){let n=0;for(let i=0;i<s.cool.length;i++){
 if(!ready(s,i))continue;const t=s.spec.turretConfig[i],a=s.yaw+s.angles[i],offset=turretZ(s.spec,i),size=s.spec.width*(s.spec.id==='atlas'?.48:.38),barrel=size*1.775;
 const x=s.x+Math.sin(s.yaw)*offset+Math.sin(a)*barrel,z=s.z+Math.cos(s.yaw)*offset+Math.cos(a)*barrel,y=10.35+(i===1?3:0);
 const end=s.aimPoint||{x:x+Math.sin(a)*4680,z:z+Math.cos(a)*4680,y:AIM_HEIGHT};
 const dx=end.x-x,dz=end.z-z,dy=(end.y??AIM_HEIGHT)-y,dist=Math.hypot(dx,dz,dy);if(dist<1)continue;
 const life=dist/260;s.cool[i]=t.reload;shots.push({x,z,y,vx:dx/life,vz:dz/life,vy:dy/life,life,damage:t.projectile.damage,kind:'shell',turret:i,owner:s});n++;
 }return n;}
export function stepShots(shots,targets,dt,onHit=()=>{}){for(let i=shots.length-1;i>=0;i--){const p=shots[i];let remaining=dt;
 // The launch animation is cosmetic: no collision or range consumption before splash.
 if(p.kind==='torpedo'&&p.entry){const e=p.entry,used=Math.min(remaining,e.duration-e.elapsed);e.elapsed+=used;remaining-=used;const f=clamp(e.elapsed/e.duration,0,1);p.x=e.x+(e.endX-e.x)*f;p.z=e.z+(e.endZ-e.z)*f;p.y=e.y*(1-f)+.55*f+Math.sin(Math.PI*f)*2;if(f>=1-1e-9){p.x=e.endX;p.z=e.endZ;p.entry=null;p.y=.55;p.splash=.35;}else continue;}
 if(remaining<=0)continue;if(p.subToken)stepSubToken(p,targets,remaining);if(p.splash)p.splash=Math.max(0,p.splash-remaining);const ox=p.x,oz=p.z,step=Math.min(remaining,p.life);p.x+=p.vx*step;p.z+=p.vz*step;p.y+=(p.vy||0)*step;p.life-=step;
 let hit=null,best=Infinity;for(const t of targets){if(t===p.owner||t.hp<=0||(t.team&&t.team===p.owner.team)||!tokenCanHit(p,t))continue;const k=segmentHull({x:ox,z:oz},p,t);if(k!==null&&k<best){best=k;hit=t;}}
 if(hit){p.x=ox+(p.x-ox)*best;p.z=oz+(p.z-oz)*best;const before=hit.hp;hit.hp=Math.max(0,hit.hp-p.damage);onHit(hit,p,before-hit.hp);shots.splice(i,1);}else if(p.life<=1e-9)shots.splice(i,1);
 }}
// Fixed lateral equipment for this fictional arcade game. Camera selection is independent of target lock.
export function torpedoSide(s){return s.launcherSide ?? (Math.sin(wrap(s.aim-s.yaw))<0?-1:1);}
export function selectLauncherSide(s,viewYaw){const lateral=Math.sin(wrap(viewYaw-s.yaw));if(Math.abs(lateral)>.15)s.launcherSide=Math.sign(lateral);else s.launcherSide??=torpedoSide(s);const forward=Math.cos(wrap(viewYaw-s.yaw));s.launcherPreset=forward>.38?1:forward<-.38?-1:0;return s.launcherSide;}
export function torpedoAvailable(s,i){const t=s.spec.torpedoes?.[i];return !!t&&s.torpedoCool[i]<=0&&torpedoSide(s)===t.side;}
// Same fixed game-space geometry drives model, entry animation and lane preview.
export const launcherMount={x:.36,z:-.18,tubeLength:.32,tubeSpacing:1.1,y:9};
export function torpedoLane(s,i,wide=false){const t=s.spec.torpedoes?.[i];if(!t)return null;const side=t.side,L=s.spec.length,W=s.spec.width,m=launcherMount;
 const a=s.yaw+side*Math.PI/2-side*(s.launcherPreset||0)*Math.PI/9;
 const fx=Math.sin(a),fz=Math.cos(a),rx=-fz*side,rz=fx*side;const sx=Math.cos(s.yaw)*side,sz=-Math.sin(s.yaw)*side;
 const base={x:s.x+sx*W*m.x+Math.sin(s.yaw)*L*m.z+fx*W*m.tubeLength/2,z:s.z+sz*W*m.x+Math.cos(s.yaw)*L*m.z+fz*W*m.tubeLength/2};
 const gap=W*.8+18,spacing=m.tubeSpacing,center={x:base.x+fx*gap,z:base.z+fz*gap};
 // V changes the display margin only; fixed tubes retain their own parallel virtual paths.
 const width=spacing*(t.count-1)+(wide?18:6),range=t.projectile.range;
 const point=(d,w)=>({x:center.x+fx*d+rx*w,z:center.z+fz*d+rz*w});
 return {base,center,fx,fz,rx,rz,spacing,width,range,corners:[point(0,-width/2),point(range,-width/2),point(range,width/2),point(0,width/2)]};}
export function launchTorpedoes(s,shots,wide=false){let count=0;for(let i=0;i<s.torpedoCool.length;i++){if(!torpedoAvailable(s,i))continue;const t=s.spec.torpedoes[i],lane=torpedoLane(s,i,wide),speed=65;for(let j=0;j<t.count;j++){const d=(j-(t.count-1)/2)*lane.spacing,x=lane.base.x+lane.rx*d,z=lane.base.z+lane.rz*d,endX=lane.center.x+lane.rx*d,endZ=lane.center.z+lane.rz*d;shots.push({kind:'torpedo',x,z,y:launcherMount.y,vx:lane.fx*speed,vz:lane.fz*speed,life:t.projectile.range/speed,damage:t.projectile.damage,launcher:i,tube:j,owner:s,entry:{x,z,y:launcherMount.y,endX,endZ,duration:.65,elapsed:0}});count++;}s.torpedoCool[i]=t.reload;}return count;}
