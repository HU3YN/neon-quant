import {CITY_BOUNDS} from './layout.js';
import {overlaps,cameraObstruction} from './navigation.js';
// Static navigation mesh: nodes AND connecting segments are checked against thin walls.
// Doors are intentionally traversable here; the citizen opens them at its entrance waypoint.
export function createNavigator(solids,step=3,surface=null){
 const b=CITY_BOUNDS,cols=Math.ceil((b.maxX-b.minX)/step),rows=Math.ceil((b.maxZ-b.minZ)/step),walls=solids.filter(s=>s.movement!==false&&!s.door&&(s.minY??0)<2&&(s.maxY??Infinity)>.2);
 const point=id=>({x:b.minX+(id%cols+.5)*step,z:b.minZ+(Math.floor(id/cols)+.5)*step});
 const blocked=new Uint8Array(cols*rows),links=new Uint8Array(cols*rows),directions=[[1,0],[-1,0],[0,1],[0,-1]];
 const clear=(a,b)=>{if(cameraObstruction(a,b,walls,.30)<1)return false;if(!surface)return true;
  // Sample elevation as well as walls: citizens can climb the bank, but cannot step up through a bridge deck.
  const count=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.5));let previous=surface(a.x,a.z);
  for(let i=1;i<=count;i++){const y=surface(a.x+(b.x-a.x)*i/count,a.z+(b.z-a.z)*i/count);if(Math.abs(y-previous)>.6)return false;previous=y;}return true;};
 for(let i=0;i<blocked.length;i++){const p=point(i);blocked[i]=walls.some(w=>overlaps(p.x,p.z,.32,w))?1:0;}
 for(let i=0;i<blocked.length;i++){if(blocked[i])continue;const x=i%cols,z=Math.floor(i/cols),p=point(i);for(let k=0;k<4;k++){const [dx,dz]=directions[k],nx=x+dx,nz=z+dz,n=nz*cols+nx;if(nx>=0&&nx<cols&&nz>=0&&nz<rows&&!blocked[n]&&clear(p,point(n)))links[i]|=1<<k;}}
 const key=(x,z)=>Math.max(0,Math.min(rows-1,Math.floor((z-b.minZ)/step)))*cols+Math.max(0,Math.min(cols-1,Math.floor((x-b.minX)/step)));
 function nearest(p){const k=key(p.x,p.z);let best=-1,d=Infinity;for(let iz=-2;iz<=2;iz++)for(let ix=-2;ix<=2;ix++){const x=k%cols+ix,z=Math.floor(k/cols)+iz;if(x<0||x>=cols||z<0||z>=rows)continue;const id=z*cols+x,q=point(id),dist=Math.hypot(q.x-p.x,q.z-p.z);if(!blocked[id]&&dist<d&&clear(p,q)){d=dist;best=id;}}return best;}
 return {route(from,to){if(clear(from,to))return [{x:to.x,z:to.z}];const start=nearest(from),end=nearest(to);if(start<0||end<0)return [];const open=[start],came=new Map(),g=new Map([[start,0]]),closed=new Set();let iterations=0;
  const ex=end%cols,ez=Math.floor(end/cols),heuristic=id=>(Math.abs(id%cols-ex)+Math.abs(Math.floor(id/cols)-ez))*step;
  while(open.length&&iterations++<12000){let best=0;for(let i=1;i<open.length;i++)if(g.get(open[i])+heuristic(open[i])<g.get(open[best])+heuristic(open[best]))best=i;const current=open.splice(best,1)[0];if(current===end){const route=[];let id=end;while(id!==start){route.unshift(point(id));id=came.get(id);}route.unshift(point(start));route.push({x:to.x,z:to.z});return route;}
   closed.add(current);for(let k=0;k<4;k++){if(!(links[current]&(1<<k)))continue;const [dx,dz]=directions[k],n=current+dx+dz*cols;if(closed.has(n))continue;const cost=g.get(current)+step;if(cost<(g.get(n)??Infinity)){came.set(n,current);g.set(n,cost);if(!open.includes(n))open.push(n);}}
  }return [];
 }};
}
