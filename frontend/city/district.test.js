import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {LABS,LOOP_LENGTH,loopPoint,nearestRoad,buildingRect,rectanglesOverlap} from './layout.js';
import {VENUES,activities} from './venues.js';
import {PlayerCar,nearVehicle,vehicleBlocked} from './driving.js';
import {GameState} from './game-state.js';
import {createNavigator} from './pathfinding.js';
import {cameraObstruction} from './navigation.js';
import {humanoid,streetRobot,createTraffic} from './characters.js';
import {citizenModel} from './citizens.js';
import {Ragdoll} from './ragdoll.js';
const m=Object.fromEntries(['chrome','steel','dark','black','brass','cyan','amber','pink','blue','white','redLight','glass','jacket','skin','pants','rubber','tan','ceramic','pinkPaint'].map(k=>[k,new T.MeshStandardMaterial()]));
test('the entire road loop is continuous and every occupied building stays off all four lanes and stopping shoulders',()=>{
 const buildings=[...LABS,...VENUES];for(let i=0;i<buildings.length;i++)for(let j=i+1;j<buildings.length;j++)assert.ok(!rectanglesOverlap(buildingRect(buildings[i]),buildingRect(buildings[j])),`${buildings[i].id}/${buildings[j].id} overlap`);
 for(let s=0;s<LOOP_LENGTH;s+=.5){const p=loopPoint(s),q=loopPoint(s+.5);assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<.501);assert.ok(nearestRoad(p.x,p.z).distance<1e-7);for(const lane of [-9.4,-7.3,-3.3,3.3,7.3,9.4]){const p=loopPoint(s,lane);assert.ok(!vehicleBlocked({x:p.x,z:p.z,angle:Math.atan2(-p.tx,-p.tz),halfWidth:1.33,halfLength:4.45},buildings.map(v=>buildingRect(v))),`Road obstructed at ${s}`);}}
 assert.deepEqual(loopPoint(LOOP_LENGTH),loopPoint(0));assert.equal(new Set(buildings.map(b=>b.id)).size,buildings.length);
});
test('food, clothing, inventory and persisted game credits stay consistent',()=>{
 let stored=null;const storage={getItem:()=>stored,setItem:(_,v)=>stored=v};const game=new GameState(storage);game.energy=40;game.buy('food','ramen');assert.equal(game.credits,4976);const uid=game.inventory[0].uid;game.eat(uid);assert.equal(game.energy,75);assert.throws(()=>game.eat(uid));game.buy('clothing','coat-pink');assert.equal(game.jacket,'#c95791');const restored=new GameState(storage);assert.equal(restored.jacket,game.jacket);assert.equal(restored.credits,game.credits);assert.throws(()=>game.buy('food','missing'));assert.throws(()=>game.spend(Infinity));
 for(const v of VENUES){assert.ok(activities(v).length);for(const item of v.menu||[])assert.ok(item.price>0&&Number.isInteger(item.price));}
});
test('car steering, braking, wall collision, blocked exits and summon validation',()=>{
 const c=new PlayerCar();c.spawn({x:-10,z:33,angle:-Math.PI/2},[],[]);assert.ok(c.active);assert.ok(nearestRoad(c.x,c.z).distance<8);c.driving=true;
 const start={x:c.x,z:c.z};for(let i=0;i<240;i++)c.step(1/120,{throttle:1,steer:.1},[],[]);assert.ok(Math.hypot(c.x-start.x,c.z-start.z)>5);assert.ok(Math.abs(c.angle+Math.PI/2)>.1);
 for(let i=0;i<240;i++)c.step(1/120,{brake:true},[],[]);assert.ok(Math.abs(c.speed)<.01);assert.doesNotThrow(()=>c.exit([],[]));
 Object.assign(c,{x:0,z:5,angle:0,driving:true,speed:12});const wall={minX:-20,maxX:20,minZ:0,maxZ:.4};for(let i=0;i<120;i++)c.step(1/120,{throttle:1},[wall],[]);assert.ok(c.z>2.4);assert.ok(c.health<100);assert.ok(c.impacts>0);
 c.speed=0;assert.throws(()=>c.exit([{minX:-100,maxX:100,minZ:-100,maxZ:100}],[]),/blocked/);c.driving=false;assert.throws(()=>c.spawn({x:98,z:-5},[],[]),/near a road/);
 const parked={...c,x:0,z:0,angle:Math.PI/2};assert.ok(nearVehicle(parked,1.9,0));assert.ok(!nearVehicle(parked,0,2));
});
test('traffic follows the loop, stops with animated doors and delivers a passenger without NaN startup',()=>{
 const traffic=createTraffic(new T.Scene(),m);traffic.update(0,0);assert.ok(traffic.cars.every(c=>Number.isFinite(c.vx)));let drops=0,doors=false;traffic.setDropOff(p=>{drops++;assert.ok(Number.isFinite(p.start.x));return {done:true};});
 for(let i=0;i<1800;i++){traffic.advance(1/60);doors ||= traffic.cars.some(c=>c.door>.8);for(const c of traffic.cars)assert.ok(nearestRoad(c.x,c.z).distance<10);}
 assert.ok(drops>0);assert.ok(doors);
});
test('navigation checks segments as well as nodes so thin walls cannot be skipped',()=>{
 const solids=[{minX:-2,maxX:2,minZ:-10,maxZ:10}];const nav=createNavigator(solids);const route=nav.route({x:-8,z:0},{x:8,z:0});assert.ok(route.length>2);let previous={x:-8,z:0};for(const p of route){assert.equal(cameraObstruction(previous,p,solids,.29),1);previous=p;}
});
test('camera collisions distinguish low furniture, walls and ceilings in three dimensions',()=>{
 const wall={minX:0,maxX:1,minZ:-5,maxZ:5,minY:0,maxY:7};assert.ok(cameraObstruction({x:-3,y:2,z:0},{x:3,y:2,z:0},[wall])<.5);assert.equal(cameraObstruction({x:-3,y:9,z:0},{x:3,y:9,z:0},[wall]),1);assert.ok(cameraObstruction({x:0,y:2,z:0},{x:0,y:10,z:0},[{minX:-5,maxX:5,minZ:-5,maxZ:5,minY:7,maxY:8,movement:false}])<1);
});
test('eight robot designs and human ragdolls retain finite transforms and restore original rigs',()=>{
 const actors=[humanoid(m),...['hover','heavy','surveyor','disc','petal','orb','crab','hound'].map(s=>streetRobot(m,s))];const counts=[];
 for(const actor of actors){actor.animate(0,0);actor.root.position.set(30,.23,30);const before=actor.root.position.clone(),r=new Ragdoll(actor,new T.Vector3(4,3,-2));for(let i=0;i<120;i++){r.step(1/60,[],()=>.23);r.pose(i/60);}actor.root.updateMatrixWorld(true);let count=0;actor.root.traverse(o=>{assert.ok(o.matrixWorld.elements.every(Number.isFinite));if(o.isMesh)count++;});counts.push(count);assert.ok(r.position.y>=.23);r.restore();assert.ok(actor.root.position.distanceTo(before)<1e-7);}
 assert.ok(new Set(counts).size>=7,'Robot topology should not just resize one model');
});

