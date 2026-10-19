import * as T from 'three';
import {humanoid,streetRobot,actorBatch} from './characters.js';
import {worldPoint} from './geometry.js';
import {createNavigator} from './pathfinding.js';
import {loopPoint,LOOP_LENGTH} from './layout.js';
import {moveWithCollisions,cameraObstruction} from './navigation.js';
import {nearVehicle} from './driving.js';
import {Ragdoll} from './ragdoll.js';
const ACTIVE=48,POOL=68;
const SPECIES=['hover','heavy','surveyor','disc','petal','orb','crab','hound'];
export function citizenModel(i){return i%3===0?'human':SPECIES[(i-Math.floor(i/3)-1)%SPECIES.length];}
export function createCitizens(scene,m,{rooms,workers,seats,solids,traffic,groundHeight}){
 const people=[],navigator=createNavigator(solids,3,groundHeight);let clock=0,visits=0,drops=0;
 function skin(i){const s=m.skin.clone();s.color.set(['#e1bda6','#b37b58','#764a34','#4c3028','#d29e7e','#996b50'][i%6]);return s;}
 for(let i=0;i<POOL;i++){
  let actor;if(i%3===0){const coat=m.jacket.clone();coat.color.set(['#447f96','#b56a9a','#aa885d','#6578ad','#5b9b80','#b96e58'][Math.floor(i/3)%6]);const pants=m.pants.clone();pants.color.set(i%2?'#343747':'#65606b');actor=humanoid(m,{skin:skin(i/3),jacket:coat,trousers:pants,style:i%4,scale:.94+(Math.floor(i/3)%4)*.035});}else actor=streetRobot(m,citizenModel(i));
  const p=loopPoint(i*LOOP_LENGTH/ACTIVE,i%2?13.5:-13.5);actor.root.position.set(p.x,.23,p.z);scene.add(actor.root);
  const c={...actor,id:'citizen-'+i,index:i,x:p.x,z:p.z,speed:actor.model==='heavy'?.65:actor.model==='disc'?1.75:1.1,state:i<ACTIVE?'idle':'dormant',timer:i*.13,path:[],room:null,knock:0,immune:0,activity:'Walking the district'};if(i>=ACTIVE)c.root.visible=false;people.push(c);
 }
 workers.forEach((actor,i)=>{actor.root.updateWorldMatrix(true,true);scene.attach(actor.root);const c={...actor,id:'worker-'+i,index:i+POOL,x:actor.root.position.x,z:actor.root.position.z,home:actor.root.position.clone(),homeAngle:actor.root.rotation.y,speed:0,state:'worker',path:[],knock:0,immune:0,activity:actor.role==='dancer'?'Dancing':actor.role==='analyst'?'Monitoring signals':'Serving customers'};people.push(c);});
 const batch=actorBatch(scene,people);
 const sparksGeo=new T.BufferGeometry(),sparkPositions=new Float32Array(300*3);sparksGeo.setAttribute('position',new T.BufferAttribute(sparkPositions,3));const sparks=new T.Points(sparksGeo,new T.PointsMaterial({color:'#7feeff',size:.07,transparent:true,opacity:.9,depthWrite:false}));scene.add(sparks);
 const arcsGeo=new T.BufferGeometry(),arcPositions=new Float32Array(160*3);arcsGeo.setAttribute('position',new T.BufferAttribute(arcPositions,3));const arcs=new T.LineSegments(arcsGeo,new T.LineBasicMaterial({color:'#b2e9ff',transparent:true,opacity:.75,depthWrite:false}));scene.add(arcs);
 function destination(c){const candidates=rooms.filter(r=>r.kind);c.room=c.index>=ACTIVE&&c.index<POOL&&c.visitedOnce?rooms.find(r=>r.id==='apartments'):candidates[(c.index+Math.floor(clock/9)+Math.floor(Math.random()*candidates.length))%candidates.length];c.path=navigator.route(c,c.room.approach);c.stuck=0;c.state='travel';c.activity='Visiting '+c.room.name;if(!c.path.length){c.state='idle';c.timer=3;}}
 // Residents really leave the apartment entrance, instead of all appearing on the road.
 const home=rooms.find(r=>r.id==='apartments');for(const c of people.slice(0,5)){c.root.position.copy(worldPoint(home.root,-2+(c.index%3)*2,.23,3));c.x=c.root.position.x;c.z=c.root.position.z;home.door.open=true;c.path=[worldPoint(home.root,0,.23,home.size/2-1),home.approach];c.room=home;c.state='leaving';c.activity='Leaving home';}
 traffic.setDropOff((point,car)=>{
  const ticket={done:false};let c=people.find(p=>p.state==='dormant');
  if(c&&car.passengerVisible){c.root.visible=true;c.root.position.set(point.spawn.x,.55,point.spawn.z);c.x=point.spawn.x;c.z=point.spawn.z;c.transfer={ticket,car,point,mode:'exit',elapsed:0,start:{...point.spawn}};c.state='transfer';c.visitedOnce=false;c.activity='Exiting '+car.kind;car.passengerVisible=false;drops++;return ticket;}
  c=people.filter(p=>p.index<POOL&&!['dormant','transfer','worker','returning'].includes(p.state)&&p.knock<=0&&!p.seat).sort((a,b)=>Math.hypot(a.x-point.x,a.z-point.z)-Math.hypot(b.x-point.x,b.z-point.z))[0];
  if(!c)return null;
  c.path=navigator.route(c,point);c.transfer={ticket,car,point,mode:'board',elapsed:0};c.state='boarding';c.activity='Boarding '+car.kind;return ticket;
 });
 function hit(c,impulse){if(c.immune>0||c.state==='dormant'||c.state==='transfer'||c.state==='boarding'||c.role==='display')return false;if(c.seat){c.seat.occupied=null;c.seat.plate.visible=false;c.seat=null;}c.ragdoll=new Ragdoll(c,new T.Vector3(impulse.x,impulse.y||2.3,impulse.z));c.knock=3.2;c.immune=4.8;c.activity=c.model==='human'?'Recovering from a fall':'Rebooting / electrical discharge';return true;}
 function strike(p,angle){const fx=-Math.sin(angle),fz=-Math.cos(angle);let target=null,best=2.4;for(const c of people){const dx=c.x-p.x,dz=c.z-p.z,d=Math.hypot(dx,dz);if(d<best&&c.state!=='dormant'&&c.immune<=0&&(fx*dx+fz*dz)/Math.max(.01,d)>.1&&cameraObstruction({x:p.x,y:1.2,z:p.z},{x:c.x,y:1.2,z:c.z},solids)>=.95){target=c;best=d;}}return target&&hit(target,{x:fx*5,z:fz*5,y:2.4});}
 function contactCars(cars){for(const car of cars){if(car.active===false||car.flying||Math.hypot(car.vx,car.vz)<2)continue;for(const c of people){if(c.immune<=0&&c.state!=='dormant'&&c.root.position.y<2&&nearVehicle(car,c.x,c.z,.35))hit(c,{x:car.vx*.8,z:car.vz*.8,y:Math.min(4,Math.hypot(car.vx,car.vz)*.3)});}}}
 function arrive(c){
  if(c.state==='boarding'){c.state='transfer';c.transfer.start={x:c.x,z:c.z};c.transfer.elapsed=0;}
  else if(c.state==='arrival'){c.state='idle';c.timer=.5;}
  else if(c.state==='travel'){c.room.door.open=true;c.path=[worldPoint(c.room.root,0,.23,c.room.size/2-1),c.room.visit];c.state='entering';}
  else if(c.state==='entering'){visits++;c.visitedOnce=true;c.state='visiting';c.timer=6+c.index%8;c.activity=c.room.kind==='club'?'Dancing':c.room.kind==='food'||c.room.kind==='bar'?'Ordering food':c.room.kind==='home'?'Resting at home':'Browsing '+c.room.name;
   const seat=c.model==='human'?seats.find(s=>s.venue===c.room.id&&!s.occupied):null;if(seat){seat.occupied=c.id;c.seat=seat;c.path=navigator.route(c,seat.position);c.state='seating';}}
  else if(c.state==='seating'){c.state='visiting';c.timer=10;c.root.position.copy(c.seat.position);c.x=c.root.position.x;c.z=c.root.position.z;c.root.rotation.y=c.seat.angle;c.seat.plate.visible=true;}
  else if(c.state==='leaving'){c.state='idle';c.timer=1;}
 }
 function sync(){batch.sync();}
 function update(t,dt,player){clock=t;let sp=0,ap=0;
  for(const c of people){c.immune=Math.max(0,c.immune-dt);if(c.state==='dormant')continue;
   if(c.knock>0){c.knock-=dt;if(c.knock>.6){c.ragdoll.step(dt,solids,groundHeight);c.ragdoll.pose(t);c.x=c.ragdoll.position.x;c.z=c.ragdoll.position.z;}else{const x=c.x,z=c.z;c.ragdoll.restore();c.root.position.set(x,groundHeight(x,z,c.root.position.y),z);c.animate(t,0,false,{fall:Math.max(0,c.knock/.6)});}
    if(c.model!=='human'){
     for(let i=0;i<10&&sp<300;i++){sparkPositions[sp*3]=c.x+Math.sin(t*19+i)*(.2+(i%4)*.16);sparkPositions[sp*3+1]=.4+Math.abs(Math.sin(t*9+i))*1.2;sparkPositions[sp*3+2]=c.z+Math.cos(t*13+i)*.6;sp++;}
     for(let i=0;i<12&&ap<160;i++){arcPositions[ap*3]=c.x+Math.sin(i*1.7+t*22)*.6;arcPositions[ap*3+1]=.5+Math.abs(Math.sin(i+t*18));arcPositions[ap*3+2]=c.z+Math.cos(i*2.1+t*17)*.6;ap++;}
    }
    if(c.knock<=0){c.ragdoll.restore();c.root.position.set(c.x,groundHeight(c.x,c.z,c.root.position.y),c.z);c.ragdoll=null;if(c.state==='worker'){c.path=navigator.route(c,c.home);c.state='returning';}else{c.state='idle';c.timer=1;}}
    continue;
   }
   if(c.state==='transfer'){const tr=c.transfer;tr.elapsed+=dt;const u=Math.min(1,tr.elapsed/2),end=tr.mode==='exit'?tr.point:tr.point.spawn;c.x=tr.start.x+(end.x-tr.start.x)*u;c.z=tr.start.z+(end.z-tr.start.z)*u;c.root.position.set(c.x,.23,c.z);c.root.rotation.y=Math.atan2(-(end.x-tr.start.x),-(end.z-tr.start.z));c.animate(t+c.index,1);if(u===1){tr.ticket.done=true;if(tr.mode==='exit'){c.state='idle';c.timer=1;}else{c.state='dormant';c.root.visible=false;tr.car.passengerVisible=true;}c.transfer=null;}continue;}
   if(c.state==='worker'){c.animate(t+c.index,0,!!c.seated,{dance:c.role==='dancer',bagging:c.bagging,wave:c.role==='worker'&&Math.sin(t*.3+c.index)>.92});if(c.role==='dancer'&&c.model!=='human')c.root.rotation.y=c.homeAngle+Math.sin(t*2+c.index)*.5;continue;}
   if(c.state==='visiting'){c.timer-=dt;c.animate(t+c.index,0,!!c.seat,{dance:c.room.kind==='club'});if(c.room.kind==='club')c.root.rotation.y+=dt*.4;if(c.timer<=0){if(c.index>=ACTIVE&&c.index<POOL&&c.room.kind==='home'){c.state='dormant';c.root.visible=false;continue;}if(c.seat){c.seat.occupied=null;c.seat.plate.visible=false;c.seat=null;}c.room.door.open=true;c.path=navigator.route(c,worldPoint(c.room.root,0,.23,c.room.size/2-1));c.path.push(c.room.approach);c.state='leaving';}continue;}
   if(c.state==='idle'){c.timer-=dt;c.animate(t+c.index,0);if(c.timer<=0)destination(c);continue;}
   if(c.room&&Math.hypot(c.x-c.room.approach.x,c.z-c.room.approach.z)<5)c.room.door.open=true;
   const target=c.path[0];if(!target){if(c.state==='returning'){c.root.position.copy(c.home);c.root.rotation.y=c.homeAngle;c.x=c.home.x;c.z=c.home.z;c.state='worker';}else arrive(c);continue;}
   const dx=target.x-c.x,dz=target.z-c.z,d=Math.hypot(dx,dz),speed=c.speed||1.1;
   if(d<.35){c.path.shift();continue;}
   let pushX=0,pushZ=0;for(const other of people){if(other===c||other.state==='dormant'||other.knock>0)continue;const ox=c.x-other.x,oz=c.z-other.z,dist=Math.hypot(ox,oz);if(dist>.01&&dist<.65){pushX+=ox/dist*(.65-dist)*1.5;pushZ+=oz/dist*(.65-dist)*1.5;}}
   const p=moveWithCollisions({...c,y:c.root.position.y},(dx/d*speed+pushX)*dt,(dz/d*speed+pushZ)*dt,solids,.28);c.stuck=Math.hypot(p.x-c.x,p.z-c.z)<dt*.1?(c.stuck||0)+dt:0;if(c.stuck>2){c.path=navigator.route(c,target);c.stuck=0;if(!c.path.length){c.state='idle';c.timer=1;}}c.x=p.x;c.z=p.z;c.root.position.set(c.x,groundHeight(c.x,c.z,c.root.position.y),c.z);c.root.rotation.y=Math.atan2(-dx,-dz);c.animate(t+c.index,speed);
  }
  sparksGeo.setDrawRange(0,sp);sparksGeo.attributes.position.needsUpdate=true;sparks.frustumCulled=false;arcsGeo.setDrawRange(0,ap);arcsGeo.attributes.position.needsUpdate=true;arcs.frustumCulled=false;sync();
 }
 return {walkers:people,update,sync,strike,contactCars,hit,stats:()=>({visits,drops,active:people.filter(p=>p.state!=='dormant').length,fallen:people.filter(p=>p.knock>0).length})};
}
