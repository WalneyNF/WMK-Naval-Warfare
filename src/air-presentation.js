// Animação puramente visual de atitude; não altera voo, posição física,
// equipamento, colisão, dano ou seleção de contatos.
const DURATION=1.6;
export function beginAirPresentation(g){if(g.spec.kind!=='fighter'||g.state!=='flight')return false;g.presentationAge=0;return true;}
export function stepAirPresentation(g,dt){if(g.presentationAge==null)return;if(g.state!=='flight'||g.presentationAge+dt>=DURATION){delete g.presentationAge;return;}g.presentationAge+=dt;}
export function airPresentation(g){if(g?.spec.kind!=='fighter'||g.state!=='flight'||g.presentationAge==null)return {pitch:0,offset:0};const t=Math.max(0,Math.min(1,g.presentationAge/DURATION)),pulse=Math.sin(Math.PI*t)**2;return {pitch:-Math.PI/9*pulse,offset:-Math.min(12,Math.max(0,g.y-25))*pulse};}
export function presentPlane(g,p){const a=airPresentation(g);return {...p,pitch:(p.pitch||0)+a.pitch,y:p.y+a.offset};}
