import {moveWithCollisions,overlaps,PLAYER_RADIUS} from './navigation.js';
export const GRAVITY=18, JUMP_SPEED=9.4, FIXED_STEP=1/120;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const rect=c=>({minX:c.x-c.halfWidth,maxX:c.x+c.halfWidth,minZ:c.z-c.halfLength,maxZ:c.z+c.halfLength});

// A small deterministic character solver. Position is the sole of the foot, in metres.
// Vehicle motion and the character share substeps so a slow render cannot skip a contact.
export class CharacterPhysics {
  constructor(x=3,y=0,z=33){
    this.x=x;this.y=y;this.z=z;this.vx=0;this.vy=0;this.vz=0;
    this.grounded=true;this.support=null;this.knockdown=0;this.invulnerable=0;
    this.impacts=0;this.jumps=0;this.fall=0;this.airTime=0;this.jumpBuffer=0;
  }
  jump(){this.jumpBuffer=.14;}
  advance(dt,input,env){
    // Bound long tab stalls; the scene intentionally pauses rather than fast-forwarding traffic.
    let remaining=clamp(dt,0,.1);
    while(remaining>1e-8){const step=Math.min(FIXED_STEP,remaining);env.advanceTraffic?.(step);this.step(step,input,env);remaining-=step;}
  }
  step(dt,input,{solids=[],vehicles=[],groundHeight=()=>0,ceilingHeight=()=>Infinity}){
    this.invulnerable=Math.max(0,this.invulnerable-dt);
    this.knockdown=Math.max(0,this.knockdown-dt);
    this.jumpBuffer=Math.max(0,this.jumpBuffer-dt);
    const standing=vehicles.find(c=>c.id===this.support&&!c.flying);
    if(standing&&this.grounded&&!standing.wrapped){
      const carried=moveWithCollisions(this,standing.x-standing.previousX,standing.z-standing.previousZ,solids);
      this.x=carried.x;this.z=carried.z;
    }
    if(this.jumpBuffer>0&&this.grounded&&this.knockdown===0){
      this.vy=JUMP_SPEED;this.grounded=false;this.support=null;this.jumpBuffer=0;this.jumps++;
    }
    const down=this.knockdown>0;
    if(down){const friction=Math.exp(-dt*(this.grounded?3.5:1.2));this.vx*=friction;this.vz*=friction;}
    else{const response=1-Math.exp(-dt*(this.grounded?22:8));this.vx+=(input.x-this.vx)*response;this.vz+=(input.z-this.vz)*response;}
    const oldY=this.y;
    const next=moveWithCollisions(this,this.vx*dt,this.vz*dt,solids);
    this.x=clamp(next.x,-92,92);this.z=clamp(next.z,-128,125);
    this.vy-=GRAVITY*dt;this.y+=this.vy*dt;
    // The lab roof cannot be jumped through. Avatar height includes its head.
    const ceiling=ceilingHeight(this.x,this.z)-1.94;
    if(this.y>ceiling){this.y=ceiling;this.vy=Math.min(0,this.vy);}
    let floor=groundHeight(this.x,this.z),support=null;
    for(const c of vehicles){
      if(c.flying||!overlaps(this.x,this.z,PLAYER_RADIUS,rect(c)))continue;
      const roof=c.cabinHalfLength!==undefined&&Math.abs(this.z-c.z)>c.cabinHalfLength?c.hoodHeight:c.roof;
      // Descending from above lands on the roof. It also permits crossing an entire car in the air.
      if(oldY>=roof-.07&&this.vy<=0){floor=Math.max(floor,roof);support=c.id;continue;}
      if(this.y>=roof-.01)continue;
      // Side contact: push out of the car, then apply a speed-dependent impulse once per recovery.
      const r=rect(c),options=[
        {d:Math.abs(this.x-(r.minX-PLAYER_RADIUS-.02)),x:r.minX-PLAYER_RADIUS-.02,z:this.z},
        {d:Math.abs(this.x-(r.maxX+PLAYER_RADIUS+.02)),x:r.maxX+PLAYER_RADIUS+.02,z:this.z},
        {d:Math.abs(this.z-(r.minZ-PLAYER_RADIUS-.02)),x:this.x,z:r.minZ-PLAYER_RADIUS-.02},
        {d:Math.abs(this.z-(r.maxZ+PLAYER_RADIUS+.02)),x:this.x,z:r.maxZ+PLAYER_RADIUS+.02},
      ];
      const separation=options.sort((a,b)=>a.d-b.d)[0];
      const resolved=moveWithCollisions(this,separation.x-this.x,separation.z-this.z,solids,.22);
      this.x=resolved.x;this.z=resolved.z;
      if(Math.hypot(c.vx||0,c.vz||0)>1&&this.invulnerable===0){
        const side=this.x>=c.x?1:-1;
        this.y=Math.max(this.y,floor);this.vx=side*5.8;this.vz=(c.vz||0)*1.15;this.vy=3.2;
        this.knockdown=2.15;this.invulnerable=3.15;this.impacts++;this.grounded=false;this.support=null;
      }
    }
    if(this.y<=floor&&this.vy<=0){this.y=floor;this.vy=0;this.grounded=true;this.support=support;this.airTime=0;}
    else{this.grounded=false;this.support=null;this.airTime+=dt;}
    // Hold a prone pose, then blend to the standing rig during the final half-second.
    const targetFall=this.knockdown>.55?1:this.knockdown/.55;
    this.fall+=(targetFall-this.fall)*(1-Math.exp(-dt*18));
    if(this.knockdown===0&&this.fall<.002)this.fall=0;
  }
  snapshot(){return {height:this.y,grounded:this.grounded,support:this.support,verticalSpeed:this.vy,knockdown:this.knockdown,fall:this.fall,impacts:this.impacts,jumps:this.jumps};}
}
