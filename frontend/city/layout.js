// A continuous rounded square. No vehicle wraps, teleports, or drives through a facade.
export const CITY_BOUNDS={minX:-51,maxX:243,minZ:-153,maxZ:135};
export const ROAD={left:0,right:192,top:-106,bottom:86,radius:14,width:16};
const straight=164,arc=Math.PI*ROAD.radius/2;
export const LOOP_LENGTH=4*(straight+arc);
export function loopPoint(distance,offset=0){
 let s=((distance%LOOP_LENGTH)+LOOP_LENGTH)%LOOP_LENGTH;
 const pieces=[
  [straight,t=>({x:0,z:72-t,tx:0,tz:-1})],
  [arc,t=>curve(14,-92,Math.PI+t/14)],
  [straight,t=>({x:14+t,z:-106,tx:1,tz:0})],
  [arc,t=>curve(178,-92,1.5*Math.PI+t/14)],
  [straight,t=>({x:192,z:-92+t,tx:0,tz:1})],
  [arc,t=>curve(178,72,t/14)],
  [straight,t=>({x:178-t,z:86,tx:-1,tz:0})],
  [arc,t=>curve(14,72,.5*Math.PI+t/14)],
 ];
 for(const [length,fn] of pieces){if(s<=length){const p=fn(s);return {...p,x:p.x-p.tz*offset,z:p.z+p.tx*offset};}s-=length;}
 return loopPoint(0,offset);
}
function curve(x,z,a){return {x:x+14*Math.cos(a),z:z+14*Math.sin(a),tx:-Math.sin(a),tz:Math.cos(a)};}
export function nearestRoad(x,z){
 // Exact nearest point on four lines and four quarter circles (constant cost).
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),candidates=[];
 candidates.push(72-clamp(z,-92,72),straight+arc+clamp(x-14,0,164),2*(straight+arc)+clamp(z+92,0,164),3*(straight+arc)+clamp(178-x,0,164));
 for(const [cx,cz,start,base] of [[14,-92,Math.PI,straight],[178,-92,1.5*Math.PI,2*straight+arc],[178,72,0,3*straight+2*arc],[14,72,.5*Math.PI,4*straight+3*arc]]){
  const raw=Math.atan2(z-cz,x-cx);let bestAngle=start,bestDistance=Infinity;
  for(const a of [raw,raw+Math.PI*2,raw-Math.PI*2]){const angle=clamp(a,start,start+Math.PI/2),d=Math.hypot(cx+14*Math.cos(angle)-x,cz+14*Math.sin(angle)-z);if(d<bestDistance){bestAngle=angle;bestDistance=d;}}
  candidates.push(base+(bestAngle-start)*14);
 }
 let best={distance:Infinity,s:0};for(const s of candidates){const p=loopPoint(s),d=Math.hypot(p.x-x,p.z-z);if(d<best.distance)best={...p,distance:d,s};}return best;
}
export function onRoad(x,z,margin=0){return nearestRoad(x,z).distance<ROAD.width/2+margin;}
export function buildingRect(v,padding=0){const half=(v.size||22)/2+padding;return {minX:v.x-half,maxX:v.x+half,minZ:v.z-half,maxZ:v.z+half};}
export function rectanglesOverlap(a,b){return a.minX<b.maxX&&a.maxX>b.minX&&a.minZ<b.maxZ&&a.maxZ>b.minZ;}
export const LABS=[
 {id:'aegis',name:'Aegis',x:27,z:5,angle:-Math.PI/2,color:'#ffbf7a',size:24},
 {id:'sentinel',name:'Sentinel',x:-27,z:-8,angle:Math.PI/2,color:'#6de0d6',size:24},
 {id:'vector',name:'Vector',x:27,z:-33,angle:-Math.PI/2,color:'#c0a5ff',size:24},
 {id:'bank',name:'Central Bank',x:27,z:-72,angle:-Math.PI/2,color:'#e7c792',size:24},
];
