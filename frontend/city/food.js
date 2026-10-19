import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const prototypes=new Map();
// Original, non-emissive food sculptures. Dimensions are metres; serving origins sit on the table.
export const FOOD_KINDS=['ramen','gyoza','gelato','sundae','mochi','cake','sushi','miso','curry','rice','tonic','fizz','burger','fries','boba','matcha','chips','beans','soda'];
export function foodKind(item){const id=typeof item==='string'?item:item.id;return FOOD_KINDS.find(k=>id===k||id.endsWith('-'+k))||'rice';}
function sculptFood(item){
 const kind=foodKind(item),root=new T.Group(),materials=new Map();root.name='meal-'+kind;
 const mat=(color,glass=false)=>{const key=color+glass;if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,roughness:glass?.12:.72,metalness:0,transparent:glass,opacity:glass?.28:1,depthWrite:!glass}));return materials.get(key);};
 function mesh(g,c,x=0,y=0,z=0,glass=false){const o=new T.Mesh(g,mat(c,glass));o.position.set(x,y,z);o.castShadow=!glass;o.receiveShadow=true;root.add(o);return o;}
 const ball=(c,x,y,z,r,s=[1,1,1])=>{const o=mesh(new T.SphereGeometry(r,12,8),c,x,y,z);o.scale.set(...s);return o;};
 const cyl=(c,x,y,z,top,bottom,h,n=24,glass=false)=>mesh(new T.CylinderGeometry(top,bottom,h,n),c,x,y,z,glass);
 const cube=(c,x,y,z,w,h,d)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z);
 const tube=(points,c,r=.009)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),16,r,5,false),c);
 function plate(){cyl('#e8e3d7',0,.025,0,.37,.33,.05);cyl('#263f43',0,.047,0,.32,.32,.01);}
 function bowl(color='#2d484d'){const p=[[.08,0],[.16,.015],[.22,.06],[.29,.21],[.30,.24],[.28,.24],[.27,.21],[.20,.075],[.08,.035]].map(p=>new T.Vector2(...p));mesh(new T.LatheGeometry(p,28),color);}
 function rice(x=0,z=0,y=.23){ball('#f4ecce',x,y,z,.17,[1,.55,1]);for(let i=0;i<35;i++){const a=i*2.4,r=.145*Math.sqrt((i+.5)/35);ball('#fffae2',x+Math.cos(a)*r,y+.04+Math.sqrt(.025-r*r)*.25,z+Math.sin(a)*r,.015,[1.6,.6,.7]);}}
 const drink=['matcha','boba','tonic','fizz','soda'].includes(kind);
 if(drink){
  const colors={matcha:'#52822d',boba:'#c99868',tonic:'#efc66b',fizz:'#9a65ad',soda:'#743b24'};
  cyl('#d5e9e4',0,.26,0,.145,.105,.5,28,true);cyl(colors[kind],0,.225,0,.135,.099,.40);
  if(kind==='matcha')cyl('#f5ead4',0,.065,0,.107,.101,.09);
  if(kind==='boba')for(let i=0;i<16;i++){const a=i*2.4,r=.092;ball('#332221',Math.cos(a)*r,.048+(i%2)*.025,Math.sin(a)*r,.024);}
  for(let i=0;i<4;i++){const o=cube('#d6ebe5',Math.sin(i*2)*.07,.43,Math.cos(i*2)*.07,.055,.05,.055);o.material=mat('#c4e4e2',true);o.rotation.y=i;}
  const straw=cyl(kind==='boba'?'#242936':'#f3ede2',.065,.37,0,kind==='boba'?.013:.008,kind==='boba'?.013:.008,.53,10);straw.rotation.z=-.13;
  if(kind==='tonic'||kind==='fizz'){const slice=cyl('#e7be3b',-.12,.47,0,.07,.07,.015);slice.rotation.x=Math.PI/2;const flesh=cyl('#f6de73',-.12,.47,-.009,.057,.057,.003);flesh.rotation.x=Math.PI/2;}
 }else if(kind==='ramen'){
  bowl('#a83f36');cyl('#9f592b',0,.195,0,.265,.265,.014);
  for(let j=0;j<14;j++){const pts=[];for(let i=0;i<9;i++)pts.push([-.18+i*.045,.216+Math.sin(i+j)*.008,(j-6.5)*.028+Math.sin(i*1.9+j)*.024]);tube(pts,'#edcc77',.009);}
  ball('#fff2d8',.13,.244,.08,.084,[1,.35,1.25]);ball('#e9a027',.13,.268,.08,.045,[1,.25,1]);cube('#263d26',-.16,.29,-.08,.10,.15,.018).rotation.z=-.2;
  for(let i=0;i<12;i++)cyl('#6f9844',Math.sin(i*2.4)*.18,.24,Math.cos(i*2.4)*.15,.013,.013,.014,8);
  for(const x of [.23,.26]){const c=cyl('#b68b57',x,.29,0,.006,.006,.49,8);c.rotation.x=Math.PI/2;c.rotation.z=.22;}
 }else if(kind==='burger'){
  plate();ball('#c88940',0,.10,0,.25,[1,.28,1]);cyl('#75482d',0,.16,0,.24,.24,.075);for(let i=0;i<8;i++)ball('#609137',Math.sin(i)*.17,.21,Math.cos(i)*.17,.10,[1,.18,1]);cyl('#b94c36',0,.235,0,.215,.215,.035);cube('#efbe4b',0,.265,0,.37,.018,.37).rotation.y=.5;ball('#dca04d',0,.29,0,.245,[1,.55,1]);for(let i=0;i<30;i++){const a=i*2.4,r=.20*Math.sqrt(i/30);ball('#f7dfaa',Math.cos(a)*r,.30+Math.sqrt(.060-r*r)*.51,Math.sin(a)*r,.009,[.5,.5,1.7]);}
 }else if(kind==='fries'||kind==='chips'){
  if(kind==='fries'){cube('#b84c36',0,.12,0,.28,.24,.16);for(let i=0;i<16;i++){const f=cube('#e7b750',(i%4-1.5)*.06,.24+(i%3)*.025,(Math.floor(i/4)-1.5)*.032,.035,.24,.035);f.rotation.z=Math.sin(i)*.12;}}
  else{cube('#d5a94a',0,.15,0,.28,.28,.13);cube('#8f462c',0,.16,-.071,.20,.08,.008);for(let i=0;i<7;i++)ball('#e6c778',Math.sin(i*2)*.09,.29+i%2*.02,Math.cos(i*2)*.04,.075,[1,.10,.65]);}
 }else if(kind==='sushi'){
  plate();for(let i=0;i<6;i++){const x=(i%3-1)*.17,z=(Math.floor(i/3)-.5)*.19;cyl('#24382f',x,.11,z,.077,.077,.13);cyl('#f4ecd8',x,.178,z,.067,.067,.007);cube('#e58c65',x-.015,.184,z,.045,.012,.04);cube('#7c9e47',x+.025,.184,z,.018,.012,.045);}ball('#9aa452',.22,.08,-.23,.043);
 }else if(kind==='gyoza'){
  plate();for(let j=0;j<4;j++){const x=(j%2-.5)*.27,z=(Math.floor(j/2)-.5)*.25;ball('#dab47d',x,.11,z,.125,[1,.55,.55]);for(let i=0;i<7;i++)ball('#e7c999',x+(i-3)*.031,.15+Math.cos((i-3)*.4)*.022,z,.019,[.5,1,1]);}cyl('#704634',0,.06,0,.06,.06,.015);
 }else if(kind==='rice'||kind==='curry'||kind==='miso'){
  bowl();cyl(kind==='miso'?'#b39b64':kind==='curry'?'#a46e27':'#f5ead5',0,.20,0,.265,.265,.025);if(kind!=='miso')rice(kind==='curry'?-.10:0,0,.225);
  for(let i=0;i<12;i++){const x=Math.sin(i*2.4)*.19,z=Math.cos(i*2.4)*.19;cube(kind==='miso'?'#f3e2ba':i%2?'#d59239':'#739248',x,.235,z,.04,.025,.045);}
 }else if(kind==='mochi'){
  plate();['#e4bec4','#d3dcac','#f0ddb1'].forEach((c,i)=>ball(c,(i-1)*.19,.13,i===1?.06:-.04,.11,[1,.8,1]));
 }else if(kind==='cake'){
  plate();const shape=new T.Shape();shape.moveTo(-.2,.17);shape.lineTo(.2,.17);shape.lineTo(0,-.24);shape.closePath();for(let i=0;i<5;i++){const g=new T.ExtrudeGeometry(shape,{depth:.045,bevelEnabled:false});g.rotateX(Math.PI/2);mesh(g,i%2?'#f6e4d0':'#be7890',0,.10+i*.045,0);}ball('#b74647',0,.32,.03,.045);
 }else if(kind==='gelato'||kind==='sundae'){
  if(kind==='gelato'){cyl('#c09255',0,.18,0,.13,.025,.34,16);for(let j=0;j<4;j++){const r=.045+j*.024;const o=mesh(new T.TorusGeometry(r,.004,4,20),'#e2ba7a',0,.07+j*.07,0);o.rotation.x=Math.PI/2;}}
  else{cyl('#c2d8d5',0,.025,0,.12,.12,.035,24,true);cyl('#c2d8d5',0,.12,0,.035,.035,.18,16,true);bowl('#e5ddd2');}
  ball('#e4acb8',0,.37,0,.15);ball('#ede0b9',.07,.49,0,.11);for(let i=0;i<6;i++)ball('#644135',Math.sin(i)*.09,.48,Math.cos(i)*.09,.012);cube('#c99554',-.09,.49,.04,.06,.29,.035).rotation.z=.3;
 }else if(kind==='beans'){
  cyl('#9da5a3',0,.14,0,.14,.14,.28);cyl('#704a2d',0,.282,0,.13,.13,.008);for(let i=0;i<20;i++){const a=i*2.4,r=.115*Math.sqrt(i/20);ball('#ae774c',Math.sin(a)*r,.294,Math.cos(a)*r,.022,[1,.5,.65]);}cube('#bb6945',0,.14,-.142,.16,.16,.003);
 }
 // Merge static ingredients by material: noodles and rice grains do not each cost a draw call.
 const groups=new Map();root.updateMatrixWorld(true);root.traverse(o=>{if(o.isMesh){if(!groups.has(o.material))groups.set(o.material,[]);groups.get(o.material).push((()=>{const g=o.geometry.clone().applyMatrix4(o.matrixWorld);if(!g.index)return g;const flat=g.toNonIndexed();g.dispose();return flat;})());o.geometry.dispose();}});root.clear();
 for(const [material,parts] of groups){const geometry=mergeGeometries(parts);parts.forEach(g=>g.dispose());const o=new T.Mesh(geometry,material);o.castShadow=!material.transparent;o.receiveShadow=true;root.add(o);}
 return {root,kind,drink};
}
export function createFood(item){const kind=foodKind(item);if(!prototypes.has(kind))prototypes.set(kind,sculptFood(item));const prototype=prototypes.get(kind),root=prototype.root.clone(true);return {root,kind,drink:prototype.drink,dispose(){root.removeFromParent();}};}
