import * as T from 'three';
import {box,collider} from './geometry.js';
import {streetRobot} from './characters.js';
import {CANAL,CROSSINGS,bankHeight,riverGround} from './river-layout.js';
export {CANAL} from './river-layout.js';
export function createRiver(scene,b,m,solids,sign){
 const root=new T.Group();scene.add(root);const boats=[],residents=[];
 b.box(m.concrete,72,-3.4,-5,24,.5,310);
 // The visible banks and character support use the same cross-section, including the slopes.
 for(const [left,right] of [[60,62],[62,65],[65,67],[77,79],[79,82],[82,84]]){
  const g=new T.BufferGeometry(),a=bankHeight(left),c=bankHeight(right);
  g.setAttribute('position',new T.Float32BufferAttribute([left,a,-160,left,a,150,right,c,150,left,a,-160,right,c,150,right,c,-160],3));g.computeVertexNormals();const bank=new T.Mesh(g,m.sidewalk);bank.receiveShadow=true;scene.add(bank);
 }
 const water=new T.Mesh(new T.PlaneGeometry(9.9,310,10,80),new T.MeshStandardMaterial({color:'#14576a',metalness:.65,roughness:.24,transparent:true,opacity:.88}));water.rotation.x=-Math.PI/2;water.position.set(72,CANAL.water,-5);scene.add(water);const pos=water.geometry.attributes.position,base=Float32Array.from(pos.array);
 // Water barriers end at each crossing; no rails or walls cut through the road or sidewalk.
 const intervals=[];let start=-160;for(const c of [...CROSSINGS].sort((a,b)=>a.z-b.z)){intervals.push([start,c.z-c.half]);start=c.z+c.half;}intervals.push([start,150]);
 for(const [lo,hi] of intervals){solids.push({minX:67,maxX:77,minZ:lo,maxZ:hi,camera:false,minY:-3,maxY:30});for(const x of [66.9,77.1]){b.box(m.chrome,x,-1.98,(lo+hi)/2,.06,.06,hi-lo);for(let z=lo;z<hi;z+=5)b.box(m.steel,x,-2.32,z,.06,.76,.06);}}
 for(const c of CROSSINGS){const z=c.z,top=c.road?0:.23,h=c.road?.65:.28;
  solids.push({minX:67,maxX:77,minZ:z-c.half,maxZ:z+c.half,minY:-4,maxY:top-h,camera:false});
  b.box(m.concrete,72,top-h/2,z,24,h,c.half*2);solids.push({minX:60,maxX:84,minZ:z-c.half,maxZ:z+c.half,minY:top-h,maxY:top,movement:false});
  for(const zz of [z-c.half-.12,z+c.half+.12]){b.box(m.steel,72,top+.55,zz,24,.10,.12);b.box(m.cyan,72,top+1.07,zz,24,.045,.08);for(let x=60;x<=84;x+=2)b.box(m.steel,x,top+.53,zz,.06,1.06,.07);solids.push({minX:60,maxX:84,minZ:zz-.08,maxZ:zz+.08,minY:top,maxY:top+1.1});}
  if(!c.road)continue;
  const lamp=new T.PointLight('#ffbc7b',18,14,2);lamp.position.set(66,-.8,z);scene.add(lamp);
  for(const x of [60.5,83.5]){b.box(m.dark,x,-1.6,z,.7,2.7,20);solids.push({minX:x-.35,maxX:x+.35,minZ:z-10,maxZ:z+10,minY:-2.95,maxY:-.25});}
  const notice=new T.Group();notice.position.set(61.1,-1,z);notice.rotation.y=Math.PI/2;root.add(notice);sign(notice,'UNDERCURRENT / ROBOT CO-OP',0,0,0,4,.7,{color:'#ecb77e'});
  for(let i=0;i<3;i++){const robot=streetRobot(m,['hover','petal','crab'][i]);robot.root.position.set(65.65,-2.7,z-5+i*4);robot.root.scale.multiplyScalar(.55);scene.add(robot.root);residents.push(robot);b.softBox(m.steel,65.25,-2.35,z-6+i*4,.55,.7,.8);}
 }
 for(let i=0;i<5;i++){const g=new T.Group();scene.add(g);const hull=new T.Mesh(new T.CapsuleGeometry(.6,2.1,4,12),i%2?m.steel:m.wood);hull.rotation.x=Math.PI/2;hull.scale.y=.6;g.add(hull);box(g,m.chrome,0,.5,.2,1,.65,1.4);box(g,m.cyan,0,.9,.2,.8,.1,1.1);box(g,m.redLight,0,.4,-1.4,.14,.12,.1);boats.push({root:g,offset:i*53,speed:1.3+i*.3});}
 return {boats,ground:riverGround,ceiling(x,z,y){const c=CROSSINGS.find(c=>Math.abs(z-c.z)<=c.half);return y<-.6&&x>=60&&x<=84&&c?(c.road?-.65:-.05):Infinity;},update(t){for(let i=0;i<pos.count;i++)pos.setZ(i,Math.sin(base[i*3]*1.8+t*1.5+base[i*3+1]*.25)*.035);pos.needsUpdate=true;for(const c of boats){c.root.position.set(72+Math.sin(c.offset)*2.2,-2.8+Math.sin(t*1.7+c.offset)*.04,((t*c.speed+c.offset)%290)-150);c.root.rotation.y=Math.PI;c.root.rotation.z=Math.sin(t+c.offset)*.03;}residents.forEach((r,i)=>r.animate(t+i,0,false,{dance:i%3===1}));}};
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
