import * as T from 'three';
import {reachHand} from './characters.js';
import {box} from './geometry.js';
import {cameraObstruction} from './navigation.js';
// Fictional game props and visual effects; no ammunition inventory or broker connection.
export function createCombat(scene,player,m,crowd,solids){
 m={...m,black:new T.MeshStandardMaterial({color:'#293139',metalness:.2,roughness:.55}),steel:new T.MeshStandardMaterial({color:'#53616a',metalness:.4,roughness:.4})};
 const mount=new T.Group();player.arms[1].hand.add(mount);const rifle=new T.Group(),pistol=new T.Group();mount.add(rifle,pistol);
 box(rifle,m.black,0,0,-.22,.13,.16,.55);box(rifle,m.steel,0,.02,-.62,.09,.11,.38);box(rifle,m.black,0,.02,-.93,.055,.055,.25);box(rifle,m.rubber,0,-.17,-.05,.095,.24,.12).rotation.x=-.25;const mag=box(rifle,m.steel,0,-.18,-.25,.10,.25,.15);mag.rotation.x=-.15;const stock=box(rifle,m.black,0,0,.23,.12,.19,.31);box(rifle,m.steel,0,.11,-.12,.07,.02,.06);for(const x of [-.035,.035])box(rifle,m.steel,x,.14,-.12,.015,.07,.04);for(let z=-.4;z>-.8;z-=.07)box(rifle,m.chrome,0,.085,z,.12,.015,.025);
 box(pistol,m.steel,0,.03,-.13,.095,.095,.3);box(pistol,m.black,0,-.10,-.02,.085,.20,.11).rotation.x=-.15;box(pistol,m.chrome,0,.095,-.25,.025,.02,.025);
 const flash=new T.Mesh(new T.ConeGeometry(.08,.25,6),new T.MeshBasicMaterial({color:'#ffd789',toneMapped:false}));flash.rotation.x=-Math.PI/2;mount.add(flash);
 const trace=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:'#ffd78c',transparent:true,opacity:.6}));scene.add(trace);trace.visible=false;let weapon=3,reload=0,cooldown=0,flare=0,shots=0,reloads=0,hitTime=0;const muzzle=new T.Vector3(),orientation=new T.Quaternion(),up=new T.Vector3(0,1,0);
 function equip(n){weapon=n;rifle.visible=n===1;pistol.visible=n===2;flash.visible=false;mount.visible=n!==3;reload=0;}
 equip(3);
 return {get weapon(){return weapon;},get reloading(){return reload>0;},equip,reload(){if(weapon!==3&&reload===0){reload=1.5;reloads++;}},shoot(position,angle,pitch=0){if(weapon===3||reload>0||cooldown>0||!mount.visible)return false;cooldown=weapon===1?.12:.26;flare=.065;shots++;
  // A camera centre ray selects the target; a second ray from the physical muzzle prevents wall bypass.
  const cameraRay=position?.isCamera,from=cameraRay?position.position.clone():new T.Vector3(position.x,position.y+1.35,position.z),dir=cameraRay?position.getWorldDirection(new T.Vector3()):new T.Vector3(-Math.sin(angle)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(angle)*Math.cos(pitch)).normalize();let length=70,target=null;
  const wallDistance=70*cameraObstruction(from,from.clone().addScaledVector(dir,70),solids,.02);length=wallDistance;
  for(const c of crowd.walkers){if(c.state==='dormant'||!c.root.visible)continue;const center=new T.Vector3(c.x,c.root.position.y+(c.model==='disc'||c.model==='crab'?.45:1.05),c.z),delta=center.clone().sub(from),along=delta.dot(dir),radius=c.model==='heavy'?.85:.60;if(along>0&&along<length&&delta.addScaledVector(dir,-along).length()<radius){length=along;target=c;}}
  const end=from.clone().addScaledVector(dir,length);mount.updateWorldMatrix(true,true);muzzle.set(0,.02,weapon===1?-1.1:-.34).applyMatrix4(mount.matrixWorld);
  const wall=cameraObstruction(muzzle,end,solids,.02);end.lerpVectors(muzzle,end,wall);if(target&&wall>=.99){crowd.hit(target,{x:dir.x*6,y:2,z:dir.z*6});hitTime=.18;}
  from.copy(muzzle);const points=trace.geometry.attributes.position;points.setXYZ(0,from.x,from.y,from.z);points.setXYZ(1,end.x,end.y,end.z);points.needsUpdate=true;trace.geometry.computeBoundingSphere();return true;},update(dt,direction=null,active=true,ads=false){cooldown=Math.max(0,cooldown-dt);flare=Math.max(0,flare-dt);reload=Math.max(0,reload-dt);hitTime=Math.max(0,hitTime-dt);mount.visible=active&&weapon!==3;stock.visible=!player.firstPerson;flash.position.set(0,.02,weapon===1?-1.1:-.34);flash.visible=flare>0;trace.visible=flare>0;
  if(mount.visible){
   const dir=direction||new T.Vector3(0,0,-1).applyQuaternion(player.root.quaternion),local=dir.clone().applyQuaternion(player.root.quaternion.clone().invert()),pitch=Math.asin(T.MathUtils.clamp(local.y,-1,1));
   const grip=new T.Vector3(ads?.035:.15,ads?-.04:-.03,ads?-.40:-.34).applyAxisAngle(new T.Vector3(1,0,0),pitch).add(new T.Vector3(0,1.43,0));if(reload>0)grip.y-=Math.sin(reload/1.5*Math.PI)*.18;
   reachHand(player,1,grip);player.root.updateWorldMatrix(true,true);
   orientation.setFromRotationMatrix(new T.Matrix4().lookAt(new T.Vector3(),dir,up));const parentQ=player.arms[1].hand.getWorldQuaternion(new T.Quaternion());mount.quaternion.copy(parentQ.invert().multiply(orientation));if(reload>0)mount.rotateX(-.5*Math.sin(reload/1.5*Math.PI));mount.position.copy(new T.Vector3(0,.10,.02).applyQuaternion(mount.quaternion));mount.updateWorldMatrix(true,true);
   const support=new T.Vector3(0,-.04,weapon===1?-.16:-.08).applyMatrix4(mount.matrixWorld);player.body.worldToLocal(support);reachHand(player,0,support);
  }
  mag.position.y=reload>0?-.18-Math.sin(reload/1.5*Math.PI)*.22:-.18;
 },get hit(){return hitTime>0;},get mount(){return mount;},snapshot:()=>({weapon:['','rifle','pistol','fists'][weapon],reloading:reload>0,shots,reloads,handGap:mount.localToWorld(new T.Vector3(0,-.10,-.02)).distanceTo(player.arms[1].hand.getWorldPosition(new T.Vector3()))})};
}
