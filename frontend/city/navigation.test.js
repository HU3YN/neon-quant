import {test} from 'node:test';
import assert from 'node:assert/strict';
import {moveWithCollisions,cameraObstruction,interactionAt} from './navigation.js';
test('solid walls stop sprint movement even across a long frame',()=>{
  const walls=[{minX:2,maxX:3,minZ:-5,maxZ:5}];
  const p=moveWithCollisions({x:0,z:0},12,0,walls);
  assert.ok(p.x<1.65);
});
test('movement slides along a wall rather than trapping the player',()=>{
  const p=moveWithCollisions({x:1.5,z:0},3,4,[{minX:2,maxX:3,minZ:-10,maxZ:10}]);
  assert.ok(p.x<1.65);assert.ok(p.z>3.9);
});
test('door is traversable only when its collider opens',()=>{
  const door={minX:-2,maxX:2,minZ:0,maxZ:.2,enabled:true};
  assert.ok(moveWithCollisions({x:0,z:2},0,-4,[door]).z>.2);
  door.enabled=false;
  assert.ok(moveWithCollisions({x:0,z:2},0,-4,[door]).z<-1.9);
});
test('camera pulls in before a wall but ignores a wall behind the target',()=>{
  const walls=[{minX:-2,maxX:2,minZ:2,maxZ:3}];
  assert.ok(cameraObstruction({x:0,z:0},{x:0,z:7},walls)<.3);
  assert.equal(cameraObstruction({x:0,z:0},{x:0,z:-7},walls),1);
});
test('interaction requires proximity and prefers the closest usable target',()=>{
  const targets=[{x:0,z:0,radius:2,id:'door'},{x:1,z:0,radius:2,id:'screen'}];
  assert.equal(interactionAt({x:1.2,z:0},targets).id,'screen');
  assert.equal(interactionAt({x:9,z:0},targets),null);
});

test('upper-floor furniture does not block ground movement or activate from below',()=>{
 const walls=[{minX:0,maxX:2,minZ:-2,maxZ:2,minY:7.6,maxY:9}];
 assert.ok(Math.abs(moveWithCollisions({x:-1,y:.23,z:0},3,0,walls).x-2)<1e-9);
 assert.ok(moveWithCollisions({x:-1,y:7.63,z:0},3,0,walls).x<0);
 assert.equal(interactionAt({x:0,y:.23,z:0},[{x:0,y:7.63,z:0,radius:3}]),null);
});
