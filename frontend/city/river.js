import * as T from 'three';
import {box,collider} from './geometry.js';
import {streetRobot} from './characters.js';
export const CANAL={left:64,right:80,bottom:-2.7};
export function createRiver(scene,b,m,solids,sign){
 const root=new T.Group();scene.add(root);const boats=[],residents=[];
 b.box(m.concrete,72,-3.35,-5,16,.5,310);b.box(m.steel,62,-2.85,-5,4,.3,310);b.box(m.steel,82,-2.85,-5,4,.3,310);
 const water=new T.Mesh(new T.PlaneGeometry(15.7,310,12,80),new T.MeshStandardMaterial({color:'#14576a',metalness:.65,roughness:.24,transparent:true,opacity:.88}));water.rotation.x=-Math.PI/2;water.position.set(72,-2.9,-5);scene.add(water);const pos=water.geometry.attributes.position,base=Float32Array.from(pos.array);
 // Canal banks are lower promenades. Two long ramps connect them to street level.
 for(const x of [62,82]){const ramp=new T.Mesh(new T.BoxGeometry(3.8,.2,24),m.sidewalk);ramp.position.set(x,-1.23,-132);ramp.rotation.x=-Math.atan(2.93/24);scene.add(ramp);for(const side of [-1,1]){b.box(m.chrome,x+side*1.9,-1.2,-5,.08,3,310);}}
 for(const x of [60.05,83.95])for(const [lo,hi] of [[-160,-145],[-119,-118],[-94,74],[98,142]])solids.push({minX:x-.06,maxX:x+.06,minZ:lo,maxZ:hi,minY:-3,maxY:1.2,camera:false});
 // Block the water, while keeping both road crossings open.
 for(const [z,d] of [[-144,40],[-10,168],[119,44]])solids.push({minX:64,maxX:80,minZ:z-d/2,maxZ:z+d/2,camera:false,maxY:30});
 for(const z of [-106,86]){
  b.box(m.concrete,72,-.35,z,20,.7,23);solids.push({minX:62,maxX:82,minZ:z-11.5,maxZ:z+11.5,minY:-.7,maxY:0,movement:false});const lamp=new T.PointLight('#ffbc7b',18,14,2);lamp.position.set(62,-.8,z);scene.add(lamp);for(const zz of [z-11.7,z+11.7]){b.box(m.steel,72,.7,zz,20,1.4,.35);b.box(m.cyan,72,1.44,zz,20,.06,.08);solids.push({minX:62,maxX:82,minZ:zz-.18,maxZ:zz+.18,minY:0,maxY:1.45});}
  for(const x of [60.4,83.6]){b.box(m.dark,x,-1.6,z,1,2.7,18);solids.push({minX:x-.5,maxX:x+.5,minZ:z-9,maxZ:z+9,minY:-2.95,maxY:-.25});for(let zz=z-7;zz<=z+7;zz+=7)b.box(m.amber,x+.55,-1.6,zz,.08,.3,1);}
  sign(root,'UNDERCURRENT / ROBOT CO-OP',62,-.5,z+5,5,1,{color:'#ecb77e'});
  for(let i=0;i<3;i++){const robot=streetRobot(m,['hover','petal','crab'][i]);robot.root.position.set(61.8,-2.7,z-5+i*4);robot.root.scale.multiplyScalar(.65);scene.add(robot.root);residents.push(robot);b.softBox(m.steel,60.8,-2.1,z-5+i*4,1.2,1.1,1.5);b.box(m.amber,60.75,-1.7,z-4.2,.8,.15,.05);}
 }
 for(let i=0;i<5;i++){const g=new T.Group();scene.add(g);const hull=new T.Mesh(new T.CapsuleGeometry(.6,2.1,4,12),i%2?m.steel:m.wood);hull.rotation.x=Math.PI/2;hull.scale.y=.6;g.add(hull);box(g,m.chrome,0,.5,.2,1,.65,1.4);box(g,m.cyan,0,.9,.2,.8,.1,1.1);box(g,m.redLight,0,.4,-1.4,.14,.12,.1);boats.push({root:g,offset:i*53,speed:1.3+i*.3});}
 return {boats,ground(x,z,y){if(x>=64&&x<=80&&y<-.6)return -2.9;if((x>=60&&x<64)||(x>80&&x<=84)){if(z>=-144&&z<=-120)return .23-(z+144)/24*2.93;if((Math.abs(z+106)<11.6||Math.abs(z-86)<11.6)&&y>-.5)return 0;return -2.7;}return null;},ceiling(x,z,y){return y<-.6&&x>=60&&x<=84&&(Math.abs(z+106)<11.5||Math.abs(z-86)<11.5)?-.7:Infinity;},update(t){for(let i=0;i<pos.count;i++){pos.setZ(i,Math.sin(base[i*3]*1.8+t*1.5+base[i*3+1]*.25)*.045);}pos.needsUpdate=true;for(const c of boats){c.root.position.set(72+Math.sin(c.offset)*2.6,-2.65+Math.sin(t*1.7+c.offset)*.06,((t*c.speed+c.offset)%290)-150);c.root.rotation.y=Math.PI;c.root.rotation.z=Math.sin(t+c.offset)*.03;}residents.forEach((r,i)=>r.animate(t+i,0,false,{dance:i%3===1}));}};
}
export function addAlleys(scene,b,m,rooms,solids,workers,sign){
 let count=0;
 for(const r of rooms){if(r.kind==='casino'||r.kind==='home')continue;const h=r.size/2,x=h+1.1,z=-h+2;
  b.softBox(m.steel,x,.65,z,1.2,1.25,1.7,r.root);b.box(m.dark,x,1.3,z,1.3,.12,1.8,r.root);for(const s of [-1,1])b.sphere(m.rubber,x+s*.4,.13,z,.13,r.root);solids.push(collider(r.root,x,z,1.3,1.8,{maxY:1.4}));
  b.cylinder(m.chrome,x,.5,z+2,.36,.9,r.root);b.sphere(m.black,x,.4,z+3,.4,r.root,[1,.8,1.3]);
  // Short mesh fences leave the front half of each alley open for circulation.
  for(let dz=0;dz<4;dz+=.4)b.cylinder(m.steel,x,1,z-3+dz,.025,2,r.root);for(const yy of [.2,1,1.9])b.box(m.chrome,x,yy,z-1,.05,.035,4,r.root);
  solids.push(collider(r.root,x,z-1,.08,4,{maxY:2}));
  if(count++%6===0){const bot=streetRobot(m,'surveyor');bot.root.position.set(x,.23,z+4.5);bot.root.rotation.z=.2;bot.root.scale.multiplyScalar(.7);r.root.add(bot.root);bot.role='display';workers.push(bot);b.softBox(m.wood,x,.28,z+5,1.4,.1,1.5,r.root);b.cylinder(m.chrome,x+.6,.47,z+5,.13,.35,r.root);sign(r.root,'BEANS',x+.6,.48,z+5.14,.25,.18,{color:'#fbc88a'});b.box(m.amber,x,.3,z+6,.2,.05,.2,r.root);}
 }
}
