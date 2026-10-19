import * as T from 'three';
import {box,collider,worldPoint} from './geometry.js';
export function createElevators(scene,b,m,solids,interactions,sign){
 m={...m,glass:m.glass.clone()};m.glass.transparent=true;m.glass.opacity=.23;m.glass.depthWrite=false;
 const lifts=[];let active=null;
 function add(room){const h=room.size/2,x=-h+2,z=-h+2,levels=[.23,7.63,11.83,16.03],root=room.root;
  const cabin=new T.Group();cabin.position.set(x,.23,z);root.add(cabin);
  box(cabin,m.chrome,0,-.12,0,2.7,.22,2.7);box(cabin,m.steel,0,1.5,-1.35,2.7,3,.12);for(const side of [-1,1]){box(cabin,m.glass,side*1.35,1.5,0,.1,3,2.7);box(cabin,m.cyan,side*1.25,2.8,0,.05,.06,2.6);}box(cabin,m.white,0,3,0,2.7,.1,2.7);
  const panels=[-1,1].map(side=>box(cabin,m.steel,side*.68,1.4,1.36,1.34,2.8,.08));
  const lift={room,cabin,panels,levels,x,z,y:.23,target:0,floor:0,selected:0,phase:'open',door:1};lifts.push(lift);room.lift=lift;
  for(let k=0;k<4;k++){const y=levels[k];
   // The lift shaft has a real opening in each slab, so its cabin can pass through.
   if(k){b.box(m.floor,2,y-.16,0,room.size-4,.3,room.size,root);b.box(m.floor,-h+2,y-.16,2,4,.3,room.size-4,root);
    for(const side of [-1,1]){const wall=collider(root,side*h,0,.3,room.size,{minY:y,maxY:y+4.1});solids.push(wall);b.box(m.steel,side*h,y+2,0,.18,4,room.size,root);}
    for(const zz of [-h,h]){b.box(m.steel,0,y+.7,zz,room.size,1.4,.2,root);b.box(m.steel,0,y+3.9,zz,room.size,.4,.2,root);solids.push(collider(root,0,zz,room.size,.25,{minY:y,maxY:y+4.2}));for(let xx=-h+1;xx<h;xx+=2){b.box(m.chrome,xx,y+2.5,zz,.08,2.4,.2,root);b.box(m.glass,xx+1,y+2.5,zz,1.85,2.3,.06,root);}}
    b.softBox(m.wood,3,y+.35,-2,3.8,.6,5,root);b.softBox(m.ceramic,3,y+.74,-2,3.6,.25,4.8,root);b.softBox(m.pinkPaint,3,y+.93,-3.7,3.4,.18,1,root);solids.push(collider(root,3,-2,3.8,5,{minY:y,maxY:y+1}));
    b.softBox(m.rubber,-2,y+.6,2,3,.6,1.5,root);b.box(m.blue,0,y+2.5,-h+.2,5,1.8,.08,root);b.box(m.white,0,y+3.8,0,6,.06,1,root);
    sign(root,'SKYHOME / LEVEL '+k,0,y+2.6,h-.2,6,1,{rotation:Math.PI,color:'#a5e8fa'});
    const p=worldPoint(root,2,y,2);interactions.push({type:'apartment',id:room.id,name:'Rest in apartment / floor '+k,x:p.x,y:p.y,z:p.z,radius:2.8,bed:worldPoint(root,3,y+.95,-2)});
   }
   // Guard walls leave only the front landing accessible.
   for(const side of [-1,1])solids.push(collider(root,x+side*1.5,z,.12,3,{minY:y,maxY:y+3.6}));
   const p=worldPoint(root,x,y,z+2.4);interactions.push({type:'elevator',id:room.id,name:'Elevator / floor '+k,x:p.x,y:p.y,z:p.z,radius:2.1,lift,floor:k});
   sign(root,'LIFT / '+k,x,y+2.7,z+1.55,2.6,.6,{color:'#b4ffff'});
  }
  b.box(m.dark,0,20.2,0,room.size,.3,room.size,root);room.levels=levels;
 }
 return {add,lifts,get active(){return active;},enter(lift,floor){active=lift;lift.floor=floor;lift.selected=floor;lift.y=lift.levels[floor];lift.cabin.position.y=lift.y;lift.phase='open';lift.door=1;return this.position();},position(){return active?worldPoint(active.room.root,active.x,active.y,active.z):null;},exit(){if(!active||active.phase!=='open')return null;const p=worldPoint(active.room.root,active.x,active.y,active.z+2.7);active=null;return p;},key(code){if(!active)return;const l=active;if(l.phase!=='open')return;if(code==='ArrowUp'||code==='BracketRight')l.selected=Math.min(3,l.selected+1);if(code==='ArrowDown'||code==='BracketLeft')l.selected=Math.max(0,l.selected-1);if(code==='KeyE'&&l.selected!==l.floor){l.target=l.selected;l.phase='closing';}},update(dt){for(const l of lifts){if(l.phase==='closing'){l.door=Math.max(0,l.door-dt*1.8);if(l.door===0)l.phase='travel';}else if(l.phase==='travel'){const target=l.levels[l.target],d=target-l.y;l.y+=Math.sign(d)*Math.min(Math.abs(d),dt*2.8);l.cabin.position.y=l.y;if(Math.abs(d)<.02){l.floor=l.target;l.phase='opening';}}else if(l.phase==='opening'){l.door=Math.min(1,l.door+dt*1.8);if(l.door===1)l.phase='open';}l.panels.forEach((p,i)=>p.position.x=(i?1:-1)*(.68+l.door*1.4));}},snapshot(){return active?{building:active.room.id,floor:active.floor,selected:active.selected,height:active.y,phase:active.phase}:null;}};
}
