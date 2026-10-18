import * as T from 'three';
import {Architecture,box,cable,collider,worldPoint} from './geometry.js';
import {makeMaterials,signTexture,adTexture,canvasTexture,seeded} from './materials.js';
import {humanoid,operator,actorBatch,createCrowd,createTraffic} from './characters.js';

export function buildWorld(scene){
  const m=makeMaterials(),b=new Architecture(scene),solids=[],interactions=[],doors=[],screens=[],workers=[],rooms=[];
  const rand=seeded(2089),empty=new T.Group();scene.add(empty);
  const glowMaterials=[];
  const labLight=new T.PointLight('#b6dad6',0,19,2);scene.add(labLight);
  const poolTexture=canvasTexture(128,128,c=>{const g=c.createRadialGradient(64,64,5,64,64,64);g.addColorStop(0,'#ffffffaa');g.addColorStop(.35,'#ffffff55');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128);});
  function lightPool(x,z,color,sx,sz){const mesh=new T.Mesh(new T.PlaneGeometry(sx,sz),new T.MeshBasicMaterial({map:poolTexture,color,transparent:true,opacity:.22,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.255,z);scene.add(mesh);return mesh;}
  function sign(parent,text,x,y,z,w,h,{color='#b2e5df',subtitle='',rotation=0,background='#111c25'}={}){
    const texture=signTexture(text,{color,subtitle,background});const mat=new T.MeshBasicMaterial({map:texture,toneMapped:false});glowMaterials.push(mat);
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);mesh.position.set(x,y,z);mesh.rotation.y=rotation;parent.add(mesh);
    return mesh;
  }
  function wall(parent,x,y,z,w,h,d){b.box(m.dark,x,y,z,w,h,d,parent);solids.push(collider(parent,x,z,w,d));}
  function room(id,name,x,z,angle,color){
    const root=new T.Group();root.position.set(x,0,z);root.rotation.y=angle;scene.add(root);root.updateMatrixWorld(true);
    const info={id,name,root,x,z,angle,color};rooms.push(info);
    // Dark perimeter and a broad clear central aisle. Front entry is physically openable.
    b.box(m.floor,0,.08,0,24,.3,24,root);
    b.box(m.sidewalk,0,.06,12.7,4.4,.32,1.4,root);
    wall(root,-12,3.65,0,.42,7.3,24);wall(root,12,3.65,0,.42,7.3,24);wall(root,0,3.65,-12,24,7.3,.42);
    wall(root,-7.1,3.65,12,9.8,7.3,.5);wall(root,7.1,3.65,12,9.8,7.3,.5);b.box(m.steel,0,6.2,12,4.4,2.2,.5,root);
    b.box(m.black,0,7.35,0,24,.5,24,root);
    for(let sx=-10;sx<=10;sx+=2.5)for(let sz=-5;sz<=4;sz+=3){b.box(m.steel,sx,6.8,sz,2.5,.16,3,root);if(Math.abs(sx)<7.6)b.box(m.white,sx,6.69,sz,2.28,.08,2.75,root);}
    for(const side of [-1,1])for(let zz=-10;zz<=10;zz+=2){b.box(m.steel,side*11.7,3.4,zz,.15,6.7,.08,root);}
    for(const xx of [-9,9]){b.box(m.white,xx,3,-11.7,.07,3.3,.04,root);b.box(m.white,xx,3,11.68,.07,3,.04,root);}
    // The core station takes the clinic's engineering language and becomes a robot trading desk.
    b.box(m.steel,0,.65,-2.7,4.5,1.1,1.6,root);b.box(m.black,0,1.22,-2.7,4.8,.12,1.9,root);
    b.box(m.dark,0,1.3,-2.1,1.25,.055,.46,root);
    for(let row=0;row<4;row++)for(let k=0;k<14;k++)b.box(m.dimcyan,-.52+k*.08,1.34,-2.25+row*.09,.055,.01,.05,root);
    b.box(m.steel,0,.45,-1.25,.7,.8,.7,root);b.box(m.rubber,0,.87,-1.25,.88,.16,.9,root);b.box(m.rubber,0,1.36,-.78,.84,.9,.14,root);
    for(const sx of [-.55,.55])b.box(m.chrome,sx,1.03,-1.25,.1,.13,.7,root);
    const worker=operator(m,workers.length);worker.root.position.set(0,.23,-1.25);root.add(worker.root);workers.push(worker);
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
    solids.push(collider(root,0,-2.7,4.8,1.9),collider(root,-7,3.5,1.8,3),collider(root,7,4,2.2,1.3));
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
    const doorCollider=collider(root,0,12,4.4,.5);solids.push(doorCollider);
    const point=worldPoint(root,0,0,12.6),inside=worldPoint(root,0,0,7);
    const door={id,panels,collider:doorCollider,open:false,fraction:0,root};doors.push(door);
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
  // Streets, parallel rail grooves, repaired asphalt and bright painted curbs.
  b.box(m.road,0,-.18,0,280,.3,310);
  for(const side of [-1,1]){
    b.box(m.sidewalk,side*11,.06,0,6,.32,280);b.box(m.brass,side*8.1,.15,0,.15,.2,280);
    for(let zz=-140;zz<140;zz+=4)b.box(m.dark,side*11,.23,zz,6,.009,.025);
    for(let zz=-130;zz<130;zz+=14)b.box(m.steel,side*7.4,.01,zz,.42,.015,1.4);
  }
  for(const xx of [-5,-4.85,4.85,5])b.box(m.steel,xx,.005,0,.045,.015,280);
  for(let zz=-135;zz<140;zz+=7)b.box(m.brass,0,.008,zz,.1,.012,3);
  for(let xx=-7;xx<8;xx+=2)b.box(m.sidewalk,xx,.012,26,1,.02,5);
  const aegis=room('aegis','Aegis',27,5,-Math.PI/2,'#ffbf7a');
  room('sentinel','Sentinel',-27,-8,Math.PI/2,'#6de0d6');
  room('vector','Vector',27,-33,-Math.PI/2,'#c0a5ff');
  room('bank','Central Bank',0,-69,0,'#e7c792');
  lightPool(11,5,'#e7ad6d',5,15);lightPool(-11,-8,'#5ebdb5',5,15);lightPool(11,-33,'#a381cf',5,15);lightPool(0,-53,'#dbb77f',16,8);
  // Build upward from the labs: industrial high rises, recessed window bands, service ribs.
  const footprints=rooms.map(r=>({x:r.x,z:r.z,w:27,d:27}));footprints.push({x:-26,z:30,w:24,d:24});
  function tower(x,z,w,d,h,variant=0,base=8){
    if(base===0){if(footprints.some(f=>Math.abs(f.x-x)<(f.w+w)/2+1&&Math.abs(f.z-z)<(f.d+d)/2+1))return false;footprints.push({x,z,w,d});}
    b.box(m['facade'+(variant%3)],x,base+h/2,z,w,h,d);b.box(m.dark,x,base+h+.5,z,w+1,1,d+1);
    for(let y=base+8;y<base+h;y+=9)b.box(m.steel,x,y,z,w+.5,.28,d+.5);
    for(const side of [-1,1]){b.box(m.concrete,x+side*(w/2-.7),base+h/2,z,1.4,h,d+1);b.box(m.dark,x,base+h/2,z+side*(d/2+.05),.3,h,.22);}
    b.box(m.steel,x-w*.18,base+h+3,z,w*.45,6,d*.4);b.cylinder(m.steel,x+w*.3,base+h+7,z,.1,14);
    if(base===0)solids.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});
    // Illuminated vertical spines and stepped crowns make each tower readable in silhouette.
    const neon=[m.cyan,m.pink,m.blue,m.amber][variant%4];
    for(const side of [-1,1]){
      b.box(neon,x+side*(w/2+.06),base+h*.5,z-d*.38,.10,h*.88,.18);
      b.box(neon,x-w*.37,base+h*.5,z+side*(d/2+.08),.12,h*.75,.08);
      for(let y=base+10;y<base+h-3;y+=15){b.box(neon,x,y,z+side*(d/2+.09),w*.82,.10,.08);b.box(m.dark,x,y-.35,z+side*(d/2+.12),w*.83,.3,.1);}
    }
    const crownY=base+h;
    for(let k=0;k<3;k++){b.box(m.steel,x,crownY+1+k*1.6,z,w*(.72-k*.14),1,d*(.72-k*.14));b.box(neon,x,crownY+1.55+k*1.6,z,w*(.72-k*.14),.08,d*(.72-k*.14));}
    b.cylinder(neon,x+w*.3,base+h+12,z,.075,5);
    return true;
  }
  tower(27,5,24,24,59,0);tower(-27,-8,24,24,80,1);tower(27,-33,24,24,90,2);tower(0,-69,24,24,52,0);
  for(const side of [-1,1])for(let i=0;i<8;i++){
    const zz=-124+i*33;if((side>0&&zz>-53&&zz<23)||(side<0&&zz>-29&&zz<13))continue;
    const xx=side*(29+rand()*3),h=32+rand()*66;
    if(!tower(xx,zz,26,28,h,i,0))continue;
    const root=new T.Group();root.position.set(xx,0,zz);root.rotation.y=side>0?-Math.PI/2:Math.PI/2;scene.add(root);
    sign(root,['NOODLE / 88','MOD / HOUSE','NEURAL OPTICS','ORBITAL AIR','EL DORADO','AV PARKING'][i%6],0,5,14.1,20,2.4,{color:['#efb975','#86d5d9','#d1b0d7'][i%3],subtitle:'MERIDIAN / COMMERCIAL SECTOR'});
    b.box(m.dark,0,7,15,26,.35,3,root);b.box(m.white,0,6.82,16.45,22,.06,.04,root);
    for(let k=-9;k<=9;k+=6){b.box(m.glass,k,2.2,14.1,5,3.5,.04,root);b.box(m.steel,k+2.7,2.2,14.14,.15,4,.06,root);}
  }
  for(let ring=0;ring<3;ring++)for(let i=0;i<17;i++){
    const a=i/17*Math.PI*2,r=93+ring*29,xx=Math.sin(a)*r,zz=Math.cos(a)*r;
    tower(xx,zz,12+rand()*12,14+rand()*12,45+rand()*115,i,0);
  }
  // Billboards are deliberately authored in-app, no third-party character/promotional artwork.
  function billboard(parent,x,y,z,w,h,rot=0,variant=1){
    const group=new T.Group();group.position.set(x,y,z);group.rotation.y=rot;parent.add(group);
    b.box(m.dark,0,0,-.3,w+.5,h+.5,.6,group);
    const mat=new T.MeshBasicMaterial({map:adTexture(variant),toneMapped:false});const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);mesh.position.z=.035;group.add(mesh);
    b.box(m.cyan,-w/2-.18,0,.05,.09,h,.06,group);b.box(m.pink,w/2+.18,0,.05,.07,h,.06,group);
  }
  billboard(aegis.root,-2,23,12.7,10,20,0,1);
  billboard(empty,-40,36,-13,14,28,Math.PI/2,0);
  sign(empty,'ORBITAL AIR',-12,20,-54,15,3.7,{color:'#dcebe6',subtitle:'OFF WORLD / ON TIME'});
  sign(empty,'NQ / MERIDIAN',0,18,-55.8,22,4,{color:'#f5bd88',subtitle:'THE CAPITAL DISTRICT'});
  // Projecting vertical signs create layered street silhouettes and distinct pools of colour.
  for(const [x,z,text,color] of [[-14,14,'LATE / NIGHT','#e692b8'],[14,-14,'SYNAPSE','#8db1f1'],[-14,-36,'OPTICS / 09','#74c8c8'],[14,25,'MOD / HOUSE','#e2a27e']]){
    const root=new T.Group();root.position.set(x,0,z);scene.add(root);
    b.box(m.steel,0,8,0,.2,8,.2,root);b.box(m.steel,0,11.5,-.8,.2,.15,1.6,root);
    b.box(m.black,0,8.8,-.9,3.4,5.8,.3,root);
    sign(root,text,0,9.8,-.72,3.1,1.4,{color});sign(root,'↓  24H',0,7.7,-.72,3.1,1.3,{color});
    b.box(color.includes('e')?m.pink:m.blue,-1.67,8.8,-.71,.06,5.8,.06,root);
    lightPool(Math.sign(x)*11.8,z,color,5,11);
  }
  // Service conduits, external ventilation and rooftop railings break up the clean tower masses.
  for(const r of rooms){
    for(const side of [-1,1]){b.cylinder(m.steel,side*10.9,17,12.55,.13,18,r.root);for(let yy=9;yy<27;yy+=3)b.box(m.brass,side*10.9,yy,12.55,.45,.12,.45,r.root);}
    for(let i=0;i<4;i++){const xx=-8+i*5.3;b.box(m.steel,xx,8.5,12.65,3.4,1.6,1.1,r.root);for(let sl=0;sl<7;sl++)b.box(m.dark,xx,8.05+sl*.14,13.22,3.1,.055,.05,r.root);}
  }
  // Repeated service gantries, hazard-striped sign frames and a connecting transit bridge.
  for(const zz of [34,-14,-46,76]){
    for(const xx of [-8,8])b.box(m.steel,xx,5.4,zz,.32,10.8,.4);
    b.box(m.steel,0,10.6,zz,17,.45,.6);b.box(m.hazard,0,10.95,zz+.31,17,.22,.04);
    for(let xx=-7;xx<=7;xx+=2.3)b.box(m.dark,xx,9.8,zz,1.9,1.2,.18);
    cable(scene,m.black,[[-13,14,zz],[-6,11,zz+1],[3,10.5,zz],[14,14,zz+1]],.035);
    for(const xx of [-5,5])b.box(m.white,xx,10.2,zz+.35,2.4,.065,.05);
  }
  b.box(m.dark,0,27,-47,34,5,7);b.box(m.steel,0,24.5,-47,35,.5,8);
  for(let xx=-15;xx<=15;xx+=2)b.box(m.dimcyan,xx,27,-43.45,1.6,2,.05);
  // Street-level detail: paired lamps, terminals, worn graffiti, bollards and shop awnings.
  for(const side of [-1,1])for(let zz=-110;zz<=106;zz+=22){
    const xx=side*8.6;b.cylinder(m.steel,xx,3.1,zz,.09,6.2);b.box(m.steel,xx-side*.5,6.1,zz,1.1,.12,.16);b.box(m.white,xx-side*.8,6.02,zz,.9,.04,.35);
    b.box(m.hazard,xx,.45,zz,.44,.7,.44);b.box(m.dark,xx,2.5,zz,.34,.6,.35);b.box(m.amber,xx-side*.18,2.55,zz,.025,.13,.18);
    solids.push({minX:xx-.25,maxX:xx+.25,minZ:zz-.25,maxZ:zz+.25,camera:false});
    for(let i=0;i<3;i++)b.cylinder(m.steel,side*8.7,.55,zz+4+i*1.7,.09,1.1);
    if(zz%3){b.box(m.steel,side*13,.6,zz+6,.9,1.2,.8);b.box(m.amber,side*12.5,1,zz+6,.03,.1,.4);}
  }
  const graffiti=canvasTexture(1024,256,(c,w,h)=>{const r=seeded(5);c.clearRect(0,0,w,h);const words=['NO SIGNAL','2089','WAKE UP','NIGHT SHIFT'];words.forEach((s,i)=>{c.save();c.translate(i*245+10,110);c.rotate((r()-.5)*.3);c.font='italic bold 42px sans-serif';c.strokeStyle='#070d13';c.lineWidth=6;c.strokeText(s,0,0);c.fillStyle=['#a86cb5','#5ea9af','#b97976','#b1a264'][i];c.fillText(s,0,0);c.restore();});});
  const graffitiMat=new T.MeshBasicMaterial({map:graffiti,transparent:true,depthWrite:false});
  for(const zz of [-90,43,83])for(const side of [-1,1]){const mesh=new T.Mesh(new T.PlaneGeometry(14,3.5),graffitiMat);mesh.rotation.y=-side*Math.PI/2;mesh.position.set(side*14.85,1.8,zz);scene.add(mesh);}
  for(let i=0;i<100;i++){const side=i%2?1:-1;b.box(i%3?m.tan:m.dark,side*(7.1+rand()*.7),.02,-125+rand()*250,.12+rand()*.3,.018,.1+rand()*.3,null,[0,rand()*6,0]);}
  // A small warm food stall beneath a cylindrical utility tower and stacked signs.
  const stall=new T.Group();stall.position.set(-26,0,30);stall.rotation.y=Math.PI/2;scene.add(stall);
  b.box(m.dark,0,.15,0,20,.3,18,stall);b.box(m.blue,0,.32,9,20,.07,.05,stall);
  b.box(m.steel,0,3,-4,14,6,5,stall);b.cylinder(m.concrete,0,13,-7,5,18,stall);
  for(let i=0;i<3;i++){b.cylinder(m.steel,-3+i*3,13,-1.9,.2,17,stall);b.cylinder(m.brass,-3+i*3,19,-1.9,.25,.25,stall);}
  b.box(m.black,0,5.7,0,17,.4,8,stall);b.box(m.amber,0,5.45,3.9,15,.04,.07,stall);
  b.box(m.tan,0,1.15,1.1,12,2.1,1,stall);b.box(m.chrome,0,2.25,1.1,13,.15,1.6,stall);
  for(let i=-4;i<=4;i+=2){b.cylinder(m.steel,i,.6,3.7,.1,1.1,stall);b.cylinder(m.red,i,1.2,3.7,.4,.15,stall);b.sphere(m.amber,i,4.8,1,.32,stall);}
  sign(stall,'NOODLE / 88',0,6.7,3,14,2,{color:'#ffbd76',subtitle:'HOT FOOD. LATE NIGHTS.  //  OPEN 24H'});
  sign(stall,'AFTER HOURS →',0,9,2.5,15,2.3,{color:'#61d2eb',subtitle:'SKY MARKET / LEVEL 02'});
  sign(stall,'↓',7.7,7.2,3,2.2,4,{color:'#ffc779'});
  const vendor=humanoid(m,{jacket:m.tan});vendor.root.position.set(0,.25,-.4);vendor.root.rotation.y=Math.PI;stall.add(vendor.root);workers.push(vendor);
  b.box(m.steel,8,1.8,0,2.2,3.5,1.7,stall);b.box(m.glass,8,1.85,.88,1.9,2.9,.04,stall);
  for(let row=0;row<4;row++)for(let col=0;col<5;col++)b.cylinder([m.red,m.brass,m.dimcyan][col%3],7.35+col*.32,.7+row*.65,.6,.1,.35,stall);
  solids.push(collider(stall,0,1.1,13,1.6),collider(stall,0,-4,14,5));
  const menu=worldPoint(stall,0,0,7);interactions.push({type:'food',id:'food',name:'After Hours',x:menu.x,z:menu.z,radius:3});
  // Moon with subtle surface markings; cloud haze is built into the scene fog.
  const moonMap=canvasTexture(256,256,(c,w,h)=>{c.fillStyle='#dce5dc';c.fillRect(0,0,w,h);const r=seeded(34);for(let i=0;i<110;i++){c.fillStyle=`rgba(92,113,115,${r()*.24})`;c.beginPath();c.arc(r()*w,r()*h,r()*23,0,7);c.fill();}});
  const moon=new T.Mesh(new T.SphereGeometry(4.2,24,16),new T.MeshBasicMaterial({map:moonMap,toneMapped:false,fog:false}));moon.position.set(69,111,-193);scene.add(moon);
  // Fine rain/haze motes and rising steam have no bearing on trading activity.
  const count=550,positions=new Float32Array(count*3),speeds=[];
  for(let i=0;i<count;i++){positions[i*3]=(rand()-.5)*48;positions[i*3+1]=rand()*22;positions[i*3+2]=(rand()-.5)*220;speeds.push(.6+rand()*1.4);}
  const particlesGeometry=new T.BufferGeometry();particlesGeometry.setAttribute('position',new T.BufferAttribute(positions,3));
  const particles=new T.Points(particlesGeometry,new T.PointsMaterial({color:'#a7c3c4',size:.035,transparent:true,opacity:.35,depthWrite:false}));scene.add(particles);
  const steamTexture=canvasTexture(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#d9e4e477');g.addColorStop(.4,'#c4d6d633');g.addColorStop(1,'#d9e4e400');c.fillStyle=g;c.fillRect(0,0,64,64);});
  const steam=[];for(let i=0;i<18;i++){const sprite=new T.Sprite(new T.SpriteMaterial({map:steamTexture,transparent:true,opacity:.25,depthWrite:false}));sprite.position.set(i%2?7:-7,1,-40+(i%6)*24);sprite.scale.set(2,3,1);scene.add(sprite);steam.push(sprite);}
  // Street-facing neon circuits, optical scanners and elevated light rails are real geometry.
  for(const r of rooms){
    const accent=r.id==='vector'?m.pink:r.id==='bank'?m.amber:m.cyan;
    for(const side of [-1,1]){
      b.box(accent,side*11.65,4,12.57,.09,6.2,.07,r.root);
      for(let j=0;j<4;j++){
        const xx=side*(4.4+j*1.7),yy=1.2+(j%2)*.7;
        b.box(m.black,xx,yy+1,12.57,.65,2.5,.09,r.root);
        for(let k=0;k<6;k++)b.box(k%3?accent:m.amber,xx,yy+k*.34,12.64,.39,.065,.025,r.root);
      }
      b.box(accent,side*7.5,4.8,12.6,6.5,.08,.06,r.root);
      b.box(accent,side*7.5,.53,12.6,6.5,.06,.06,r.root);
      b.box(accent,side*2.35,2.5,12.6,.10,4.8,.09,r.root);
      // Split-chevron facade ribs, with pale ceramic backs and inset neon cores.
      for(let k=0;k<3;k++){
        const xx=side*(5+k*2.5),yy=17+k*3.1;
        b.box(m.steel,xx,yy,12.23,.55,8,.5,r.root,[0,0,side*.26]);
        b.box(accent,xx,yy,12.52,.13,7.6,.07,r.root,[0,0,side*.26]);
      }
    }
    sign(r.root,'NEURAL COMPUTE / '+r.id.toUpperCase(),0,11.6,13.3,15,1.4,{color:r.color,subtitle:'AUTONOMOUS SYSTEMS  ·  MERIDIAN NETWORK'});
    // Roof-mounted communications dish, nested orbital rings, and a suspended data conduit.
    for(let k=0;k<3;k++)b.torus(k===1?m.chrome:accent,6,17+k*.5,13.5,1.5-k*.22,r.root,[Math.PI/2,.3,0]);
    b.cylinder(m.steel,6,14.1,13.5,.12,4.6,r.root);
  }
  for(const zz of [-36,12,57,96]){
    for(const side of [-1,1]){
      const xx=side*13.7;
      b.box(m.dark,xx,3.3,zz,.45,6.6,.7);b.box(m.cyan,xx-side*.25,3.4,zz,.10,5.7,.17);
      b.torus(m.pink,xx-side*.3,6.9,zz,.58,null,[0,Math.PI/2,0]);
      b.box(m.steel,xx-side*.22,.53,zz,1,.4,1.1);
    }
  }
  for(const zz of [-46,34,76]){
    b.box(m.cyan,0,10.3,zz+.44,15,.13,.08);
    for(let x=-6;x<=6;x+=3)b.box(m.pink,x,9.9,zz+.44,.08,.7,.06);
  }
  // Vertical district advertisements with recognizable circuit emblems and bright trim.
  for(const [x,z,label,tint] of [[-14.4,21,'SYNTH / LIFE','#ff65ca'],[14.4,-18,'QUANT / CORE','#70f4ff'],[-14.4,-42,'MACHINE / UNION','#a38cff']]){
    const g=new T.Group();g.position.set(x,0,z);g.rotation.y=x>0?-Math.PI/2:Math.PI/2;scene.add(g);
    b.box(m.dark,0,13,0,4.5,8,.4,g);
    sign(g,label,0,15,.24,4.2,1.5,{color:tint,subtitle:'MERIDIAN 2089'});
    for(let k=0;k<3;k++)b.torus(k===1?m.white:m.pink,0,12.2,.24,1.3-k*.32,g,[0,0,k*.3]);
    b.box(m.cyan,0,9.4,.25,4,.12,.06,g);
    b.box(m.pink,-2.2,13,.25,.13,8,.06,g);b.box(m.cyan,2.2,13,.25,.13,8,.06,g);
  }
  // Elevated transport rails and luminous suspended fins lead the eye into the skyline.
  for(const side of [-1,1]){
    b.box(m.steel,side*7,16,-3,.6,.45,137);
    b.box(side>0?m.cyan:m.pink,side*7,15.73,-3,.15,.08,137);
    for(let z=-60;z<=60;z+=12)b.box(m.blue,side*7.05,16.7,z,.12,1.7,.12);
  }
  b.flush();
  const crowd=createCrowd(scene,m),traffic=createTraffic(scene,m),workerBatch=actorBatch(scene,workers);workerBatch.sync();
  const ambient=new T.HemisphereLight('#829cb9','#24343d',.7);scene.add(ambient);
  const sun=new T.DirectionalLight('#80b3ca',1.5);sun.position.set(-25,65,25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-65;sun.shadow.camera.right=65;sun.shadow.camera.top=65;sun.shadow.camera.bottom=-65;sun.shadow.camera.far=200;sun.shadow.normalBias=.035;sun.shadow.bias=-.0003;scene.add(sun);
  const fill=new T.DirectionalLight('#64a9be',1.4);fill.position.set(40,20,-30);scene.add(fill);
  const neonFill=new T.DirectionalLight('#d380b6',.6);neonFill.position.set(-40,12,22);scene.add(neonFill);
  const streetLights=[];for(const [x,z,color] of [[10,6,'#ecb174'],[-10,-8,'#77bdc3'],[-13,30,'#d08cb2']]){const light=new T.PointLight(color,45,26,2);light.position.set(x,4.5,z);scene.add(light);streetLights.push(light);}
  scene.fog=new T.FogExp2('#172c34',.0065);scene.background=new T.Color('#172c34');
  const shadowTexture=canvasTexture(128,128,c=>{const g=c.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,'#000000bb');g.addColorStop(.4,'#00000066');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(0,0,128,128);});
  function shadow(w,d){const mesh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));mesh.rotation.x=-Math.PI/2;scene.add(mesh);return mesh;}
  const playerShadow=shadow(1.5,1.5),crowdShadows=crowd.walkers.map(()=>shadow(1.3,1.3)),carShadows=traffic.cars.map(()=>shadow(3.5,6));
  function groundHeight(x,z){if(rooms.some(r=>{const p=r.root.worldToLocal(new T.Vector3(x,0,z));return Math.abs(p.x)<12&&Math.abs(p.z)<12;}))return .23;if(rooms.some(r=>{const p=r.root.worldToLocal(new T.Vector3(x,0,z));return Math.abs(p.x)<2.2&&p.z>=12&&p.z<13.4;}))return .23;if(Math.abs(x)>=8&&Math.abs(x)<=14)return .23;if(x>-35&&x<-17&&z>20&&z<40)return .3;return 0;}
  let timeOfDay='night';
  function setDay(value){timeOfDay=value;const day=value==='day';scene.background.set(day?'#97aeb5':'#172c34');scene.fog.color.copy(scene.background);scene.fog.density=day?.0045:.0065;ambient.intensity=day?2.5:.7;scene.environmentIntensity=day?1:.35;sun.intensity=day?3.4:1.5;sun.color.set(day?'#ffe5c3':'#80b3ca');fill.intensity=day?.7:1.4;neonFill.intensity=day?0:.6;streetLights.forEach(l=>l.intensity=day?8:45);moon.visible=!day;particles.material.opacity=day?.1:.35;for(let i=0;i<3;i++)m['facade'+i].emissiveIntensity=day?.08:.42;}
  function insideRoom(position){for(const r of rooms){const p=r.root.worldToLocal(new T.Vector3(position.x,0,position.z));if(Math.abs(p.x)<11.8&&Math.abs(p.z)<11.8)return r;}return null;}
  return {materials:m,solids,interactions,doors,screens,rooms,crowd,traffic,workers,setDay,insideRoom,groundHeight,ceilingHeight:(x,z)=>insideRoom({x,z})?7.1:Infinity,
    update(t,dt,player,animated=true){
      if(animated){crowd.update(t,dt);workers.forEach((p,i)=>p.animate(t+i,0,i<4));
        for(let i=0;i<count;i++){positions[i*3+1]-=speeds[i]*dt;if(positions[i*3+1]<.2)positions[i*3+1]=22;}particlesGeometry.attributes.position.needsUpdate=true;
        steam.forEach((p,i)=>{p.position.y=.5+((t*.35+i*.7)%4);p.material.opacity=(1-(p.position.y-.5)/4)*.24;p.scale.setScalar(1.7+p.position.y*.5);});}
      for(const door of doors){const point=door.root.worldToLocal(new T.Vector3(player.x,0,player.z));if(!door.open&&door.fraction>.1&&Math.abs(point.x)<2.6&&Math.abs(point.z-12)<1)door.open=true;door.fraction=T.MathUtils.damp(door.fraction,door.open?1:0,7,dt);door.panels.forEach((p,i)=>p.position.x=(i?1:-1)*(1.1+door.fraction*2.15));door.collider.enabled=door.fraction<.85;}
      traffic.sync(t);workerBatch.sync();
      const inside=insideRoom(player);labLight.intensity=inside?115:0;if(inside)labLight.position.copy(worldPoint(inside.root,0,5.8,-1));
      playerShadow.position.set(player.x,groundHeight(player.x,player.z)+.014,player.z);playerShadow.material.opacity=Math.max(.18,1-(player.y-groundHeight(player.x,player.z))*.25);
      crowdShadows.forEach((s,i)=>{const p=crowd.walkers[i].root.position;s.position.set(p.x,.242,p.z);});
      carShadows.forEach((s,i)=>{const car=traffic.cars[i];s.visible=!car.flying;s.position.set(car.root.position.x,.014,car.root.position.z);});
      return inside;
    }};
}
