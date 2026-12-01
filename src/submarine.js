// Controle de navegação subaquática para o simulador fictício.
export const isSubmarine = ship => ship.spec.id === 'leviathan';
export function changeDepth(ship,key){
  if(!isSubmarine(ship))return false;
  const delta = ['f','q'].includes(key) ? -10 : ['c','e'].includes(key) ? 10 : 0;
  if(!delta)return false;
  ship.depthTarget=Math.min(ship.spec.maxDepth??40,Math.max(0,ship.depthTarget+delta));
  return true;
}
export function depthMode(depth){return depth<1?'SUPERFÍCIE':depth<=10?'PERISCÓPIO': 'SUBMERSO';}
export function submarineCamera(ship,yaw,zoom,scope=false){
  const d=ship.depth, submerged=d>10;
  const distance=Math.max(45,Math.min(180,zoom));
  const forward=[Math.sin(yaw),Math.cos(yaw)];
  if(scope&&!submerged)return {eye:[ship.x,Math.max(2,11-d),ship.z],target:[ship.x+forward[0]*900,2,ship.z+forward[1]*900],underwater:false};
  if(submerged){const back=scope?8:distance;
    return {eye:[ship.x-forward[0]*back,Math.min(-2,-d+8),ship.z-forward[1]*back],target:[ship.x+forward[0]*(scope?180:22),-d+1,ship.z+forward[1]*(scope?180:22)],underwater:true};}
  return {eye:[ship.x-forward[0]*distance,Math.max(15,distance*.32),ship.z-forward[1]*distance],target:[ship.x+forward[0]*15,1-d,ship.z+forward[1]*15],underwater:false};
}
