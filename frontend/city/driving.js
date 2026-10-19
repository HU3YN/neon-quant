import {overlaps} from './navigation.js';
import {CITY_BOUNDS,nearestRoad} from './layout.js';
export function vehicleRect(c){const co=Math.abs(Math.cos(c.angle||0)),si=Math.abs(Math.sin(c.angle||0)),w=c.halfWidth||1.07,l=c.halfLength||2.16;return {minX:c.x-co*w-si*l,maxX:c.x+co*w+si*l,minZ:c.z-si*w-co*l,maxZ:c.z+si*w+co*l};}
export function localVehiclePoint(c,x,z){const a=c.angle||0,dx=x-c.x,dz=z-c.z;return {x:Math.cos(a)*dx-Math.sin(a)*dz,z:Math.sin(a)*dx+Math.cos(a)*dz};}
export function nearVehicle(c,x,z,r=.36){const p=localVehiclePoint(c,x,z);return overlaps(p.x,p.z,r,{minX:-c.halfWidth,maxX:c.halfWidth,minZ:-c.halfLength,maxZ:c.halfLength});}
export function vehicleBlocked(c,solids,others=[]){
 const a=c.angle||0,co=Math.cos(a),si=Math.sin(a);
 for(const lx of [-c.halfWidth,0,c.halfWidth])for(const lz of [-c.halfLength,0,c.halfLength]){const x=c.x+co*lx+si*lz,z=c.z-si*lx+co*lz;if(solids.some(r=>r.enabled!==false&&r.movement!==false&&(r.minY??0)<2&&(r.maxY??Infinity)>0&&overlaps(x,z,.15,r)))return true;}
 return others.some(o=>o!==c&&!o.flying&&Math.hypot(c.x-o.x,c.z-o.z)<5&&([[-.85,-1.8],[.85,-1.8],[-.85,1.8],[.85,1.8],[0,0]].some(([x,z])=>nearVehicle(o,c.x+co*x+si*z,c.z-si*x+co*z,.22))));
}
export class PlayerCar {
 constructor(){this.id='player-car';this.active=false;this.driving=false;this.x=0;this.z=0;this.angle=0;this.speed=0;this.vx=0;this.vz=0;this.halfWidth=1.08;this.halfLength=2.45;this.roof=1.2;this.cabinHalfLength=1.28;this.hoodHeight=.85;this.health=100;this.charge=100;this.door=0;this.collisionCooldown=0;this.impacts=0;}
 spawn(player,solids,others=[]){if(this.driving)throw new Error('Park and leave your current car first.');const road=nearestRoad(player.x,player.z);if(road.distance>25)throw new Error('Step outside near a road to summon your car.');
  const forward={x:-Math.sin(player.angle||0),z:-Math.cos(player.angle||0)};
  const candidates=[{x:player.x+forward.x*5,z:player.z+forward.z*5,angle:player.angle||0}];
  const side=(-road.tz*(player.x-road.x)+road.tx*(player.z-road.z))>=0?1:-1;
  for(const offset of [0,-4,4,-8,8,-12,12])candidates.push({x:road.x+road.tx*offset-road.tz*5.5*side,z:road.z+road.tz*offset+road.tx*5.5*side,angle:Math.atan2(-road.tx*side,-road.tz*side)});
  for(const p of candidates){const c={...this,...p};if(nearestRoad(p.x,p.z).distance<7&&!vehicleBlocked(c,solids,others)){Object.assign(this,p,{active:true,driving:false,speed:0,vx:0,vz:0,door:0,health:100});return;}}
  throw new Error('There is no clear parking space here. Move along the sidewalk and try again.');
 }
 step(dt,input,solids,others=[]){if(!this.active)return;this.previousX=this.x;this.previousZ=this.z;this.collisionCooldown=Math.max(0,this.collisionCooldown-dt);if(!this.driving){this.speed=0;this.vx=this.vz=0;return;}
  const throttle=input.throttle||0,brake=input.brake?1:0,maxSpeed=this.health<20?6:this.charge<=0?2:24;
  this.charge=Math.max(0,this.charge-Math.abs(this.speed)*dt*.002);
  this.speed+=throttle*(this.speed*throttle<0?17:8)*dt;this.speed*=Math.exp(-dt*(brake?6:throttle? .12:1.3));this.speed=Math.max(-6,Math.min(maxSpeed,this.speed));
  const old={x:this.x,z:this.z,angle:this.angle};this.angle+=(input.steer||0)*1.3*Math.min(1,Math.abs(this.speed)/5)*Math.sign(this.speed)*dt;
  this.x-=Math.sin(this.angle)*this.speed*dt;this.z-=Math.cos(this.angle)*this.speed*dt;
  if(vehicleBlocked(this,solids,others)||this.x<CITY_BOUNDS.minX||this.x>CITY_BOUNDS.maxX||this.z<CITY_BOUNDS.minZ||this.z>CITY_BOUNDS.maxZ){Object.assign(this,old);if(this.collisionCooldown===0&&Math.abs(this.speed)>2){this.health=Math.max(0,this.health-Math.ceil(Math.abs(this.speed)*1.2));this.impacts++;this.collisionCooldown=.7;}this.speed*=-.18;}
  this.vx=(this.x-this.previousX)/dt;this.vz=(this.z-this.previousZ)/dt;
 }
 exit(solids,others=[]){if(Math.abs(this.speed)>1)throw new Error('Brake to a stop before getting out.');for(const side of [-1,1]){const p={x:this.x+Math.cos(this.angle)*side*2,z:this.z-Math.sin(this.angle)*side*2};if(!solids.some(r=>r.enabled!==false&&r.movement!==false&&(r.minY??0)<2&&(r.maxY??Infinity)>0&&overlaps(p.x,p.z,.4,r))&&!others.some(c=>nearVehicle(c,p.x,p.z,.4))){this.driving=false;this.door=1;return p;}}throw new Error('Both doors are blocked. Move to a clear parking space.');}
}
