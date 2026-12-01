import test from 'node:test';import assert from 'node:assert/strict';
import {panelDefs,clampPosition,parseLayout,setPanelHidden,setPanelPosition} from '../src/layout-state.js';
test('os dezesseis painéis possuem identificadores e atalhos únicos',()=>{assert.equal(panelDefs.length,16);assert.equal(new Set(panelDefs.map(x=>x[0])).size,16);assert.equal(new Set(panelDefs.map(x=>x[2])).size,16);});
test('arraste limitado aos limites da janela',()=>{assert.deepEqual(clampPosition(-10,900,200,180,800,600),{x:0,y:420});assert.deepEqual(clampPosition(300,200,1000,1000,800,600),{x:0,y:0});});
test('layout válido conserva posição e visibilidade',()=>{assert.deepEqual(parseLayout('{"mapbox":{"x":30,"y":70,"hidden":true}}'),{mapbox:{x:30,y:70,hidden:true}});});
test('dados inválidos não corrompem estado',()=>{assert.deepEqual(parseLayout('erro'),{});assert.deepEqual(parseLayout('{"bogus":{"x":4,"y":3},"info":{"x":"5","y":2,"hidden":"true"}}'),{info:{hidden:false}});});
test('ocultar e mover são operações independentes',()=>{let s=setPanelPosition({},'weapons',50,60);s=setPanelHidden(s,'weapons',true);assert.deepEqual(s.weapons,{x:50,y:60,hidden:true});s=setPanelHidden(s,'weapons',false);assert.deepEqual(s.weapons,{x:50,y:60,hidden:false});});
test('alterar um painel preserva os demais',()=>{let s=setPanelPosition({},'mapbox',10,20);s=setPanelHidden(s,'subContacts',true);assert.deepEqual(s.mapbox,{x:10,y:20});assert.equal(s.subContacts.hidden,true);assert.equal(setPanelPosition(s,'foo',0,0),s);});

import {clampSize,setPanelSize} from '../src/layout-state.js';
test('dimensões são persistidas junto com posição e visibilidade',()=>{let s=setPanelPosition({},'subContacts',40,90);s=setPanelSize(s,'subContacts',350,480);s=setPanelHidden(s,'subContacts',true);assert.deepEqual(parseLayout(JSON.stringify(s)),s);});
test('redimensionamento respeita área disponível e tamanho mínimo',()=>{assert.deepEqual(clampSize(40,90,1000,1000,800,600),{w:760,h:510});assert.deepEqual(clampSize(0,0,1,1,800,600),{w:120,h:48});});
test('tamanho inválido não é armazenado e layout antigo continua válido',()=>{assert.deepEqual(parseLayout('{"info":{"x":1,"y":2,"w":-1,"h":100}}'),{info:{hidden:false,x:1,y:2}});let s={};assert.equal(setPanelSize(s,'info',0,100),s);});
