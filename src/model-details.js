// Malhas complementares de autoria própria. Coordenadas artísticas em unidades do jogo.
// Cada parte: [malha,x,y,z,largura,altura,comprimento,cor,rotação].
export function shipDetails(spec,quality=1){const L=spec.length,W=spec.width,parts=[],light=[.63,.70,.71],steel=[.36,.45,.49],glass=[.10,.22,.27],deck=[.43,.48,.46],gold=[.78,.63,.33];const add=(...a)=>parts.push(a);const box=(x,y,z,w,h,l,c=steel,a=0)=>add('box',x,y,z,w,h,l,c,a);const cyl=(x,y,z,w,h,l,c=steel,a=0)=>add('cylinder',x,y,z,w,h,l,c,a);
if(spec.id==='leviathan'){box(0,2.9,0,W*.57,.55,L*.68,deck);add('sub',0,5,L*.065,W*.57,5,L*.19,steel,0);box(0,7.6,L*.065,W*.46,.32,L*.10,light);for(const side of [-1,1]){box(side*W*.65,3,L*.15,W*.85,.42,L*.07,steel,side*.13);box(side*W*.35,.2,-L*.38,W*.75,.35,L*.09,steel);for(let j=0;j<4;j++)box(side*W*.29,3.2,L*(.22-j*.035),.24,.15,L*.016,glass);}cyl(0,9,L*.02,.35,4,.35,light);box(0,10.7,L*.02,1.6,.4,.7,glass);return parts;}
if(spec.id==='poseidon'){for(const side of [-1,1]){for(let i=0;i<7;i++)box(side*W*.49,9.8,(i-3)*L*.11,W*.12,1.8,5,steel);for(let i=0;i<6;i++)box(side*W*.50,14.25,(i-2.5)*L*.145,.6,.2,1.4,gold);}for(let z of [-L*.26,L*.29]){box(W*.43,14.06,z,W*.245,.12,23,deck);for(let j of [-1,1])box(W*.43+j*W*.119,14.15,z,.28,.1,23,gold);}box(W*.36,25.3,-L*.05,W*.25,.8,L*.20,glass);box(W*.36,30,-L*.05,W*.22,.5,L*.17,steel);for(let j=0;j<4;j++)box(W*.36,23.8,-L*.12+j*L*.046,W*.245,.7,1.1,light);// Referências visuais das capturas 1–12, 17, 19, 25–31: apenas detalhes artísticos.
// Marcas de pouso nas duas vagas do Delta, sem mudar estacionamento ou colisão.
for(const z of [-80,-55]){add('ring',-12,14.26,z,16,.06,16,light,0);box(-14.5,14.27,z,.45,.08,5,light);box(-9.5,14.27,z,.45,.08,5,light);box(-12,14.27,z,5,.08,.45,light);}
// Bordas segmentadas, janelas e recortes laterais estilizados; quantidade reduzida em qualidade baixa.
for(const side of [-1,1]){const count=quality<.7?6:12;for(let i=0;i<count;i++){let z=(i/(count-1)-.5)*L*.82;box(side*W*.545,13.78,z,.42,.45,L*.75/count,steel);box(side*W*.545,14.08,z,.32,.15,L*.75/count,light);}for(const z of [-L*.17,L*.2]){box(side*W*.483,9.4,z,.38,3.2,11,glass);box(side*W*.49,7.9,z,.6,.35,11,light);}}
// Elementos da ilha e apoios decorativos na periferia, fora das vagas.
for(let j=0;j<(quality<.7?4:8);j++)box(W*.36,27.4,-L*.112+j*L*.018,W*.195,.55,L*.011,glass);
cyl(W*.36,31.5,-L*.035,2.6,2.6,2.6,light);
box(-W*.46,14.65,L*.36,2.4,1.1,3.5,gold);box(-W*.46,15.30,L*.362,1.65,.75,1.25,glass);
for(let x of [-W*.46-.95,-W*.46+.95])for(let z of [L*.36-1.1,L*.36+1.1])box(x,14.35,z,.6,.6,.9,steel);
box(-W*.33,14.24,L*.18,.35,.1,L*.35,gold,.12);for(let i=0;i<5;i++)box(-W*.3,14.23,L*.27+i*2, W*.23,.12,.45,light);return parts;}
const heavy=spec.id==='atlas',fast=spec.id==='orion';for(const side of [-1,1]){box(side*W*.37,10,L*.12,W*.2,1.2,L*.12,deck);for(let i=0;i<(quality<.7?3:6);i++)box(side*W*.285,14.2,L*(.07+i*.02),.32,.76,1.4,glass);for(let i=0;i<(heavy?4:fast?2:3);i++){let z=L*(-.27+i*.085);cyl(side*W*.34,8,z,2.8,1.3,2.8,steel);box(side*W*.34,9,z,2.5,1.2,2.2,light);}for(let z of [-L*.39,L*.36]){cyl(side*W*.22,7.3,z,1.2,1.3,1.2,steel);box(side*W*.22,7.8,z,1.6,.45,.9,light);}}
box(0,18.1,L*.13,W*.49,.65,L*.09,light);box(0,20,L*.13,W*.28,3,L*.045,steel);cyl(0,22,L*.13,.7,4,.7,light);return parts;}
