import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {humanoid,createCar} from './characters.js';
import {createCombat} from './combat.js';
import {createFood,foodKind,FOOD_KINDS} from './food.js';
import {createEating} from './eating.js';
import {GameState} from './game-state.js';
import {VENUES} from './venues.js';
import {createRiver} from './river.js';
import {createNavigator} from './pathfinding.js';
import {CharacterPhysics} from './physics.js';
import {riverGround,bankHeight,CROSSINGS} from './river-layout.js';
const m=Object.fromEntries(['chrome','steel','dark','black','brass','cyan','amber','pink','blue','jacket','skin','pants','rubber','tan','glass','white','redLight','ceramic'].map(k=>[k,new T.MeshStandardMaterial()]));
test('all menu foods have distinct sculpted servings, ordinary materials and bounded resources',()=>{
 const kinds=new Set();for(const item of VENUES.flatMap(v=>v.menu||[]).filter(i=>i.type==='food')){const food=createFood(item);kinds.add(food.kind);assert.ok(FOOD_KINDS.includes(foodKind(item)));const bounds=new T.Box3().setFromObject(food.root);assert.ok(bounds.max.y>.15&&bounds.max.y<.8,item.id);assert.ok(bounds.max.x<.5&&bounds.min.x>-.5,item.id);food.root.traverse(o=>{if(o.isMesh){assert.equal(o.material.emissive.getHex(),0);assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));}});food.dispose();}
 assert.equal(kinds.size,19);const a=createFood('ramen'),b=createFood('ramen');assert.equal(a.root.children[0].geometry,b.root.children[0].geometry);assert.notEqual(a.root,b.root);
});
test('bank slopes join street and lower promenade continuously and bridges carry both sidewalks',()=>{
 assert.equal(bankHeight(60),.23);assert.ok(Math.abs(bankHeight(65)+2.7)<1e-9);for(let x=62;x<65;x+=.1)assert.ok(bankHeight(x)>=bankHeight(x+.1)-1e-9);
 assert.equal(riverGround(66,0),-2.7);assert.equal(riverGround(72,0),-2.96);for(const c of CROSSINGS){assert.equal(riverGround(72,c.z),c.road?0:.23);assert.equal(riverGround(66,c.z,-2.7),-2.7);if(c.road)for(const offset of [-13.4,13.4])assert.equal(riverGround(72,c.z+offset),.23);}
});
test('paint persists per car and invalid imported colors cannot enter game state',()=>{
 let saved=null;const storage={getItem:()=>saved,setItem:(k,v)=>saved=v};const game=new GameState(storage);assert.equal(game.carColor,'#ff6a16');game.paint('player','#bb3300');game.paint('car-3','#eeaaff');game.paint('all','#00ccff');const restored=new GameState(storage);assert.equal(restored.carColor,'#bb3300');assert.equal(Object.keys(restored.trafficPaint).length,16);assert.equal(restored.trafficPaint['car-3'],'#00ccff');assert.throws(()=>game.paint('car-31','#00ff00'));assert.throws(()=>game.paint('player','url(bad)'));assert.equal(new GameState().credits,5000);
 const model=createCar(m,restored.carColor,'hyper');assert.ok(model.root.getObjectByName('faceted-hyper-body').geometry.attributes.normal.getY(6)>.9,'hood faces outward');assert.equal(model.paint.color.getHexString(),'bb3300');
});
test('weapons remain at the palm through aiming and reload, camera hits obey muzzle occlusion',()=>{
 const scene=new T.Scene(),player=humanoid(m);scene.add(player.root);const target={root:new T.Group(),x:0,z:-6,model:'human',state:'idle'};target.root.position.set(0,0,-6);let hits=0;const solids=[],combat=createCombat(scene,player,m,{walkers:[target],hit:()=>hits++},solids),camera=new T.PerspectiveCamera();camera.position.set(0,1.1,0);camera.lookAt(0,1.1,-6);combat.equip(2);
 for(const pitch of [-1.25,-.7,0,.7,1.25]){player.animate(0);combat.update(.3,new T.Vector3(0,Math.sin(pitch),-Math.cos(pitch)));assert.ok(combat.snapshot().handGap<1e-6);}
 combat.update(.3,new T.Vector3(0,0,-1));assert.equal(combat.shoot(camera),true);assert.equal(hits,1);combat.update(.3);solids.push({minX:-2,maxX:2,minZ:-3,maxZ:-2,minY:0,maxY:4});combat.shoot(camera);assert.equal(hits,1);combat.reload();combat.update(.3);assert.ok(combat.snapshot().handGap<1e-6);assert.equal(combat.shoot(camera),false);
});
test('meal animation advances and releases its prop after finishing or cancellation',()=>{
 const scene=new T.Scene(),player=humanoid(m);scene.add(player.root);const eating=createEating(scene,player);eating.start({id:'matcha'});assert.equal(eating.snapshot().drink,true);for(let i=0;i<40;i++){player.animate(i*.1);eating.update(.1);}assert.equal(eating.active,false);assert.equal(scene.children.length,1);eating.start({id:'burger'});eating.stop();assert.equal(eating.snapshot(),null);assert.equal(scene.children.length,1);
});

test('road deck supports pedestrians above and water remains blocked beneath each bridge',()=>{
 const solids=[],river=createRiver(new T.Scene(),new Proxy({},{get:()=>()=>{}}),m,solids,()=>{});
 for(const c of CROSSINGS){const p=new CharacterPhysics(66,-2.7,c.z);for(let i=0;i<30;i++)p.advance(.05,{x:2,z:0},{solids,groundHeight:river.ground,ceilingHeight:river.ceiling});assert.ok(p.x<66.65&&p.y< -2.6);const above=new CharacterPhysics(66,c.road?0:.23,c.z);for(let i=0;i<25;i++)above.advance(.05,{x:2,z:0},{solids,groundHeight:river.ground,ceilingHeight:river.ceiling});assert.ok(above.x>68&&above.y>=0);}
});

test('citizen navigation takes sloped routes and goes around abrupt deck-height changes',()=>{
 const slope=(x,z)=>Math.max(0,Math.min(3,x));assert.deepEqual(createNavigator([],3,slope).route({x:-5,z:0},{x:5,z:0}),[{x:5,z:0}]);
 const cliff=(x,z)=>x>0&&x<4&&Math.abs(z)<3?3:0,path=createNavigator([],3,cliff).route({x:-5,z:0},{x:6,z:0});assert.ok(path.length>2);assert.ok(path.some(p=>Math.abs(p.z)>=3));
});