test('the street population actually includes every robot family alongside humans',()=>{
 const models=Array.from({length:36},(_,i)=>citizenModel(i));assert.deepEqual(new Set(models),new Set(['human','hover','heavy','surveyor','disc','petal','orb','crab','hound']));assert.equal(models.filter(m=>m==='human').length,12);
});

test('traffic holds its open doors until the passenger transfer completes',()=>{
 const traffic=createTraffic(new T.Scene(),m),c=traffic.cars[0],ticket={done:false};let transfers=0;
 c.stopTimer=1;c.nextStop=false;c.lane=9.4;c.velocity=0;const start=c.s;
 traffic.setDropOff((point,vehicle)=>{if(vehicle===c){transfers++;assert.ok(Number.isFinite(point.spawn.x));}return ticket;});
 for(let i=0;i<300;i++)traffic.advance(1/60);
 assert.equal(c.s,start);assert.equal(c.door,1);assert.equal(transfers,1);
 ticket.done=true;for(let i=0;i<180;i++)traffic.advance(1/60);
 assert.equal(c.stopTimer<=0,true);assert.equal(c.door,0);assert.notEqual(c.s,start);
 assert.equal(new Set(traffic.cars.map(c=>c.kind)).size,5);
});

test('bridge piers below the road do not obstruct cars or street navigation',()=>{
 const pier={minX:-1,maxX:1,minZ:-9,maxZ:9,minY:-3,maxY:-.25};
 assert.equal(vehicleBlocked({x:0,z:0,halfWidth:1,halfLength:2},[pier]),false);
 const route=createNavigator([pier]).route({x:-3,z:0},{x:3,z:0});assert.deepEqual(route,[{x:3,z:0}]);
});
