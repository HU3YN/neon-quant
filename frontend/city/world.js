import * as T from 'three';
import {Architecture,box,cable,collider,worldPoint} from './geometry.js';
import {makeMaterials,signTexture,adTexture,canvasTexture} from './materials.js';
import {humanoid,operator,streetRobot,actorBatch,createTraffic} from './characters.js';
import {LABS,ROAD,LOOP_LENGTH,loopPoint,buildingRect,onRoad} from './layout.js';
import {VENUES,isDining} from './venues.js';
import {createServices} from './services.js';
import {createFood} from './food.js';
import {createRiver,addAlleys} from './river.js';
import {createElevators} from './elevators.js';
import {createCasino} from './casino-world.js';
import {createCitizens} from './citizens.js';

export function buildWorld(scene){
 const m=makeMaterials(),b=new Architecture(scene),solids=[],interactions=[],doors=[],screens=[],workers=[],rooms=[],seats=[],decor=[];let casino;

 function sign(parent,text,x,y,z,w,h,{color='#b2e5df',subtitle='',rotation=0,background='#111c25'}={}){const mat=new T.MeshBasicMaterial({map:signTexture(text,{color,subtitle,background}),toneMapped:false});const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);mesh.position.set(x,y,z);mesh.rotation.y=rotation;parent.add(mesh);return mesh;}
 function wall(parent,x,y,z,w,h,d){b.box(m.dark,x,y,z,w,h,d,parent);solids.push(collider(parent,x,z,w,d,{minY:y-h/2,maxY:y+h/2}));}
 function chair(root,x,z,angle=0){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=angle;root.add(g);b.softBox(m.rubber,0,.86,0,.85,.16,.85,g);b.softBox(m.rubber,0,1.30,.42,.8,.82,.13,g);for(const sx of [-.32,.32])for(const sz of [-.32,.32])b.cylinder(m.chrome,sx,.45,sz,.035,.8,g);return g;}
  const elevators=createElevators(scene,b,m,solids,interactions,sign);
  function room(id,name,x,z,angle,color){
    const root=new T.Group();root.position.set(x,0,z);root.rotation.y=angle;scene.add(root);root.updateMatrixWorld(true);
    const info={id,name,root,x,z,angle,color,size:24};rooms.push(info);
    // Dark perimeter and a broad clear central aisle. Front entry is physically openable.
    b.box(m.floor,0,.08,0,24,.3,24,root);
    b.box(m.sidewalk,0,.06,12.7,4.4,.32,1.4,root);
    wall(root,-12,3.65,0,.42,7.3,24);wall(root,12,3.65,0,.42,7.3,24);wall(root,0,3.65,-12,24,7.3,.42);
    wall(root,-7.1,3.65,12,9.8,7.3,.5);wall(root,7.1,3.65,12,9.8,7.3,.5);b.box(m.steel,0,6.2,12,4.4,2.2,.5,root);
    b.box(m.black,0,7.35,0,24,.5,24,root);solids.push(collider(root,0,0,24,24,{movement:false,minY:7.1,maxY:7.6}));
    for(let sx=-10;sx<=10;sx+=2.5)for(let sz=-5;sz<=4;sz+=3){b.box(m.steel,sx,6.8,sz,2.5,.16,3,root);if(Math.abs(sx)<7.6)b.box(m.white,sx,6.69,sz,2.28,.08,2.75,root);}
    for(const side of [-1,1])for(let zz=-10;zz<=10;zz+=2){b.box(m.steel,side*11.7,3.4,zz,.15,6.7,.08,root);}
    for(const xx of [-9,9]){b.box(m.white,xx,3,-11.7,.07,3.3,.04,root);b.box(m.white,xx,3,11.68,.07,3,.04,root);}
    // The core station takes the clinic's engineering language and becomes a robot trading desk.
    b.box(m.steel,0,.65,-2.7,4.5,1.1,1.6,root);b.box(m.black,0,1.22,-2.7,4.8,.12,1.9,root);
    b.box(m.dark,0,1.3,-2.1,1.25,.055,.46,root);
    for(let row=0;row<4;row++)for(let k=0;k<14;k++)b.box(m.dimcyan,-.52+k*.08,1.34,-2.25+row*.09,.055,.01,.05,root);
    b.box(m.steel,0,.45,-1.25,.7,.8,.7,root);b.box(m.rubber,0,.87,-1.25,.88,.16,.9,root);b.box(m.rubber,0,1.36,-.78,.84,.9,.14,root);
    for(const sx of [-.55,.55])b.box(m.chrome,sx,1.03,-1.25,.1,.13,.7,root);
    const worker=operator(m,workers.length);worker.seated=true;worker.role="analyst";worker.root.position.set(0,.23,-1.25);root.add(worker.root);workers.push(worker);
    // Articulated diagnostic arms and ceiling machinery, with sagging conduits.
    for(const xx of [-5.5,5.5]){
      b.box(m.steel,xx,5.25,-2,1.25,2.25,1.8,root);b.box(m.tan,xx,5.3,-1.04,1.08,1.9,.08,root);b.box(m.black,xx,5.3,-.98,.75,.6,.05,root);
      b.box(m.redLight,xx+.33,4.7,-.94,.09,.1,.03,root);b.box(m.hazard,xx,6.27,-.96,1.05,.18,.04,root);
      for(let i=0;i<5;i++)b.box(m.black,xx,5.8+i*.09,-.94,.75,.035,.04,root);
      cable(root,m.rubber,[[xx,6.5,-2],[xx*.7,5,-1],[xx*.55,4.1,0],[xx*.5,3,-2],[xx*.4,1.3,-3]],.075);
      cable(root,m.dark,[[xx,6.5,-4],[xx*1.2,5,-3],[xx*1.6,4.5,-4],[xx*1.8,4.8,-8]],.06);
      b.cylinder(m.chrome,xx*.4,2,-3,.07,1.6,root);b.box(m.steel,xx*.3,2.5,-3,.9,.09,.09,root);
    }
    // Equipment stacks, utility cart, reclined service chair, perimeter pipes.
    for(const side of [-1,1])for(let zz=-7;zz<=4;zz+=3){
      b.box(m.steel,side*10.7,1.4,zz,1.7,2.5,2,root);b.box(m.black,side*9.8,1.6,zz,.06,1.8,1.65,root);
      for(let yy=.7;yy<2.5;yy+=.25)b.box(m.dimcyan,side*9.74,yy,zz,.025,.035,1.3,root);
      b.box(m.redLight,side*9.72,2.48,zz+.5,.04,.055,.08,root);
    }
    b.box(m.steel,7,1.1,4,2.1,.1,1.1,root);b.box(m.steel,7,.4,4,2.1,.08,1.1,root);
    for(const xx of [6.1,7.9])for(const zz of [3.55,4.45]){b.cylinder(m.chrome,xx,.65,zz,.035,1.05,root);b.sphere(m.rubber,xx,.15,zz,.1,root);}
    b.box(m.steel,-7,.55,3.5,1.6,.8,2.7,root);b.box(m.rubber,-7,1.1,3,1.4,.28,2.2,root);b.box(m.rubber,-7,1.62,4,1.4,1.2,.25,root,[.35,0,0]);b.box(m.redLight,-7,.3,3.5,1.4,.04,2,root);
    solids.push(collider(root,0,-2.7,4.8,1.9,{maxY:1.35}),collider(root,-7,3.5,1.8,3,{maxY:2}),collider(root,7,4,2.2,1.3,{maxY:1.2}));
    for(let i=0;i<3;i++)cable(root,m.rubber,[[6+i*.13,.26,-7],[7+i*.13,.26,-4],[6+i*.13,.26,0],[8+i*.13,.26,2]],.035);
    // Actual data is painted into these wall-mounted screen textures by the UI controller.
    function display(kind,px,py,pz,w,h,rot=0){
      const panel=new T.Group();panel.position.set(px,py,pz);panel.rotation.y=rot;root.add(panel);
      b.box(m.steel,0,0,-.08,w+.18,h+.18,.18,panel);
      const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
      const material=new T.MeshBasicMaterial({map:texture,toneMapped:false});const mesh=new T.Mesh(new T.PlaneGeometry(w,h),material);mesh.position.z=.035;panel.add(mesh);
      screens.push({id,kind,canvas,texture});return panel;
    }
    display('overview',0,3.7,-11.7,9.6,5.4);
    display('triggers',-11.65,3.7,-2,6.8,3.83,Math.PI/2);
    display('trades',11.65,3.7,-2,6.8,3.83,-Math.PI/2);
    display('desk',0,2.17,-3.35,2.4,1.35);
    sign(root,'OPERATIONS / '+name.toUpperCase(),0,6.7,-11.65,10,1.1,{color,subtitle:'RESEARCH OBSERVATORY  //  AUTHORIZED PERSONNEL'});
    const haze=new T.Mesh(new T.CylinderGeometry(5.7,7.5,5.6,20,1,true),new T.MeshBasicMaterial({color:'#7dc0c0',transparent:true,opacity:.018,depthWrite:false,side:T.DoubleSide}));haze.position.set(0,3.5,-1);root.add(haze);
    // Heavy double sliding doors, threshold stripes, and glowing real-world entrance signage.
    const panels=[];for(const side of [-1,1]){const group=new T.Group();group.position.set(side*1.1,0,12);root.add(group);box(group,m.steel,0,2.4,0,2.15,4.8,.32);box(group,m.black,0,2.8,.2,1.75,2.5,.04);box(group,m.cyan,-side*.85,2.4,.23,.04,4.2,.02);panels.push(group);}
    b.box(m.hazard,0,.25,12.4,4.5,.025,.45,root);b.box(m.steel,0,4.95,12.2,5.2,.3,.7,root);
    const doorCollider=collider(root,0,12,4.4,.5,{door:true,maxY:4.8});solids.push(doorCollider);
    const point=worldPoint(root,0,0,12.6),inside=worldPoint(root,0,0,7);
    const door={id,panels,collider:doorCollider,open:false,fraction:0,root,half:12};info.door=door;info.approach=worldPoint(root,0,0,14.5);info.visit=worldPoint(root,4,.23,5);doors.push(door);
    interactions.push({type:'door',id,name,x:point.x,z:point.z,radius:3.3,door});
    interactions.push({type:'terminal',id,name,x:inside.x,z:inside.z,radius:5.1});
    sign(root,name.toUpperCase(),0,6,12.32,11,2.2,{color,subtitle:id==='bank'?'CAPITAL RESERVE / PORTFOLIO ARCHIVE':id==='aegis'?'VOLATILITY LAB / PAPER EXECUTION':'STRATEGY LAB / RESEARCH COMPARISON'});
    b.box(m.dark,0,7.1,13,24,.45,2.8,root);b.box(m.cyan,0,7.12,14.42,24,.045,.05,root);
    for(const side of [-1,1]){
      // Recessed ground-floor glass either side of the entrance.
      b.box(m.glass,side*7.6,2.7,12.32,7,3.9,.04,root);b.box(m.dimcyan,side*7.6,.7,12.38,7,.045,.04,root);
    }
    return info;
  }
  function tower(r,index){
    const h=26+(index%5)*9,half=r.size/2,accent=[m.cyan,m.pink,m.amber,m.blue][index%4];
    // Rounded setbacks and cylindrical crowns avoid stacks of identical boxes.
    b.softBox(m['facade'+index%3],0,7.4+h/2,0,r.size,h,r.size,r.root);solids.push(collider(r.root,0,0,r.size,r.size,{movement:false,minY:7.5,maxY:8+h}));
    for(let y=12;y<8+h;y+=8){b.softBox(m.dark,0,y,0,r.size+.3,.4,r.size+.3,r.root);b.box(accent,0,y+.27,half+.23,r.size*.8,.09,.08,r.root);}
    for(const side of [-1,1])b.box(accent,side*(half-.75),8+h*.48,half+.15,.11,h*.85,.08,r.root);
    if(index%3===0){b.cylinder(m.steel,0,9+h,0,r.size*.35,3,r.root);b.torus(accent,0,11+h,0,r.size*.36,r.root,[Math.PI/2,0,0]);}
    else for(let k=0;k<3;k++)b.softBox(k%2?accent:m.steel,0,9+h+k*1.3,0,r.size*(.72-k*.14),.6,r.size*(.72-k*.14),r.root);
    b.cylinder(m.chrome,half*.5,16+h,0,.08,12,r.root);b.sphere(accent,half*.5,22+h,0,.15,r.root);
    for(const side of [-1,1]){b.cylinder(m.steel,side*(half-.6),9,half+.4,.10,5,r.root);b.box(accent,side*(half-.8),3,half+.35,.09,5,.06,r.root);}
    // Layered service architecture: balconies, conduit spines, illuminated ribs and ads.
    for(const side of [-1,1])for(let y=15;y<h+5;y+=12){b.softBox(m.steel,side*(half+.35),y,1,1.5,.28,7,r.root);for(let z=-2;z<=4;z+=2)b.cylinder(m.chrome,side*(half+.85),y+.7,z,.035,1.4,r.root);b.box(accent,side*(half+1),y+1.4,1,.07,.07,7,r.root);}
    for(let i=0;i<4;i++){b.softBox(m.black,half-.3,10+i*2.3,-half-.26,2.4,1.5,.35,r.root);for(let k=0;k<4;k++)b.box(m.chrome,half-.3,9.5+i*2.3+k*.3,-half-.46,2,.045,.04,r.root);}
    if(index%2===0){const panel=new T.Group();panel.position.set(-half+4,15+h*.25,half+.5);r.root.add(panel);b.softBox(m.black,0,0,-.15,6.2,12.2,.25,panel);const ad=new T.Mesh(new T.PlaneGeometry(5.7,11.7),new T.MeshBasicMaterial({map:adTexture(index),toneMapped:false}));panel.add(ad);b.box(accent,3.12,0,0,.07,12.2,.05,panel);}
    else{for(let j=0;j<3;j++)b.box(accent,-half+3+j*2,16+h*.35,half+.3,.12,13,.08,r.root,[0,0,.3]);}
    sign(r.root,index%2?'N / RESIDENCES':'ORBITAL / SYSTEMS',0,8+h-2,half+.3,r.size*.8,1.5,{color:r.color,subtitle:'MERIDIAN NETWORK / 2089'});

  }
  function venue(v,index){
    const root=new T.Group(),size=v.size||22,half=size/2;root.position.set(v.x,0,v.z);root.rotation.y=v.angle;scene.add(root);root.updateMatrixWorld(true);
    const r={...v,size,root};rooms.push(r);
    b.box(m.floor,0,.08,0,size,.3,size,root);b.box(m.sidewalk,0,.06,half+1,4.5,.32,2,root);
    wall(root,-half,3.5,0,.35,7,size);wall(root,half,3.5,0,.35,7,size);wall(root,0,3.5,-half,size,7,.35);
    for(const side of [-1,1])wall(root,side*(half+2.2)/2,3.5,half,half-2.2,7,.4);
    if(v.kind!=='home')b.box(m.dark,0,7.2,0,size,.4,size,root);b.box(m.steel,0,5.9,half,4.4,2.2,.4,root);
    if(v.kind!=='home')solids.push(collider(root,0,0,size,size,{movement:false,minY:7,maxY:7.4}));
    b.softBox(m.dark,0,6.8,half+1,size+1,.55,2.5,root);b.box(m.cyan,0,6.55,half+2.3,size,.10,.08,root);
    sign(root,v.name.toUpperCase(),0,5.65,half+.27,size-1,1.7,{color:v.color,subtitle:v.kind==='casino'?'FICTIONAL PLAY CREDITS / NO REAL MONEY':'MERIDIAN / OPEN ALL NIGHT'});
    for(const side of [-1,1]){b.softBox(m.facadeShell,side*(half+2.2)/2,2.9,half+.22,half-2.4,4.6,.15,root);b.box(m.cyan,side*(half+2.2)/2,.65,half+.35,half-2.5,.06,.06,root);}
    const panels=[];for(const side of [-1,1]){const g=new T.Group();g.position.set(side*1.1,0,half);root.add(g);box(g,m.steel,0,2.35,0,2.15,4.7,.26);box(g,m.glass,0,2.7,.16,1.8,2.6,.04);box(g,m.cyan,-side*.9,2.35,.20,.06,4.4,.025);panels.push(g);}
    const dc=collider(root,0,half,4.4,.45,{door:true,maxY:4.8}),door={id:v.id,root,panels,collider:dc,open:false,fraction:0,half};solids.push(dc);doors.push(door);r.door=door;
    const entry=worldPoint(root,0,0,half+.65);r.approach=worldPoint(root,0,0,half+2.2);r.visit=worldPoint(root,4,.23,4);
    interactions.push({id:v.id,name:v.name,type:'door',x:entry.x,z:entry.z,radius:3.3,door});
    const service=worldPoint(root,0,0,3.5);if(v.kind!=='casino')interactions.push({id:v.id,name:v.name,type:'venue',x:service.x,z:service.z,radius:5});
    // Emissive fixtures sit clear of their backing faces; no coincident transparent panels.
    for(const x of [-half+2,half-2]){b.box(m.white,x,6.9,0,.14,.06,size-3,root);b.box(m.cyan,x,3,-half+.25,.07,4,.05,root);}
    for(const x of [-half+.4,half-.4])b.box(m.dimcyan,x,.33,0,.07,.05,size-1,root);
    let worker;
    if(index%3===0)worker=streetRobot(m,index%2?'surveyor':'petal');
    else{const skin=m.skin.clone();skin.color.set(['#e0b89d','#b77e5a','#744731','#4c3028','#c99578'][index%5]);const coat=m.jacket.clone();coat.color.set(['#947b94','#5f9ba0','#c19b66','#758db5'][index%4]);worker=humanoid(m,{skin,jacket:coat,style:index%3});}
    worker.root.position.set(0,.23,-5.7);root.add(worker.root);worker.root.rotation.y=Math.PI;worker.role='worker';worker.venue=v.id;workers.push(worker);
    if(isDining(v)){
      b.softBox(m.wood,0,.68,-4,13,.9,2,root);b.softBox(m.chrome,0,1.16,-4,13.4,.13,2.2,root);solids.push(collider(root,0,-4,13.4,2.2,{maxY:1.24}));
      sign(root,v.name.toUpperCase(),0,4.2,-half+.24,13,2,{color:v.color,subtitle:v.menu.map(i=>i.name+' / '+i.price).join('  ·  ')});
      for(const x of [-4,0,4]){b.sphere(m.amber,x,5.3,-4,.28,root);b.cylinder(m.chrome,x,6,-4,.018,1.4,root);b.cylinder(m.steel,x,.7,-7,.35,1.2,root);}
      for(const side of [-1,1])for(const z of [1,6]){
        const x=side*5.4;b.cylinder(m.steel,x,.65,z,.07,1.1,root);b.softBox(m.wood,x,1.24,z,2.4,.14,1.7,root);solids.push(collider(root,x,z,2.4,1.7,{maxY:1.32}));
        const c=chair(root,x,z+1.4);const p=worldPoint(root,x,.23,z+1.4),seat={id:`seat:${v.id}:${seats.length}`,venue:v.id,position:p,angle:v.angle,table:worldPoint(root,x,1.34,z),occupied:null};seats.push(seat);interactions.push({id:v.id,name:'Sit at '+v.name,type:'seat',seat,x:p.x,z:p.z,radius:1.6});
        const plate=new T.Group();plate.position.copy(seat.table);scene.add(plate);let meal=createFood(v.menu?.find(i=>i.type==='food')||{id:'ramen'});plate.add(meal.root);plate.visible=false;seat.plate=plate;seat.setFood=item=>{meal.dispose();meal=createFood(item);plate.add(meal.root);plate.visible=true;};
      }
      if(v.id==='food'){b.cylinder(m.steel,0,13,-4,4,10,root);for(const x of [-4,4])b.cylinder(m.chrome,x,13,-1,.18,10,root);sign(root,'HOT NOODLES / 88',0,9,half+.4,15,2,{color:'#ffc68b'});}
      if(v.id==='icecream'||v.id==='dessert')for(let i=0;i<6;i++)b.sphere([m.pinkPaint,m.ceramic,m.brass][i%3],-4+i*1.6,1.4,-4,.28,root);
      if(v.id==='sushi')for(let i=0;i<8;i++){b.cylinder(m.ceramic,-5+i*1.4,1.27,-4,.4,.05,root);b.softBox(m.red,-5+i*1.4,1.39,-4,.45,.12,.22,root);}
      if(v.kind==='bar')for(let row=0;row<3;row++)for(let i=0;i<12;i++){b.box(m.wood,-5.5+i,2+row*.7,-half+.4,.7,.08,.8,root);b.cylinder([m.cyan,m.amber,m.pink][i%3],-5.5+i,2.3+row*.7,-half+.4,.09,.5,root);}
    }else if(v.kind==='club'){
      worker.root.position.set(0,.9,-7);b.softBox(m.dark,0,.5,-7,11,1,4,root);b.box(m.cyan,0,1.1,-6.5,8,.08,1.5,root);
      for(let x=-6;x<=6;x+=2)for(let z=-3;z<=7;z+=2){const glow=((x+6)/2+(z+3)/2)%2?m.blue:m.pink;b.softBox(m.dark,x,.25,z,1.92,.025,1.92,root);for(const side of [-1,1]){b.box(glow,x+side*.90,.275,z,.035,.02,1.8,root);b.box(glow,x,.275,z+side*.90,1.8,.02,.035,root);}}
      for(const side of [-1,1]){b.softBox(m.black,side*8,2,-7,2,4,2,root);for(const y of [1,2.4])b.torus(m.chrome,side*8,y,-5.94,.6,root);}
      const lasers=new T.Group();root.add(lasers);for(let i=0;i<8;i++){const line=new T.Mesh(new T.CylinderGeometry(.018,.018,14,5),new T.MeshBasicMaterial({color:['#62f7ff','#ff64d3','#a4ff87'][i%3],transparent:true,opacity:.55,depthWrite:false}));line.position.set((i-4)*1.4,4.5,-2);lasers.add(line);}decor.push({kind:'lasers',root:lasers});
      for(let i=0;i<10;i++){const dancer=i%2?streetRobot(m,['petal','surveyor','orb','disc'][i%4]):humanoid(m,{jacket:[m.tan,m.pinkPaint,m.ceramic][i%3],skin:skinMaterial(i)});dancer.root.position.set(-6+(i%5)*3,.23,-1+Math.floor(i/5)*4);root.add(dancer.root);dancer.role='dancer';dancer.venue=v.id;workers.push(dancer);}
      sign(root,'PULSE / DANCE FLOOR',0,4.7,-half+.23,15,2,{color:v.color,subtitle:'ENTER THE FLOOR / E TO DANCE / MUSIC IS OPT-IN'});
    }else if(v.kind==='casino'){
      casino=createCasino(root,m,solids,interactions);
      worker.root.position.set(0,.23,-9);
    }else if(v.kind==='arcade'){
      for(const side of [-1,1])for(let z=-6;z<=4;z+=4){b.softBox(m.steel,side*7,1.5,z,2,3,1.5,root);sign(root,side>0?'REACT':'MEMORY',side*7,2,z+.81,1.7,1.1,{color:side>0?'#7effe9':'#dca1ff'});b.box(m.pink,side*7,1.2,z+.82,1.7,.12,.35,root);}
      sign(root,'PIXEL DISTRICT',0,4.7,-half+.23,15,2,{color:v.color,subtitle:'REFLEX TEST / MEMORY SEQUENCE / E TO PLAY'});
    }else if(v.kind==='repair'){
      b.softBox(m.steel,0,.7,-4,12,1.1,2.4,root);solids.push(collider(root,0,-4,12,2.4,{maxY:1.3}));for(let i=0;i<5;i++){b.torus(m.chrome,-4+i*2,1.5,-4,.35,root);b.box(m.cyan,-4+i*2,1.3,-4,.8,.06,.6,root);}
      for(const side of [-1,1]){b.cylinder(m.chrome,side*7,2,-6,.12,4,root);b.box(m.brass,side*5.7,3.9,-6,2.6,.2,.2,root);}
      sign(root,'PATCH BAY / DIAGNOSTICS',0,4.8,-half+.23,16,2,{color:v.color,subtitle:'REPAIR YOUR SUMMONED CAR / 80 PLAY CREDITS'});
    }else if(v.kind==='home'){
      worker.root.position.set(-7,.23,6);b.softBox(m.wood,4,.55,-4,4,.6,6,root);b.softBox(m.ceramic,4,.94,-4,3.8,.30,5.7,root);b.softBox(m.pinkPaint,4,1.14,-6,3.5,.25,1.1,root);
      b.softBox(m.rubber,-5,.65,-3,4,.7,2,root);b.softBox(m.rubber,-5,1.2,-3.9,4,1,.25,root);solids.push(collider(root,4,-4,4,6,{maxY:1.3}),collider(root,-5,-3,4,2,{maxY:1.8}));
      b.box(m.blue,0,3.2,-half+.3,9,3.5,.1,root);sign(root,'SKYHOME / REST + RESTORE',0,5.8,-half+.4,15,1.4,{color:v.color,subtitle:'YOUR CLOTHES / YOUR CITY / YOUR TIME'});
    }else if(v.kind==='convenience'){
      const cz=-half+2.8;worker.root.position.set(0,.23,cz-1.2);b.softBox(m.wood,0,.7,cz,size-3,1,1.5,root);solids.push(collider(root,0,cz,size-3,1.5,{maxY:1.3}));b.box(m.black,1,1.4,cz,.8,.5,.5,root);b.box(m.cyan,1,1.5,cz+.27,.65,.24,.04,root);
      for(const side of [-1,1])for(let zz=-half+2;zz<half-2;zz+=2.6){b.box(m.steel,side*(half-1),1.5,zz,1,2.6,2,root);for(let yy=.6;yy<2.8;yy+=.65)for(let i=0;i<3;i++)b.cylinder([m.red,m.brass,m.ceramic][i],side*(half-1),yy,zz-.6+i*.6,.14,.4,root);}
      sign(root,'SNACKS / DRINKS / 24H',0,4,-half+.23,size-1,1.3,{color:v.color});r.clerk=worker;r.register=worldPoint(root,0,.23,cz+1.4);
    }else{
      b.softBox(m.wood,0,.7,-5,11,1,2,root);solids.push(collider(root,0,-5,11,2,{maxY:1.3}));
      for(const side of [-1,1])for(let z=-6;z<=4;z+=4){b.box(m.wood,side*8,1.4,z,1.6,2.6,2.5,root);for(let i=0;i<3;i++)b.softBox([m.pinkPaint,m.brass,m.ceramic][i],side*7.2,.7+i*.75,z,.45,.5,1.5,root);}
      if(v.kind==='clothing')for(const x of [-5,5]){const mannequin=humanoid(m,{jacket:x<0?m.pinkPaint:m.ceramic,skin:m.chrome});mannequin.root.position.set(x,.23,0);root.add(mannequin.root);mannequin.role='display';workers.push(mannequin);}
      sign(root,v.name.toUpperCase(),0,4.8,-half+.24,15,2,{color:v.color,subtitle:'BROWSE / PURCHASE / INVENTORY'});
    }
    for(const side of [-1,1]){b.softBox(m.steel,side*(half-2),.65,half+1.6,1.2,1.2,1.1,root);b.sphere(m.dimcyan,side*(half-2),1.7,half+1.6,.85,root,[.7,1.2,.7]);}
    if(index%3===0){b.softBox(m.red,half-2,1.6,half+1.6,1.4,3,1.2,root);sign(root,'DRINKS',half-2,2.1,half+2.23,1.15,.7,{color:'#adffff'});for(let i=0;i<3;i++)b.box(m.cyan,half-2,1+i*.23,half+2.22,1,.08,.04,root);}
    if(v.kind==='home')elevators.add(r);else tower(r,index+4);return r;
  }
  function skinMaterial(i){const skin=m.skin.clone();skin.color.set(['#e0b89d','#b77e5a','#744731','#4c3028','#c99578','#99684c'][i%6]);return skin;}
  // One continuous road ribbon with separate sidewalks, not overlapping coplanar slabs.
  b.box(m.concrete,-1,-.28,-10,122,.4,310);b.box(m.concrete,171,-.28,-10,174,.4,310);
  const river=createRiver(scene,b,m,solids,sign);
  function ribbon(offset,width,material,y){const vertices=[],uvs=[],indices=[],segments=400;for(let i=0;i<=segments;i++){const s=i/segments*LOOP_LENGTH;for(const d of [-width/2,width/2]){const p=loopPoint(s,offset+d);vertices.push(p.x,y,p.z);uvs.push(i/segments,(d+width/2)/width);}if(i<segments){const j=i*2;indices.push(j,j+1,j+2,j+1,j+3,j+2);}}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;scene.add(mesh);}
  ribbon(0,22,m.road,.01);for(const side of [-1,1]){ribbon(side*13.4,4.6,m.sidewalk,.22);ribbon(side*11.1,.12,m.amber,.235);}
  for(let s=0;s<LOOP_LENGTH;s+=8){const p=loopPoint(s);b.box(m.brass,p.x,.025,p.z,.1,.015,3,null,[0,Math.atan2(-p.tx,-p.tz),0]);}
  for(let s=0;s<LOOP_LENGTH;s+=8)for(const offset of [-5.3,5.3]){const p=loopPoint(s,offset);b.box(m.ceramic,p.x,.03,p.z,.08,.015,3,null,[0,Math.atan2(-p.tx,-p.tz),0]);}
  for(let i=0;i<4;i++){const s=i*LOOP_LENGTH/4+70;for(let k=-7;k<=7;k+=2){const p=loopPoint(s,k);b.box(m.ceramic,p.x,.035,p.z,1,.02,3,null,[0,Math.atan2(-p.tx,-p.tz),0]);}}
  for(let i=0;i<4;i++){const p=loopPoint(i*LOOP_LENGTH/4+70,-13.8),g=new T.Group();g.position.set(p.x,0,p.z);g.rotation.y=Math.atan2(-p.tx,-p.tz);scene.add(g);b.softBox(m.steel,0,2.8,0,2.4,.2,5,g);b.box(m.cyan,1.1,2.6,0,.05,.06,4.8,g);b.box(m.rubber,0,.75,0,.6,.16,3.8,g);for(const z of [-2,2])b.cylinder(m.chrome,0,1.4,z,.05,2.8,g);sign(g,'TRANSIT / 04',0,2,2.15,2,.5,{color:'#a4f6e4'});}
  for(const v of LABS){const r=room(v.id,v.name,v.x,v.z,v.angle,v.color);tower(r,rooms.length-1);}
  VENUES.forEach(venue);
  for(let s=0;s<LOOP_LENGTH;s+=25)for(const side of [-1,1]){const p=loopPoint(s,side*14.8);b.cylinder(m.steel,p.x,3.5,p.z,.09,7);b.sphere(m.white,p.x,7,p.z,.20);b.torus(side>0?m.pink:m.cyan,p.x,6.6,p.z,.45);}
  // Peripheral skyline stays beyond every road and playable building footprint.
  for(let i=0;i<20;i++){const side=i%2?-1:1,x=side<0?-63:257,z=-145+(i>>1)*31,h=55+(i%4)*17;b.softBox(m['facade'+i%3],x,h/2,z,17,h,20);for(let y=10;y<h;y+=10)b.box(i%2?m.cyan:m.pink,x,y,z+10.1,15,.08,.06);}
  const services=createServices(scene,b,m,rooms,solids,interactions,sign);
  addAlleys(scene,b,m,rooms,solids,workers,sign);
  b.flush();
  const doorBatch=actorBatch(scene,doors.flatMap(d=>d.panels.map(root=>({root}))));
  // All footprints are square and aligned to the block. Cached bounds avoid thousands
  // of matrix inversions per second in character/vehicle physics and citizen navigation.
  const roomBounds=rooms.map(r=>({r,b:buildingRect(r),floor:collider(r.root,0,0,r.size,r.size+3)}));
  function insideRoom(p){return roomBounds.find(({b})=>p.x>b.minX+.25&&p.x<b.maxX-.25&&p.z>b.minZ+.25&&p.z<b.maxZ-.25)?.r||null;}
  function groundHeight(x,z,y=0){const bank=river.ground(x,z,y);if(bank!==null)return bank;const r=insideRoom({x,z});if(r?.levels){for(let i=r.levels.length-1;i>=0;i--)if(y>=r.levels[i]-.35)return r.levels[i];}if(roomBounds.some(({floor:f})=>x>f.minX&&x<f.maxX&&z>f.minZ&&z<f.maxZ))return .23;return onRoad(x,z)?0:.23;}
  const traffic=createTraffic(scene,m);
  const crowd=createCitizens(scene,m,{rooms,workers,seats,solids,traffic,groundHeight});
  const ambient=new T.HemisphereLight('#b0cbea','#3c4855',1.1);scene.add(ambient);
  const sun=new T.DirectionalLight('#9bb9d7',1.6);sun.position.set(-40,75,30);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,far:220});sun.shadow.normalBias=.06;sun.shadow.bias=-.0002;scene.add(sun);
  const fill=new T.DirectionalLight('#bca0e0',.7);fill.position.set(80,40,80);scene.add(fill);
  const interior=new T.PointLight('#b7d9e8',0,24,2);scene.add(interior);
  const moon=new T.Mesh(new T.SphereGeometry(4,20,16),new T.MeshBasicMaterial({color:'#d9e5e0',fog:false}));moon.position.set(130,140,-230);scene.add(moon);
  scene.fog=new T.FogExp2('#152638',.003);scene.background=new T.Color('#152638');
  function setDay(value){const day=value==='day';scene.background.set(day?'#a9bdcc':'#152638');scene.fog.color.copy(scene.background);ambient.intensity=day?2.5:1.1;sun.intensity=day?3:1.6;sun.color.set(day?'#ffedcd':'#9bb9d7');fill.intensity=day?.4:.7;moon.visible=!day;for(let i=0;i<3;i++)m['facade'+i].emissiveIntensity=day?.07:.38;}
  return {services,river,casino,elevators,materials:m,solids,interactions,doors,screens,rooms,seats,crowd,traffic,workers,setDay,insideRoom,groundHeight,ceilingHeight:(x,z,y=0)=>{const bridge=river.ceiling(x,z,y);if(bridge!==Infinity)return bridge;const r=insideRoom({x,z});return r?.levels?(r.levels.find(f=>f>y+.5)??20.2)-.2:r?7:Infinity;},
    update(t,dt,player,animated=true){
      river.update(t);elevators.update(dt);casino?.update(dt,t);if(animated)crowd.update(t,dt,player);else crowd.sync();traffic.sync();
      for(const d of doors){const p=d.root.worldToLocal(new T.Vector3(player.x,0,player.z));if(!d.open&&d.fraction>.1&&Math.abs(p.x)<2.5&&Math.abs(p.z-d.half)<1)d.open=true;d.fraction=T.MathUtils.damp(d.fraction,d.open?1:0,7,dt);d.panels.forEach((p,i)=>p.position.x=(i?1:-1)*(1.1+d.fraction*2.15));d.collider.enabled=d.fraction<.85;}
      doorBatch.sync();
      decor.forEach(d=>d.root.children.forEach((beam,i)=>{beam.rotation.z=Math.sin(t*.7+i)*.7;beam.rotation.x=Math.cos(t*.45+i)*.6;}));
      const inside=insideRoom(player);interior.intensity=inside?150:0;if(inside)interior.position.copy(worldPoint(inside.root,0,groundHeight(player.x,player.z,player.y)+3.3,0));
      sun.target.position.set(player.x,0,player.z);sun.position.set(player.x-40,75,player.z+30);sun.target.updateMatrixWorld();
      return inside;
    }};
}
