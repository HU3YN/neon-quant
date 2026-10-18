import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CharacterPhysics} from './physics.js';
const idle={x:0,z:0};
function car(overrides={}){return {id:'car',x:0,z:0,previousX:0,previousZ:0,halfWidth:1.07,halfLength:2.16,roof:1.51,vx:0,vz:0,flying:false,...overrides};}
function run(p,seconds,input,env,dt=1/60){let max=p.y;for(let t=0;t<seconds;t+=dt){p.advance(dt,input,env);max=Math.max(max,p.y);}return max;}
test('jump clears a car, obeys gravity, and lands without another jump while held',()=>{
 const p=new CharacterPhysics(0,0,0);p.jump();const peak=run(p,1.3,idle,{});
 assert.ok(peak>2.3&&peak<2.5);assert.equal(p.y,0);assert.ok(p.grounded);assert.equal(p.jumps,1);
});
test('running jump crosses a parked car and lands on the other side',()=>{
 const p=new CharacterPhysics(-3.1,0,0),c=car();p.jump();run(p,1.6,{x:5.5,z:0},{vehicles:[c]});
 assert.ok(p.x>3);assert.equal(p.impacts,0);assert.ok(p.grounded);assert.equal(p.y,0);
});
test('feet land on a roof, ride it, and stepping off restores ground gravity',()=>{
 const p=new CharacterPhysics(0,2.3,0),c=car();p.grounded=false;
 const env={vehicles:[c],advanceTraffic(dt){c.previousZ=c.z;c.z+=dt*2;c.vz=2;}};
 run(p,.5,idle,env);assert.equal(p.support,'car');assert.equal(p.y,1.51);
 const before=p.z;run(p,.5,idle,env);assert.ok(p.z>before+.9);
 run(p,1,{x:5.5,z:0},env);assert.equal(p.support,null);assert.equal(p.y,0);
});
test('a moving car knocks the character down once then allows recovery',()=>{
 const p=new CharacterPhysics(0,0,0),c=car({z:-4,previousZ:-4,vz:5});
 const env={vehicles:[c],advanceTraffic(dt){c.previousZ=c.z;c.z+=5*dt;}};
 run(p,.5,idle,env);assert.equal(p.impacts,1);assert.ok(p.knockdown>0);assert.ok(p.fall>.8);assert.ok(Math.abs(p.x)>.2);
 run(p,3.6,idle,env);assert.equal(p.knockdown,0);assert.equal(p.fall,0);assert.equal(p.impacts,1);assert.ok(p.grounded);
});
test('jumping over an approaching moving vehicle avoids its impact',()=>{
 const p=new CharacterPhysics(0,0,0),c=car({z:-5.9,previousZ:-5.9,vz:5});p.jump();
 const env={vehicles:[c],advanceTraffic(dt){c.previousZ=c.z;c.z+=5*dt;}};
 run(p,.8,{x:5.5,z:0},env);assert.equal(p.impacts,0);assert.ok(p.x>3);
});
test('a stationary car blocks side movement but does not cause knockdown',()=>{
 const p=new CharacterPhysics(-3,0,0);run(p,2,{x:5.5,z:0},{vehicles:[car()]});
 assert.ok(p.x<-1.4);assert.equal(p.impacts,0);assert.equal(p.y,0);
});
test('fixed substeps prevent long-frame tunneling and preserve jump apex',()=>{
 const a=new CharacterPhysics(),b=new CharacterPhysics();a.jump();b.jump();
 const peakA=run(a,1.3,idle,{},1/60),peakB=run(b,1.3,idle,{},.1);assert.ok(Math.abs(peakA-peakB)<.04);
 const p=new CharacterPhysics(0,0,0),c=car({z:-2.9,previousZ:-2.9,vz:18});
 p.advance(.1,idle,{vehicles:[c],advanceTraffic(dt){c.previousZ=c.z;c.z+=18*dt;}});assert.equal(p.impacts,1);
});
test('walls and lab ceilings remain solid during a jump or an impulse',()=>{
 const p=new CharacterPhysics(0,0,0);p.jump();const env={solids:[{minX:1,maxX:2,minZ:-10,maxZ:10}],ceilingHeight:()=>3};
 const peak=run(p,1,{x:5.5,z:0},env);assert.ok(p.x<.65);assert.ok(peak<=1.06);assert.ok(p.y>=0);
});
test('flying cars never hit a pedestrian and wrapped cars do not carry a rider across town',()=>{
 const p=new CharacterPhysics(0,0,0);run(p,.2,idle,{vehicles:[car({flying:true,vz:20})]});assert.equal(p.impacts,0);
 const rider=new CharacterPhysics(0,1.51,0);rider.support='car';rider.advance(.01,idle,{vehicles:[car({z:116,previousZ:-48,wrapped:true})]});assert.ok(Math.abs(rider.z)<.01);assert.equal(rider.support,null);
});

test('landing on the bonnet uses its lower surface rather than an invisible cabin roof',()=>{
 const p=new CharacterPhysics(0,2,1.8);p.grounded=false;
 run(p,.7,idle,{vehicles:[car({cabinHalfLength:1.28,hoodHeight:1.0})]});assert.equal(p.y,1.0);assert.ok(p.grounded);
});
