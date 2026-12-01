import test from 'node:test';import assert from 'node:assert/strict';
import {fleet,createShip,stepShip} from '../src/sim.js';
import {changeDepth,depthMode,submarineCamera} from '../src/submarine.js';
const sub=()=>createShip(fleet.find(s=>s.id==='leviathan'));
test('F emerge e C mergulha em passos de 10 m; Q/E permanecem',()=>{let s=sub();assert.equal(changeDepth(s,'c'),true);assert.equal(s.depthTarget,10);changeDepth(s,'e');assert.equal(s.depthTarget,20);changeDepth(s,'f');assert.equal(s.depthTarget,10);changeDepth(s,'q');assert.equal(s.depthTarget,0);});
test('profundidade permanece no intervalo configurado',()=>{let s=sub();for(let i=0;i<20;i++)changeDepth(s,'c');assert.equal(s.depthTarget,40);stepShip(s,1);assert.equal(s.depth,3);stepShip(s,20);assert.equal(s.depth,40);for(let i=0;i<20;i++)changeDepth(s,'f');stepShip(s,20);assert.equal(s.depth,0);});
test('C e F não alteram profundidade de navio de superfície',()=>{let s=createShip(fleet[0]);assert.equal(changeDepth(s,'f'),false);assert.equal(changeDepth(s,'c'),false);assert.equal(s.depthTarget,0);});
test('câmera externa e periscópio na superfície; câmera imersa em profundidade',()=>{let s=sub();assert.equal(depthMode(s.depth),'SUPERFÍCIE');assert.ok(submarineCamera(s,0,100).eye[1]>0);s.depth=10;assert.equal(depthMode(s.depth),'PERISCÓPIO');assert.ok(submarineCamera(s,0,100,true).eye[1]>0);s.depth=20;assert.equal(depthMode(s.depth),'SUBMERSO');for(const scope of [false,true]){const c=submarineCamera(s,0,100,scope);assert.ok(c.underwater&&c.eye[1]<0&&c.target[1]<0);}});

test('X não modifica a profundidade; C/F continuam específicos da classe',()=>{const s=sub();changeDepth(s,'c');assert.equal(changeDepth(s,'x'),false);assert.equal(s.depthTarget,10);changeDepth(s,'f');assert.equal(s.depthTarget,0);});
