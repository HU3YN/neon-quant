import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Static architecture is instanced by geometry/material; thousands of details take dozens of draws.
export class Architecture {
  constructor(scene){this.scene=scene;this.groups=new Map();this.boxGeometry=new T.BoxGeometry(1,1,1);this.roundGeometry=new RoundedBoxGeometry(1,1,1,3,.12);this.cylinderGeometry=new T.CylinderGeometry(1,1,1,10);this.sphereGeometry=new T.SphereGeometry(1,10,7);this.torusGeometry=new T.TorusGeometry(1,.025,6,32);}
  add(geometry,material,position,scale,rotation=[0,0,0],parent=null){
    const matrix=new T.Matrix4().compose(new T.Vector3(...position),new T.Quaternion().setFromEuler(new T.Euler(...rotation)),new T.Vector3(...scale));
    if(parent){parent.updateMatrixWorld(true);matrix.premultiply(parent.matrixWorld);}
    const key=geometry.uuid+material.uuid;
    if(!this.groups.has(key))this.groups.set(key,{geometry,material,matrices:[]});this.groups.get(key).matrices.push(matrix);
    return matrix;
  }
  box(m,x,y,z,w,h,d,parent=null,rotation=[0,0,0]){return this.add(this.boxGeometry,m,[x,y,z],[w,h,d],rotation,parent);}
  softBox(m,x,y,z,w,h,d,parent=null,rotation=[0,0,0]){return this.add(this.roundGeometry,m,[x,y,z],[w,h,d],rotation,parent);}
  cylinder(m,x,y,z,r,h,parent=null,rotation=[0,0,0]){return this.add(this.cylinderGeometry,m,[x,y,z],[r,h,r],rotation,parent);}
  sphere(m,x,y,z,r,parent=null,scale=[1,1,1]){return this.add(this.sphereGeometry,m,[x,y,z],scale.map(v=>v*r),[0,0,0],parent);}
  torus(m,x,y,z,r,parent=null,rotation=[0,0,0]){return this.add(this.torusGeometry,m,[x,y,z],[r,r,r],rotation,parent);}
  flush(){for(const b of this.groups.values()){const mesh=new T.InstancedMesh(b.geometry,b.material,b.matrices.length);b.matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=!b.material.transparent&&(!b.material.emissive||b.material.emissive.getHex()===0);mesh.receiveShadow=true;mesh.computeBoundingSphere();this.scene.add(mesh);}this.groups.clear();}
}
const unitBox=new T.BoxGeometry(1,1,1);
export function box(parent,material,x,y,z,w,h,d){const mesh=new T.Mesh(unitBox,material);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
export function worldPoint(parent,x,y,z){parent.updateMatrixWorld(true);return new T.Vector3(x,y,z).applyMatrix4(parent.matrixWorld);}
export function collider(parent,x,z,w,d,extra={}){const p=worldPoint(parent,x,0,z),angle=parent.rotation.y,wx=Math.abs(Math.cos(angle)*w)+Math.abs(Math.sin(angle)*d),dz=Math.abs(Math.sin(angle)*w)+Math.abs(Math.cos(angle)*d);return {minX:p.x-wx/2,maxX:p.x+wx/2,minZ:p.z-dz/2,maxZ:p.z+dz/2,...extra};}
export function cable(scene,material,points,radius=.045){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const mesh=new T.Mesh(new T.TubeGeometry(curve,20,radius,5,false),material);scene.add(mesh);return mesh;}
