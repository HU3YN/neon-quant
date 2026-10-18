import * as T from 'three';
import {box} from './geometry.js';
const cylinder=new T.CylinderGeometry(1,1,1,10),sphere=new T.SphereGeometry(1,12,10);
function part(parent,geometry,material,x,y,z,sx,sy,sz){const mesh=new T.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;parent.add(mesh);return mesh;}
function joint(parent,x,y,z){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
export function humanoid(m,{robot=false,jacket=null,scale=1}={}){
  const root=new T.Group(),body=joint(root,0,0,0),coat=jacket||m.jacket,skin=robot?m.chrome:m.skin;
  part(body,cylinder,robot?m.chrome:coat,0,1.23,0,.24,.51,.17);
  part(body,sphere,robot?m.dark:coat,0,1.45,0,.26,.14,.18);
  box(body,m.dark,0,1.04,0,.41,.12,.28);
  part(body,cylinder,skin,0,1.58,0,.075,.15,.07);
  const head=joint(body,0,1.76,0);
  part(head,sphere,skin,0,0,0,.145,.195,.15);
  if(robot){box(head,m.dark,0,.015,-.13,.23,.09,.065);box(head,m.cyan,0,.02,-.167,.17,.022,.01);box(head,m.chrome,0,-.12,-.1,.16,.055,.12);box(body,m.cyan,0,1.34,-.174,.1,.035,.02);box(body,m.dark,0,1.2,-.17,.16,.18,.05);for(let i=0;i<3;i++)box(body,m.dimcyan,-.045+i*.045,1.22,-.202,.016,.09,.01);}
  else {part(head,sphere,m.black,0,.092,.025,.15,.13,.145);box(head,m.skin,0,-.01,-.145,.045,.06,.045);for(const x of [-.065,.065])box(head,m.black,x,.035,-.143,.028,.012,.012);box(body,m.amber,0,1.44,.177,.27,.025,.015);box(body,m.black,0,1.26,.177,.25,.19,.04);box(body,m.dark,-.17,1.33,-.16,.06,.23,.045);box(body,m.brass,.16,1.32,-.17,.04,.04,.02);}
  const arms=[],legs=[];
  for(const side of [-1,1]){
    const arm=joint(body,side*.29,1.43,0);part(arm,sphere,robot?m.chrome:coat,0,-.04,0,.105,.12,.105);part(arm,cylinder,robot?m.chrome:coat,0,-.19,0,.085,.3,.085);
    const elbow=joint(arm,0,-.35,0);part(elbow,sphere,m.dark,0,0,0,.08,.08,.08);part(elbow,cylinder,robot?m.chrome:coat,0,-.14,0,.065,.25,.065);part(elbow,sphere,skin,0,-.29,0,.065,.09,.06);
    if(robot){box(arm,m.cyan,side*.085,-.18,0,.015,.12,.025);box(elbow,m.dark,0,-.12,-.06,.06,.11,.03);}arms.push({pivot:arm,elbow});
    const leg=joint(body,side*.12,.99,0);part(leg,cylinder,robot?m.chrome:m.pants,0,-.22,0,.095,.4,.1);const knee=joint(leg,0,-.44,0);part(knee,sphere,m.dark,0,0,-.01,.08,.08,.085);part(knee,cylinder,robot?m.chrome:m.pants,0,-.2,.01,.075,.36,.08);box(knee,m.rubber,0,-.41,-.055,.17,.13,.3);legs.push({pivot:leg,knee});
  }
  root.scale.setScalar(scale);
  function animate(time,speed=0,seated=false){
    const a=Math.min(1,speed/3.6),phase=time*(speed>4?12:8);
    body.position.y=seated?-.52:Math.abs(Math.sin(phase))*a*.035;
    legs.forEach((leg,i)=>{leg.pivot.rotation.x=seated?-1.45:Math.sin(phase+i*Math.PI)*.55*a;leg.knee.rotation.x=seated?1.4:Math.max(0,-Math.sin(phase+i*Math.PI))*.7*a;});
    arms.forEach((arm,i)=>{arm.pivot.rotation.x=seated?-1.15+Math.sin(time*9+i)*.025:-Math.sin(phase+i*Math.PI)*.45*a;arm.pivot.rotation.z=(i?-.08:.08);arm.elbow.rotation.x=seated?-.5+Math.sin(time*13+i)*.04:-.12;});
    head.rotation.y=seated?Math.sin(time*.45)*.08:Math.sin(time*.6)*.025;
  }
  return {root,animate,head};
}
export function createCrowd(scene,m){
  const walkers=[];const colors=['#455a66','#806154','#4c6263','#5e5068','#334956','#6a655b'];
  for(let i=0;i<12;i++){
    const material=m.jacket.clone();material.color.set(colors[i%colors.length]);
    const person=humanoid(m,{robot:i===3,jacket:material,scale:.91+(i%3)*.04});
    const side=i%2?-1:1, lane=side*(10.2+(i%3)*.75), direction=i%3?1:-1;
    person.root.position.set(lane,.155,-90+i*13);person.root.rotation.y=direction>0?Math.PI:0;
    walkers.push({...person,lane,direction,speed:.7+(i%4)*.13,index:i});
  }
  // A crowd of articulated characters shares a handful of instanced draws.
  const batches=new Map();
  walkers.forEach(p=>p.root.traverse(mesh=>{if(!mesh.isMesh)return;const material=mesh.material,key=[mesh.geometry.uuid,material.map?.uuid,material.metalness,material.roughness,material.emissive?.getHex()].join('/');if(!batches.has(key))batches.set(key,{source:mesh,objects:[]});batches.get(key).objects.push(mesh);}));
  for(const batch of batches.values()){const material=batch.source.material.clone();material.color.set('#ffffff');batch.mesh=new T.InstancedMesh(batch.source.geometry,material,batch.objects.length);batch.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);batch.mesh.frustumCulled=false;batch.objects.forEach((object,i)=>batch.mesh.setColorAt(i,object.material.color));scene.add(batch.mesh);}
  return {update(t,dt){walkers.forEach(p=>{p.root.position.z+=p.direction*p.speed*dt;if(p.root.position.z>100)p.root.position.z=-105;if(p.root.position.z<-105)p.root.position.z=100;p.animate(t+p.index,p.speed*2.5);p.root.updateMatrixWorld(true);});for(const batch of batches.values()){batch.objects.forEach((object,i)=>batch.mesh.setMatrixAt(i,object.matrixWorld));batch.mesh.instanceMatrix.needsUpdate=true;}},walkers};
}
export function createTraffic(scene,m){
  const cars=[];
  for(let i=0;i<7;i++){
    const root=new T.Group(),paint=m.steel.clone();paint.color.set(['#34444d','#695747','#744747','#3d6566'][i%4]);
    box(root,paint,0,.7,0,1.85,.6,4.2);box(root,paint,0,.46,0,1.95,.35,4);box(root,m.black,0,1.15,-.05,1.65,.55,2.4);box(root,m.glass,0,1.2,-1.27,1.52,.4,.04);box(root,paint,0,1.45,0,1.7,.11,2.45);
    for(const x of [-.7,.7]){box(root,m.white,x,.72,-2.12,.42,.1,.04);box(root,m.redLight,x,.72,2.12,.4,.08,.04);}
    for(const x of [-1,1])for(const z of [-1.3,1.3])part(root,cylinder,m.rubber,x,.36,z,.36,.19,.36).rotation.z=Math.PI/2;
    box(root,m.dimcyan,0,.36,-.2,1.2,.04,3.3);
    const flying=i>4, direction=i%2?1:-1;root.position.set(direction*3.3,flying?19+(i-5)*6:0,-115+i*34);root.rotation.y=direction>0?Math.PI:0;
    if(flying){for(const x of [-1,1])box(root,m.cyan,x,.3,0,.12,.07,2.9);}
    cars.push({root,direction,flying,speed:flying?13:4+i*.4});
  }
  const batches=new Map();
  cars.forEach(car=>car.root.traverse(mesh=>{if(!mesh.isMesh)return;const mat=mesh.material,key=[mesh.geometry.uuid,mat.map?.uuid,mat.metalness,mat.roughness,mat.emissive?.getHex(),mat.transparent].join('/');if(!batches.has(key))batches.set(key,{source:mesh,objects:[]});batches.get(key).objects.push(mesh);}));
  for(const batch of batches.values()){const material=batch.source.material.clone();material.color.set('#ffffff');batch.mesh=new T.InstancedMesh(batch.source.geometry,material,batch.objects.length);batch.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);batch.mesh.frustumCulled=false;batch.objects.forEach((o,i)=>batch.mesh.setColorAt(i,o.material.color));scene.add(batch.mesh);}
  return {cars,update(t,dt){cars.forEach(car=>{car.root.position.z+=car.direction*car.speed*dt;if(Math.abs(car.root.position.z)>135)car.root.position.z=-Math.sign(car.root.position.z)*134;if(car.flying)car.root.position.y=21+Math.sin(t*.8)*.35+(car.direction+1)*3;car.root.updateMatrixWorld(true);});for(const batch of batches.values()){batch.objects.forEach((o,i)=>batch.mesh.setMatrixAt(i,o.matrixWorld));batch.mesh.instanceMatrix.needsUpdate=true;}}};
}
