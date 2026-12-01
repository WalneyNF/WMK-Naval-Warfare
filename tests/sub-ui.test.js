import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),hud=readFileSync(new URL('../src/subhud.js',import.meta.url),'utf8');
test('botão direito não seleciona contatos do submarino',()=>{assert.match(main,/if\(e.button===2&&isSubmarine\(ship\)\)\{return;\}/);});
test('interface diferencia seleção, marca ativa e recarga',()=>{assert.match(hud,/SEM CONTATO SELECIONADO/);assert.match(hud,/SEM MARCA/);assert.match(hud,/MARCA ATIVA/);assert.match(hud,/PULSO EM RECARGA/);});
