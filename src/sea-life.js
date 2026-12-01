// Ecossistema visual procedural, puramente decorativo. Não altera colisões nem sensores.
import {floorDepth} from './subsystems.js';
const hash=(n)=>{let v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
export function seaLife(x,z,time,quality=.85){
 const cx=Math.floor(x/140),cz=Math.floor(z/140),items=[];
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  const seed=(cx+i)*131+(cz+j)*193;
  const px=(cx+i+.2+.6*hash(seed))*140,pz=(cz+j+.2+.6*hash(seed+1))*140;
  const ground=-floorDepth(px,pz);
  items.push({model:'island',pos:[px,ground-1,pz],scale:[12+hash(seed+2)*15,5+hash(seed+3)*6,12+hash(seed+4)*10],color:[.27,.32,.29],yaw:hash(seed+5)*6.28});
  for(let k=0;k<(quality<.7?2:4);k++){
   const bx=px+(hash(seed+k*7+5)-.5)*26,bz=pz+(hash(seed+k*7+9)-.5)*26,base=-floorDepth(bx,bz),h=3+hash(seed+k*7+7)*4;
   items.push({model:'kelp',pos:[bx,base,bz],scale:[1.8,h,1.5],color:[.15,.46,.29],yaw:hash(seed+k*7+2)*6.28+Math.sin(time*.8+k)*.1});
  }
 }
 const n=quality<.7?7:14;
 for(let i=0;i<n;i++){
  const a=time*.16+i*.43,rad=20+hash(i+75)*42;
  items.push({model:'fish',pos:[x+Math.sin(a)*rad,-18-hash(i+53)*23+Math.sin(time+i)*1.2,z+Math.cos(a)*rad],scale:[.9+hash(i+8),.75+hash(i+5)*.4,2.4+hash(i+7)],color:i%3===0?[.73,.58,.25]:[.42,.65,.69],yaw:a+Math.PI/2});
 }
 return items;
}
