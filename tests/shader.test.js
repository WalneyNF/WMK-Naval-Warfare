import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('precisão explícita e compatível nos shaders compartilhados',()=>{
 const src=readFileSync(new URL('../src/gl.js',import.meta.url),'utf8');
 const shaders=['vert','frag'].map(n=>src.match(new RegExp('const '+n+'=`([^`]+)`'))[1]);
 for(const shader of shaders){assert.match(shader,/uniform mediump float (?:time,water|water,time);/);assert.match(shader,/varying mediump vec3 n,p;/);}
});
