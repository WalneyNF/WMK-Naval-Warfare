import {heliVariant} from './helicopter-model.js';
export function drawHelicopter(gl,p,clock){const tilt=p.pitch||0,k=p.visualScale||1,origin=[p.x,p.y,p.z];
const v=heliVariant(p.id),model='heli-'+v+'-',paint=v==='light'?[.36,.58,.62]:[.56,.64,.57];for(const [part,color] of [['body',paint],['glass',[.07,.18,.24]],['gear',[.15,.18,.19]],['trim',[.88,.64,.26]]])gl.draw(model+part,origin,[k,k,k],color,p.yaw,p.bank,0,tilt);
// Mesma ordem de transformação do shader: pitch, roll, yaw. Centro do rotor acompanha o casco.
const Y=1.83*k,Z=-.4*k,dy=Y*Math.cos(tilt)+Z*Math.sin(tilt),dz=-Y*Math.sin(tilt)+Z*Math.cos(tilt),dx=-dy*Math.sin(p.bank),y=dy*Math.cos(p.bank),center=[p.x+Math.cos(p.yaw)*dx+Math.sin(p.yaw)*dz,p.y+y,p.z-Math.sin(p.yaw)*dx+Math.cos(p.yaw)*dz];
const spinning=!['deck','service'].includes(p.state);gl.draw(model+'rotor',center,[k,k,k],[.17,.22,.23],p.yaw,p.bank,0,tilt,spinning?clock*12:0);}
