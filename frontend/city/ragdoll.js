import * as T from 'three';
import {moveWithCollisions} from './navigation.js';
const down=new T.Vector3(0,-1,0),up=new T.Vector3(0,1,0);
export function captureRig(actor){const saved=[];actor.root.traverse(o=>{if(!o.isMesh)saved.push({o,p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()});});return ()=>saved.forEach(s=>{s.o.position.copy(s.p);s.o.quaternion.copy(s.q);s.o.scale.copy(s.s);});}
// Verlet particles with distance constraints drive the original human rig, not replacement stick figures.
export class Ragdoll {
 constructor(actor,impulse){this.actor=actor;this.restore=captureRig(actor);this.nodes=[];this.edges=[];actor.root.updateWorldMatrix(true,true);this.humanoid=!!(actor.arms&&actor.legs);
  const add=(p,r=.10)=>{const n={p:p.clone(),old:p.clone().addScaledVector(impulse,-1/60),r};this.nodes.push(n);return this.nodes.length-1;};
  if(this.humanoid){
   this.hip=add(actor.body.localToWorld(new T.Vector3(0,.99,0)),.18);this.chest=add(actor.body.localToWorld(new T.Vector3(0,1.43,0)),.2);this.head=add(actor.head.getWorldPosition(new T.Vector3()),.14);
   this.limbs=[];
   for(const [parts,type] of [[actor.arms,'arm'],[actor.legs,'leg']])for(const l of parts){const second=type==='arm'?l.elbow:l.knee,a=add(l.pivot.getWorldPosition(new T.Vector3())),b=add(second.getWorldPosition(new T.Vector3())),c=add(second.localToWorld(new T.Vector3(0,type==='arm'?-.30:-.49,0)));this.limbs.push({l,second,a,b,c,type});this.link(a,b);this.link(b,c);this.link(a,type==='arm'?this.chest:this.hip);this.link(a,type==='arm'?this.hip:this.chest);}
   this.link(this.hip,this.chest);this.link(this.chest,this.head);this.link(this.limbs[0].a,this.limbs[1].a);this.link(this.limbs[2].a,this.limbs[3].a);
  }else{const bounds=new T.Box3().setFromObject(actor.root);this.height=bounds.max.y-bounds.min.y;const p=actor.root.position.clone();p.y+=this.height/2;this.hip=add(p,Math.min(.6,this.height*.28));this.spin=new T.Vector3(impulse.z*.6,1,-impulse.x*.6);}
 }
 link(a,b){this.edges.push({a,b,length:this.nodes[a].p.distanceTo(this.nodes[b].p)});}
 step(dt,solids,groundHeight){const steps=Math.max(1,Math.ceil(dt/(1/90))),h=dt/steps;
  for(let k=0;k<steps;k++){
   for(const n of this.nodes){const velocity=n.p.clone().sub(n.old).multiplyScalar(.985),old=n.p.clone();n.p.add(velocity);n.p.y-=18*h*h;n.old.copy(old);}
   for(let iteration=0;iteration<5;iteration++){
    for(const e of this.edges){const a=this.nodes[e.a].p,b=this.nodes[e.b].p,d=b.clone().sub(a),len=d.length();if(len>1e-5){d.multiplyScalar((len-e.length)/len*.5);a.add(d);b.sub(d);}}
    for(const n of this.nodes){const p=moveWithCollisions(n.old,n.p.x-n.old.x,n.p.z-n.old.z,solids.filter(s=>s.enabled!==false&&s.movement!==false&&(s.maxY??Infinity)>n.p.y),n.r);n.p.x=p.x;n.p.z=p.z;const floor=groundHeight(n.p.x,n.p.z,n.p.y)+n.r;if(n.p.y<floor){n.p.y=floor;n.old.x+=(n.p.x-n.old.x)*.3;n.old.z+=(n.p.z-n.old.z)*.3;}}
   }
  }
 }
 pose(time){const actor=this.actor;
  if(!this.humanoid){const n=this.nodes[this.hip].p;actor.root.position.set(n.x,0,n.z);actor.body.rotation.set(Math.sin(time*3)*.3+time*this.spin.x,time*this.spin.y,time*this.spin.z);const offset=new T.Vector3(0,this.height/2,0).applyQuaternion(actor.body.quaternion);actor.body.position.set(-offset.x,n.y-offset.y,-offset.z);return;}
  actor.root.position.set(0,0,0);actor.root.scale.setScalar(1);actor.root.rotation.set(0,0,0);const hip=this.nodes[this.hip].p,chest=this.nodes[this.chest].p,q=new T.Quaternion().setFromUnitVectors(up,chest.clone().sub(hip).normalize());actor.body.quaternion.copy(q);actor.body.position.copy(hip).sub(new T.Vector3(0,.99,0).applyQuaternion(q));actor.root.updateWorldMatrix(true,true);
  for(const {l,second,a,b,c} of this.limbs){l.pivot.position.copy(actor.body.worldToLocal(this.nodes[a].p.clone()));const pq=actor.body.getWorldQuaternion(new T.Quaternion()).invert();l.pivot.quaternion.copy(pq.multiply(new T.Quaternion().setFromUnitVectors(down,this.nodes[b].p.clone().sub(this.nodes[a].p).normalize())));l.pivot.updateWorldMatrix(true,true);second.position.copy(l.pivot.worldToLocal(this.nodes[b].p.clone()));second.quaternion.copy(l.pivot.getWorldQuaternion(new T.Quaternion()).invert().multiply(new T.Quaternion().setFromUnitVectors(down,this.nodes[c].p.clone().sub(this.nodes[b].p).normalize())));}
  actor.head.position.copy(actor.body.worldToLocal(this.nodes[this.head].p.clone()));
 }
 get position(){return this.nodes[this.hip].p;}
}
