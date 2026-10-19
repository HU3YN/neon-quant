// Pure geometry shared by the controller and regression tests. Units are metres.
export const PLAYER_RADIUS = 0.36;
export function overlaps(x, z, radius, rect) {
  const nx = Math.max(rect.minX, Math.min(x, rect.maxX));
  const nz = Math.max(rect.minZ, Math.min(z, rect.maxZ));
  return (x-nx)**2+(z-nz)**2 < radius**2;
}
export function moveWithCollisions(position, dx, dz, solids, radius=PLAYER_RADIUS) {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx,dz)/Math.max(.1,radius*.6)));
  let x=position.x,z=position.z;
  solids=solids.filter(r=>position.y===undefined||((r.maxY??Infinity)>position.y+.05&&(r.minY??0)<position.y+1.9));
  for(let i=0;i<steps;i++) {
    const nx=x+dx/steps;
    if(!solids.some(r=>r.enabled!==false&&r.movement!==false&&overlaps(nx,z,radius,r)))x=nx;
    const nz=z+dz/steps;
    if(!solids.some(r=>r.enabled!==false&&r.movement!==false&&overlaps(x,nz,radius,r)))z=nz;
  }
  return {x,z};
}
export function cameraObstruction(origin, desired, solids, padding=.22) {
  const dx=desired.x-origin.x,dz=desired.z-origin.z;
  let fraction=1;
  for(const r of solids) {
    if(r.enabled===false||r.camera===false)continue;
    let lo=0,hi=1;
    for(const [p,d,min,max] of [[origin.x,dx,r.minX-padding,r.maxX+padding],[origin.z,dz,r.minZ-padding,r.maxZ+padding],...(origin.y!==undefined&&desired.y!==undefined?[[origin.y,desired.y-origin.y,(r.minY??0)-padding,(r.maxY??1000)+padding]]:[])]) {
      if(Math.abs(d)<1e-8) {if(p<min||p>max){lo=2;break;}}
      else {const a=(min-p)/d,b=(max-p)/d;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}
    }
    if(lo>=0&&lo<=hi&&lo<fraction)fraction=Math.max(.08,lo-.03);
  }
  return fraction;
}
export function interactionAt(position, interactions) {
  return interactions.filter(i=>!i.disabled&&Math.abs((position.y??0)-(i.y??.23))<2.1&&Math.hypot(position.x-i.x,position.z-i.z)<i.radius)
    .sort((a,b)=>Math.hypot(position.x-a.x,position.z-a.z)-Math.hypot(position.x-b.x,position.z-b.z))[0]||null;
}
