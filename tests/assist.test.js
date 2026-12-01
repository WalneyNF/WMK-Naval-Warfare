import test from 'node:test';
import assert from 'node:assert/strict';
import {fleet,createShip,launchTorpedoes,stepShip} from '../src/sim.js';
import {launcherState,visualLane,placeLabels} from '../src/assist.js';
test('painéis individuais mostram cinco tubos e recarga independente',()=>{let s=createShip(fleet[2]);s.aim=-Math.PI/2;assert.equal(launcherState(s,0).status,'ready');assert.equal(launcherState(s,0).available,5);assert.equal(launcherState(s,1).status,'blocked');launchTorpedoes(s,[]);assert.equal(launcherState(s,0).status,'reload');assert.equal(launcherState(s,0).available,0);assert.equal(launcherState(s,1).available,5);stepShip(s,4);assert.equal(launcherState(s,0).progress,.5);stepShip(s,4);assert.equal(launcherState(s,0).status,'ready');});
test('faixa completa mantém geometria retangular dos dois lados',()=>{let s=createShip(fleet[2]);for(const side of [-1,1]){s.aim=side*Math.PI/2;const i=s.spec.torpedoes.findIndex(x=>x.side===side),[a,b,c,d]=visualLane(s,i,true);assert.ok([a,b,c,d].every(p=>p.x*side>s.spec.width/2));assert.ok(Math.abs((b.x-a.x)*(c.x-b.x)+(b.z-a.z)*(c.z-b.z))<1e-6);assert.ok(Math.abs(Math.hypot(b.x-a.x,b.z-a.z)-s.spec.torpedoes[i].projectile.range)<1e-6);}});
test('minimapa distribui sete rótulos agrupados sem sobreposição',()=>{const items=Array.from({length:7},(_,i)=>({name:'Navio '+i,x:155+i,y:155,w:50})),a=placeLabels(items);assert.equal(a.length,7);for(let i=0;i<a.length;i++){const x=a[i];assert.ok(x.x>=0&&x.y>=0&&x.x+x.w<=320&&x.y+x.h<=320);for(let j=0;j<i;j++){const y=a[j];assert.ok(x.x>=y.x+y.w||x.x+x.w<=y.x||x.y>=y.y+y.h||x.y+x.h<=y.y);}}});

test('seleção lateral pela câmera não depende do ponto travado e não tem zona morta',async()=>{
 const {selectLauncherSide,torpedoAvailable}=await import('../src/sim.js');
 const s=createShip(fleet[2],100,200,.9);s.aimPoint={x:1000,z:1000};s.aim=s.yaw+Math.PI/2;
 assert.equal(selectLauncherSide(s,s.yaw-Math.PI/2),-1);assert.equal(torpedoAvailable(s,0),true);
 assert.equal(selectLauncherSide(s,s.yaw),-1);assert.equal(torpedoAvailable(s,0),true);
 assert.equal(selectLauncherSide(s,s.yaw+Math.PI/2),1);assert.equal(torpedoAvailable(s,1),true);
 assert.deepEqual(s.aimPoint,{x:1000,z:1000});
});
test('trajetos virtuais e animação de saída coincidem com a faixa em todos os rumos',async()=>{
 const {selectLauncherSide,torpedoLane,stepShots}=await import('../src/sim.js');
 for(const spec of [fleet[0],fleet[2]])for(const yaw of [0,.71,Math.PI,-1.8])for(const side of [-1,1]){
  const s=createShip(spec,300,-150,yaw);selectLauncherSide(s,yaw+side*Math.PI/2);
  const i=spec.torpedoes.findIndex(t=>t.side===side),l=torpedoLane(s,i,true),p=[];
  assert.equal(launchTorpedoes(s,p,true),5);
  for(const a of p){const dx=a.entry.endX-a.x,dz=a.entry.endZ-a.z;assert.ok(Math.abs(dx*l.fz-dz*l.fx)<1e-8);assert.ok(dx*l.fx+dz*l.fz>0);assert.ok(Math.abs(a.vx*l.fz-a.vz*l.fx)<1e-8);const w=(a.entry.endX-l.center.x)*l.rx+(a.entry.endZ-l.center.z)*l.rz;assert.ok(Math.abs(w)<l.width/2);}
  const v=p.map(a=>[a.vx,a.vz]);s.yaw+=1.8;selectLauncherSide(s,s.yaw-side*Math.PI/2);stepShots(p,[],1);assert.deepEqual(p.map(a=>[a.vx,a.vz]),v);
 }
});
test('V só muda margem visual, sem mudar os cinco trajetos virtuais',()=>{
 const s=createShip(fleet[2]),t=createShip(fleet[2]);s.aim=t.aim=Math.PI/2;let a=[],b=[];launchTorpedoes(s,a,false);launchTorpedoes(t,b,true);assert.deepEqual(a.map(p=>p.entry),b.map(p=>p.entry));assert.deepEqual(a.map(p=>[p.vx,p.vz]),b.map(p=>[p.vx,p.vz]));
});
test('os dois lados podem ser usados sucessivamente durante recarga do primeiro',async()=>{
 const {selectLauncherSide}=await import('../src/sim.js');let s=createShip(fleet[2]),p=[];selectLauncherSide(s,-1);assert.equal(launchTorpedoes(s,p),5);selectLauncherSide(s,1);assert.equal(launcherState(s,1).status,'ready');assert.equal(launchTorpedoes(s,p),5);assert.equal(launcherState(s,1).status,'reload');assert.equal(p.length,10);stepShip(s,8);assert.equal(launcherState(s,1).status,'ready');assert.equal(launchTorpedoes(s,p),5);
});
