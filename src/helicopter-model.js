// Modelos artísticos fictícios de autoria WMK. Sem dados dimensionais de aeronaves reais.
// Eixos locais: +Z proa, +Y cima. Base do trem em y=-1.5 para o convés existente.
export const heliVariants={light:{name:'WMK H-12 Brisa',skids:true,width:1.1,rotor:6.0,blades:3},heavy:{name:'WMK H-42 Horizonte',skids:false,width:1.45,rotor:7.2,blades:4}};
export const heliVariant=id=>id==='Delta-2'?'heavy':'light';
export function helicopterMeshes(variant,mesh,box,cylinder,subHull){
 const s=heliVariants[variant];if(!s)throw Error('Variante inválida');
 const body=mesh(),glass=mesh(),gear=mesh(),rotor=mesh(),trim=mesh();
 const part=(m,shape,x,y,z,sx,sy,sz,angle=0)=>{const a=shape.a,c=Math.cos(angle),sn=Math.sin(angle);for(let i=0;i<a.length;i+=18){let v=[];for(let j=0;j<3;j++){let k=i+j*6,X=a[k]*sx,Z=a[k+2]*sz;v.push([x+c*X+sn*Z,y+a[k+1]*sy,z-sn*X+c*Z]);}m.tri(...v);}};
 const b=(m,...a)=>part(m,box(),...a), h=(m,...a)=>part(m,subHull(),...a), c=(m,...a)=>part(m,cylinder(10),...a);
 // Corpo em estações elípticas com seção inferior achatada.
 const w=s.width, stations=s.skids?[[-3.7,.15,.3],[-2.7,.66,.76],[-1.2,1,1],[1.5,.98,1],[3,.76,.84],[3.9,.12,.25]]:[[-4.4,.18,.28],[-3.3,.81,.94],[-1.8,1,1],[1.7,1,1],[3.5,.8,.87],[4.4,.10,.22]];
 const rings=stations.map(([z,r,H])=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return [Math.cos(a)*r*w,Math.max(-1.05,Math.sin(a)*H*1.23),z];}));
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<12;i++)body.quad(rings[j][i],rings[j][(i+1)%12],rings[j+1][(i+1)%12],rings[j+1][i]);
 for(const r of [rings[0],rings.at(-1)])for(let i=0;i<12;i++)body.tri([0,0,r[0][2]],r[i],r[(i+1)%12]);
 // Cabine elevada e cauda afilada; vidro em peças de cor própria.
 h(body,0,.85,-.8,w*1.35,.95,3.4);h(body,0,.27,-5.15,.72,.75,5.7);
 b(body,0,.55,-7.45,.22,2.1,1.08);b(body,0,.1,-6.6,2.6,.12,1.05);
 for(const side of [-1,1]){
   h(glass,side*w*.43,.52,3.0,w*.79,.86,1.75);
   b(glass,side*w*.965,.38,1.28,.045,.78,1.18);
   b(glass,side*w*.985,.34,-.22,.048,.72,1.4);
   if(!s.skids)b(glass,side*w*.94,.34,-2.1,.045,.68,1.1);
   b(trim,side*w*.99,-.38,-.6,.08,.12,3.7);
   b(trim,side*w*.99,-.19,.45,.07,.08,.48);
   if(s.skids){b(gear,side*1.42,-1.40,.05,.17,.20,5.7);for(const z of [-1.7,1.7])b(gear,side*1.30,-1.14,z,.18,.63,.20);}
   else{h(body,side*1.45,-.48,-1.75,.72,.65,2.1);for(const z of [-1.8,2.45]){b(gear,side*(z<0?1.48:.82),-.96,z,.17,.85,.20);h(gear,side*(z<0?1.48:.82),-1.16,z,.40,.68,.68);}}
 }
 c(trim,0,1.42,-.4,.43,.58,.43);c(trim,0,1.73,-.4,.68,.19,.68);
 // Rotor principal centrado na origem de sua malha (desenho com spin independente).
 for(let i=0;i<s.blades;i++){const a=i*Math.PI*2/s.blades;const r=(s.rotor+.5)/2;
   b(rotor,Math.sin(a)*r,0,Math.cos(a)*r,.32,.075,s.rotor-.5,a);
   b(rotor,Math.sin(a)*(s.rotor-.16),0,Math.cos(a)*(s.rotor-.16),.34,.09,.32,a);
 }
 // Rotor de cauda estilizado, estático nesta revisão.
 b(gear,.22,.82,-7.5,.12,1.65,.15);b(gear,.22,.82,-7.5,.12,.15,1.65);
 return {body,glass,gear,rotor,trim};
}
