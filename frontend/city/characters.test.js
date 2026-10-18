import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {operator,humanoid,streetRobot,actorBatch} from './characters.js';
const m=Object.fromEntries(['chrome','steel','dark','black','brass','cyan','amber','pink','blue','jacket','skin','pants','rubber','tan'].map(k=>[k,new T.MeshStandardMaterial()]));
test('seated analysts reach forward over the keyboard with their knees facing the desk',()=>{
 for(let variant=0;variant<4;variant++){
  const p=operator(m,variant);p.root.position.set(0,.23,-1.25);p.animate(2,0,true);p.root.updateMatrixWorld(true);
  for(const a of p.arms){const hand=a.hand.getWorldPosition(new T.Vector3());assert.ok(hand.z<-1.85&&hand.z>-2.15,JSON.stringify(hand));assert.ok(hand.y>1.3&&hand.y<1.4,JSON.stringify(hand));}
  for(const leg of p.legs)assert.ok(leg.knee.getWorldPosition(new T.Vector3()).z<-1.6);
  assert.equal(p.fingers.length,8);
 }
});
test('human geometry stays within a normal silhouette and its feet sit on the ground',()=>{
 const p=humanoid(m);p.animate(0);p.root.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(p.root);
 assert.ok(bounds.min.y>-.015&&bounds.min.y<.015);assert.ok(bounds.max.y>1.8&&bounds.max.y<2);
 assert.ok(bounds.max.z-bounds.min.z<.4);assert.ok(bounds.max.x-bounds.min.x<.85);
});
test('street robots have distinct geometry, proportions, and animation mechanisms',()=>{
 const robots=['hover','heavy','surveyor','disc'].map(k=>streetRobot(m,k));
 const bounds=robots.map(r=>new T.Box3().setFromObject(r.root).getSize(new T.Vector3()));
 assert.ok(bounds[0].x>bounds[0].y);assert.ok(bounds[1].x>1.5);assert.ok(bounds[2].y>3);assert.ok(bounds[2].x<.8);assert.ok(bounds[3].y<1.2);
 assert.deepEqual(robots.map(r=>r.model),['hover','heavy','surveyor','disc']);
 for(const r of robots){r.animate(2,1);r.root.updateMatrixWorld(true);r.root.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)));}
});
test('actor batches preserve parent transforms for seated indoor workers',()=>{
 const scene=new T.Scene(),room=new T.Group();room.position.set(27,0,5);room.rotation.y=-Math.PI/2;scene.add(room);
 const worker=operator(m);room.add(worker.root);const batch=actorBatch(scene,[worker]);batch.sync();
 const instances=scene.children.filter(o=>o.isInstancedMesh);assert.ok(instances.length>0);const transform=new T.Matrix4();instances[0].getMatrixAt(0,transform);
 assert.ok(transform.elements[12]>26&&transform.elements[12]<28);assert.ok(transform.elements[14]>4&&transform.elements[14]<6);
});
