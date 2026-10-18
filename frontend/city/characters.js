import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {box} from './geometry.js';
import {loopPoint,LOOP_LENGTH} from './layout.js';
const cylinder=new T.CylinderGeometry(1,1,1,14),sphere=new T.SphereGeometry(1,16,12);
const torso=new T.LatheGeometry([new T.Vector2(.155,0),new T.Vector2(.178,.04),new T.Vector2(.181,.15),new T.Vector2(.211,.32),new T.Vector2(.22,.40),new T.Vector2(.18,.46),new T.Vector2(.115,.49)],20);
const rounded=new RoundedBoxGeometry(1,1,1,3,.16),torus=new T.TorusGeometry(1,.12,6,24);
function part(parent,geometry,material,x,y,z,sx,sy,sz){const mesh=new T.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;parent.add(mesh);return mesh;}
function shell(parent,m,x,y,z,w,h,d){return part(parent,rounded,m,x,y,z,w,h,d);}
function joint(parent,x,y,z){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
function ring(parent,m,x,y,z,r){return part(parent,torus,m,x,y,z,r,r,r);}
function lens(parent,m,x,y,z,r=.06){part(parent,cylinder,m.black,x,y,z,r,.035,r).rotation.x=Math.PI/2;ring(parent,m.chrome,x,y,z-.025,r);part(parent,sphere,m.cyan,x,y,z-.038,r*.6,r*.6,.022);}

// All rigs face local -Z. Limbs pivot at the shoulder/hip, with +X flexion reaching forward.
export function humanoid(m,{robot=false,jacket=null,skin=null,hair=null,trousers=null,style=0,scale=1,variant=0}={}){
  if(robot)return operator(m,variant);
  m={...m,skin:skin||m.skin,black:hair||m.black,pants:trousers||m.pants};
  const root=new T.Group(),body=joint(root,0,0,0),coat=jacket||m.jacket;
  part(body,torso,coat,0,1.01,0,1,1,.68);
  part(body,sphere,coat,0,1.45,0,.235,.12,.145);
  part(body,sphere,m.pants,0,1.01,0,.20,.12,.145);
  part(body,cylinder,m.skin,0,1.57,0,.06,.14,.06);
  // Flush seams and a small collar replace the old protruding backpack and chest boxes.
  shell(body,m.black,0,1.50,.005,.22,.06,.19);
  shell(body,m.brass,.12,1.39,-.145,.035,.02,.008);
  const head=joint(body,0,1.73,0);
  part(head,sphere,m.skin,0,0,0,.127,.177,.125);
  part(head,sphere,m.black,0,.07,.025,.132,.125,.119);
  part(head,sphere,m.skin,0,-.016,-.122,.027,.035,.028);
  for(const x of [-.05,.05])part(head,sphere,m.black,x,.027,-.116,.016,.008,.009);
  for(const x of [-.126,.126])part(head,sphere,m.skin,x,-.006,0,.022,.038,.024);
  if(style===1){part(body,torso,coat,0,.80,.01,1.06,.7,.75);}
  if(style===2){shell(body,m.brass,-.17,1.35,-.15,.025,.25,.02);shell(body,m.brass,.17,1.35,-.15,.025,.25,.02);}
  const arms=[],legs=[];
  for(const side of [-1,1]){
    const arm=joint(body,side*.255,1.43,0);
    part(arm,sphere,coat,0,-.035,0,.09,.105,.09);
    part(arm,cylinder,coat,0,-.18,0,.073,.29,.073);
    const elbow=joint(arm,0,-.33,0);
    part(elbow,sphere,coat,0,0,0,.072,.072,.072);
    part(elbow,cylinder,coat,0,-.13,0,.059,.25,.059);
    part(elbow,sphere,m.skin,0,-.29,0,.052,.083,.045);
    arms.push({pivot:arm,elbow});
    const leg=joint(body,side*.108,.99,0);
    part(leg,cylinder,m.pants,0,-.20,0,.089,.39,.09);
    const knee=joint(leg,0,-.41,0);
    part(knee,sphere,m.pants,0,0,0,.085,.085,.085);
    part(knee,cylinder,m.pants,0,-.20,0,.07,.39,.075);
    shell(knee,m.rubber,0,-.505,-.038,.16,.145,.27);
    legs.push({pivot:leg,knee});
  }
  root.scale.setScalar(scale);
  function animate(time,speed=0,seated=false,pose={}){
    const a=Math.min(1,speed/3.6),phase=time*(speed>4?12:8),fall=pose.fall||0;
    body.position.y=fall*.24+(seated?-.2:Math.abs(Math.sin(phase))*a*.025)*(1-fall);
    body.rotation.x=-fall*Math.PI/2;
    legs.forEach((leg,i)=>{leg.pivot.rotation.x=seated?1.4:pose.airborne?.35+ i*.24:Math.sin(phase+i*Math.PI)*.55*a;leg.knee.rotation.x=seated?-1.4:pose.airborne?-.65:-Math.max(0,Math.sin(phase+i*Math.PI))*.7*a;});
    arms.forEach((arm,i)=>{arm.pivot.rotation.x=seated?1.12:-Math.sin(phase+i*Math.PI)*.45*a;arm.pivot.rotation.z=(i?-.08:.08)*(1+fall*7+(pose.airborne?3:0));arm.elbow.rotation.x=seated?.43:.12+fall*.5;});
    head.rotation.y=Math.sin(time*.6)*.025;
    if(pose.dance){body.rotation.z=Math.sin(time*4)*.13;body.position.y+=Math.abs(Math.sin(time*5))*.08;arms.forEach((a,i)=>{a.pivot.rotation.x=.7+Math.sin(time*4+i)*.8;a.pivot.rotation.z=(i?-1:1)*(.6+Math.sin(time*3)*.35);});legs.forEach((l,i)=>l.pivot.rotation.x=Math.sin(time*4+i*Math.PI)*.3);}else body.rotation.z=0;
    if(pose.punch){arms[1].pivot.rotation.x=1.7*Math.sin(pose.punch*Math.PI);arms[1].elbow.rotation.x=.1;body.rotation.y=-Math.sin(pose.punch*Math.PI)*.23;}else body.rotation.y=0;
  }
  return {root,animate,head,body,arms,legs,model:'human'};
}

// A purpose-built analyst: split cranial shell, optical array, exposed spinal bus and real fingers.
export function operator(m,variant=0){
  const root=new T.Group(),body=joint(root,0,0,0),accent=[m.cyan,m.amber,m.pink,m.blue][variant%4],armor=m.ceramic||m.chrome;
  part(body,cylinder,m.black,0,1.22,0,.13,.49,.10);
  for(const side of [-1,1]){
    shell(body,armor,side*.12,1.31,0,.20,.39,.23).rotation.z=-side*.12;
    for(let i=0;i<4;i++)shell(body,m.brass,side*.12,1.08+i*.07,.135,.16,.022,.035);
    shell(body,accent,side*.12,1.38,-.125,.08,.02,.015);
  }
  ring(body,accent,0,1.23,-.14,.073);
  shell(body,m.steel,0,1.0,0,.32,.12,.25);
  part(body,cylinder,m.chrome,0,1.57,0,.048,.20,.048);
  const head=joint(body,0,1.77,-.015);
  // Different sensor architectures per desk, with a visible processing stack at the rear.
  if(variant%2===0){shell(head,armor,0,0,0,.34,.26,.25);shell(head,m.black,0,-.01,-.136,.29,.16,.035);}
  else{part(head,sphere,m.steel,0,0,0,.18,.17,.14);shell(head,m.black,0,-.015,-.13,.29,.12,.06);}
  lens(head,{...m,cyan:accent},-.085,.015,-.16,.045);lens(head,m,.07,.015,-.16,.061);
  for(let i=0;i<4;i++)shell(head,m.brass,0,-.09+i*.055,.14,.22,.016,.045);
  part(head,cylinder,m.chrome,.19,.14,.045,.014,.24,.014);part(head,sphere,accent,.19,.27,.045,.025,.025,.025);
  shell(head,m.chrome,0,-.14,-.055,.16,.045,.16);
  const arms=[],legs=[],fingers=[];
  for(const side of [-1,1]){
    const arm=joint(body,side*.27,1.43,0);
    part(arm,sphere,m.black,0,0,0,.095,.095,.095);shell(arm,m.steel,side*.022,-.055,0,.16,.14,.19);
    for(const offset of [-.04,.04])part(arm,cylinder,m.chrome,offset,-.19,0,.026,.28,.026);
    const elbow=joint(arm,0,-.34,0);part(elbow,cylinder,m.brass,0,0,0,.071,.14,.071).rotation.z=Math.PI/2;
    shell(elbow,armor,0,-.16,0,.12,.27,.105);shell(elbow,accent,0,-.15,-.057,.036,.13,.012);
    const hand=joint(elbow,0,-.32,0);shell(hand,m.dark,0,-.025,-.015,.125,.09,.085);
    for(let k=0;k<4;k++){const f=joint(hand,-.046+k*.03,-.06,-.014);shell(f,m.chrome,0,-.032,0,.021,.065,.024);shell(f,m.brass,0,-.071,-.009,.019,.03,.021);fingers.push(f);}
    arms.push({pivot:arm,elbow,hand});
    const leg=joint(body,side*.11,.99,0);part(leg,sphere,m.black,0,0,0,.08,.08,.08);shell(leg,m.steel,0,-.21,0,.15,.34,.16);
    const knee=joint(leg,0,-.43,0);part(knee,sphere,m.brass,0,0,0,.085,.085,.085);
    for(const offset of [-.04,.04])part(knee,cylinder,m.chrome,offset,-.29,0,.026,.51,.026);
    shell(knee,m.dark,0,-.64,-.055,.18,.13,.30);legs.push({pivot:leg,knee});
  }
  function animate(time,speed=0,seated=true){
    body.position.y=seated?-.20:.15;
    legs.forEach((leg,i)=>{leg.pivot.rotation.x=seated?1.4:Math.sin(time*5+i*Math.PI)*.35;leg.knee.rotation.x=seated?-1.4:-.1;});
    arms.forEach((a,i)=>{a.pivot.rotation.x=seated?1.25+Math.sin(time*5+i)*.018:0;a.pivot.rotation.z=i?-.05:.05;a.elbow.rotation.x=seated?.30+Math.sin(time*7+i)*.025:0;});
    fingers.forEach((f,i)=>f.rotation.x=Math.sin(time*12+i*1.7)*.22);
    head.rotation.y=Math.sin(time*.4+variant)*.16;head.rotation.x=seated?.10:0;
  }
  animate(0);
  return {root,animate,head,body,arms,legs,fingers,model:'analyst-'+variant};
}

export function streetRobot(m,kind='hover'){
  const root=new T.Group(),body=joint(root,0,0,0),limbs=[],rotors=[];
  let animate;
  if(kind==='hover'){
    // Parcel drone: compact square body, corner turbines and dangling articulated grippers.
    shell(body,m.tan,0,1.05,0,.95,.56,.72);shell(body,m.black,0,1.1,-.37,.75,.27,.04);
    lens(body,m,-.24,1.12,-.4,.08);shell(body,m.amber,.16,1.1,-.4,.29,.08,.025);
    for(const x of [-.59,.59])for(const z of [-.29,.29]){
      const g=joint(body,x,.95,z);const r=ring(g,m.steel,0,0,0,.17);r.rotation.x=Math.PI/2;
      part(g,cylinder,m.cyan,0,-.025,0,.115,.045,.115);const blade=shell(g,m.black,0,.035,0,.29,.025,.045);rotors.push(blade);
    }
    for(const x of [-.22,.22]){part(body,cylinder,m.chrome,x,.62,0,.035,.28,.035);shell(body,m.steel,x,.47,-.08,.10,.1,.25);}
    for(let i=0;i<3;i++)shell(body,m.dark,0,1.35,-.2+i*.2,.7,.025,.08);
    animate=t=>{body.position.y=Math.sin(t*2.4)*.09;body.rotation.z=Math.sin(t*1.6)*.045;rotors.forEach(r=>r.rotation.y=t*18);};
  }else if(kind==='heavy'){
    // Freight loader: asymmetric armour, broad gait, hydraulic knees and an exposed power cage.
    shell(body,m.dark,0,1.97,0,1.12,.84,.6);shell(body,m.tan,-.3,2.05,-.27,.42,.6,.18);
    ring(body,m.amber,.22,2.02,-.34,.19);part(body,cylinder,m.black,.22,2.02,-.32,.14,.08,.14).rotation.x=Math.PI/2;
    shell(body,m.steel,0,2.61,0,.48,.35,.42);shell(body,m.black,0,2.61,-.23,.4,.18,.04);
    for(const x of [-.1,0,.1])lens(body,{...m,cyan:m.amber},x,2.62,-.25,.032);
    for(const side of [-1,1]){
      shell(body,m.brass,side*.71,2.18,0,.38,.40,.60);
      const arm=joint(body,side*.74,2.05,0);part(arm,cylinder,m.chrome,0,-.24,0,.09,.45,.09);shell(arm,m.steel,0,-.61,0,.30,.40,.35);shell(arm,m.dark,0,-.89,-.035,.35,.22,.39);limbs.push(arm);
      const leg=joint(body,side*.33,1.58,0);shell(leg,m.steel,0,-.34,0,.37,.58,.4);part(leg,cylinder,m.brass,0,-.65,0,.19,.39,.19).rotation.z=Math.PI/2;
      const shin=joint(leg,0,-.69,0);shell(shin,m.tan,0,-.32,0,.32,.55,.34);shell(shin,m.dark,0,-.76,-.12,.47,.23,.65);limbs.push(leg);
      for(const z of [-.13,.13])part(shin,cylinder,m.chrome,side*.18,-.28,z,.025,.5,.025);
    }
    for(let i=0;i<4;i++)shell(body,m.brass,-.32+i*.21,2,.37,.055,.70,.12);
    for(const side of [-1,1])for(let i=0;i<3;i++)shell(body,m.amber,side*.72,2.2+i*.045,-.31,.23,.018,.015);
    for(let i=0;i<5;i++)shell(body,m.chrome,-.3,1.91+i*.07,-.37,.25,.021,.018);
    animate=(t,speed)=>{body.position.y=Math.abs(Math.sin(t*2.4))*.025;limbs.forEach((a,i)=>a.rotation.x=Math.sin(t*2.4+(i<2?0:Math.PI))*(i%2?.19:.12)*Math.min(1,speed));};
  }else if(kind==='surveyor'){
    // Needle-limbed surveyor: tall binocular mast, narrow chassis, fine antennae and scanning dish.
    part(body,cylinder,m.brass,0,1.95,0,.075,.85,.075);shell(body,m.steel,0,2.18,0,.30,.38,.24);
    const head=joint(body,0,2.75,0);shell(head,m.dark,0,0,0,.53,.18,.25);
    lens(head,m,-.19,0,-.14,.078);lens(head,{...m,cyan:m.pink},.19,0,-.14,.078);
    for(const x of [-.25,.25]){part(head,cylinder,m.chrome,x,.27,.02,.011,.46,.011);part(head,sphere,m.pink,x,.52,.02,.023,.023,.023);}
    for(const side of [-1,1]){
      const leg=joint(body,side*.12,1.68,0);part(leg,cylinder,m.chrome,0,-.37,0,.038,.72,.038);part(leg,sphere,m.brass,0,-.76,0,.07,.07,.07);
      part(leg,cylinder,m.steel,0,-1.14,.04,.046,.72,.046);shell(leg,m.dark,0,-1.61,-.07,.20,.12,.36);limbs.push(leg);
      const arm=joint(body,side*.22,2.27,0);part(arm,cylinder,m.chrome,0,-.44,0,.024,.83,.024);part(arm,sphere,m.brass,0,-.88,0,.05,.05,.05);part(arm,cylinder,m.steel,0,-1.10,-.04,.025,.42,.025);limbs.push(arm);
    }
    ring(body,m.cyan,0,2.18,-.14,.07);
    animate=(t,speed)=>{limbs.forEach((a,i)=>a.rotation.x=Math.sin(t*3.2+(i<2?0:Math.PI))*(i%2?.1:.19)*Math.min(1,speed));head.rotation.y=Math.sin(t*.8)*.6;};
  }else if(kind==='disc'){
    // Monowheel courier: an upright rolling disc with a stabilised central optic, not a scaled humanoid.
    const wheel=joint(body,0,.47,0);part(wheel,cylinder,m.rubber,0,0,0,.46,.24,.46).rotation.z=Math.PI/2;
    for(const side of [-1,1]){
      const rim=ring(wheel,m.blue,side*.135,0,0,.36);rim.rotation.y=Math.PI/2;
      for(let i=0;i<8;i++){const a=i*Math.PI/4;shell(wheel,m.chrome,side*.15,Math.cos(a)*.27,Math.sin(a)*.27,.035,.06,.09).rotation.x=-a;}
    }
    shell(body,m.steel,0,.54,-.34,.25,.29,.20);lens(body,m,0,.58,-.46,.075);
    part(body,cylinder,m.chrome,0,.92,.03,.016,.32,.016);part(body,sphere,m.amber,0,1.1,.03,.045,.045,.045);
    animate=(t,speed)=>{wheel.rotation.x=-t*speed/.46;body.rotation.z=Math.sin(t*2)*.035;};
  }else if(kind==='petal'){
    // A small feminine service robot: petal antennae, soft pink shell and expressive optics.
    const pink=m.pinkPaint||m.tan;
    part(body,sphere,pink,0,.84,0,.25,.28,.18);shell(body,m.ceramic||m.chrome,0,.68,-.025,.32,.13,.25);
    const head=joint(body,0,1.23,0);part(head,sphere,pink,0,0,0,.25,.22,.21);shell(head,m.black,0,-.01,-.19,.34,.19,.045);
    for(const side of [-1,1]){lens(head,m,side*.085,.025,-.225,.042);part(head,sphere,m.pink,side*.145,-.06,-.23,.035,.018,.01);part(head,sphere,pink,side*.25,.12,.01,.10,.13,.08);
      const arm=joint(body,side*.28,.95,0);part(arm,cylinder,m.ceramic||m.chrome,0,-.14,0,.045,.27,.045);part(arm,sphere,pink,0,-.30,0,.07,.07,.065);limbs.push(arm);
      const leg=joint(body,side*.11,.65,0);part(leg,cylinder,m.chrome,0,-.24,0,.045,.45,.045);shell(leg,pink,0,-.55,-.055,.15,.15,.25);limbs.push(leg);
    }
    shell(body,m.pink,0,.88,-.18,.07,.07,.018).rotation.z=Math.PI/4;
    animate=(t,speed)=>{limbs.forEach((l,i)=>l.rotation.x=Math.sin(t*5+(i<2?0:Math.PI))*.23*Math.min(1,speed));head.rotation.z=Math.sin(t*.8)*.06;};
  }else if(kind==='orb'){
    part(body,sphere,m.ceramic||m.chrome,0,1.35,0,.4,.4,.4);lens(body,m,0,1.35,-.39,.12);
    const halo=ring(body,m.amber,0,1.35,0,.65);halo.rotation.x=Math.PI/2;rotors.push(halo);
    for(const x of [-.35,.35])part(body,cylinder,m.chrome,x,.9,0,.025,.5,.025);
    animate=t=>{body.position.y=Math.sin(t*2)*.13;rotors[0].rotation.z=t*.5;};
  }else if(kind==='crab'){
    shell(body,m.steel,0,.54,0,.68,.3,.85);shell(body,m.amber,0,.56,-.45,.35,.08,.03);
    for(const side of [-1,1])for(let i=0;i<3;i++){const leg=joint(body,side*.31,.5,-.3+i*.3);part(leg,cylinder,m.brass,side*.15,-.11,0,.025,.39,.025).rotation.z=-side*.8;part(leg,cylinder,m.chrome,side*.29,-.32,0,.025,.30,.025);limbs.push(leg);}
    animate=t=>limbs.forEach((l,i)=>l.rotation.y=Math.sin(t*7+i)*.25);
  }else if(kind==='hound'){
    shell(body,m.tan,0,.85,0,.5,.4,.9);const head=joint(body,0,1.05,-.52);shell(head,m.dark,0,0,0,.36,.27,.35);lens(head,m,-.09,.03,-.19,.04);lens(head,m,.09,.03,-.19,.04);
    for(const x of [-.24,.24])for(const z of [-.33,.33]){const leg=joint(body,x,.75,z);part(leg,cylinder,m.chrome,0,-.28,0,.035,.52,.035);shell(leg,m.dark,0,-.67,-.04,.13,.13,.21);limbs.push(leg);}
    part(body,cylinder,m.amber,0,1.02,.57,.025,.4,.025).rotation.x=.7;
    animate=t=>{limbs.forEach((l,i)=>l.rotation.x=Math.sin(t*5+i*Math.PI*.7)*.3);head.rotation.y=Math.sin(t)*.25;};
  }else throw new Error('Unknown street robot: '+kind);
  animate(0,0);return {root,body,animate,model:kind};
}

// Batch articulated actors while keeping their independent transforms and original material colours.
export function actorBatch(scene,actors){
  const batches=new Map();
  for(const actor of actors)actor.root.traverse(mesh=>{
    if(!mesh.isMesh)return;const m=mesh.material;
    const key=[mesh.geometry.uuid,m.map?.uuid,m.metalness,m.roughness,m.emissive?.getHex(),m.emissiveIntensity,m.transparent,m.opacity,m.toneMapped].join('/');
    if(!batches.has(key))batches.set(key,{source:mesh,objects:[]});
    batches.get(key).objects.push({mesh,actor});mesh.visible=false;
  });
  const hidden=new T.Matrix4().makeScale(0,0,0);
  for(const b of batches.values()){
    const material=b.source.material.clone();material.color.set('#ffffff');
    b.mesh=new T.InstancedMesh(b.source.geometry,material,b.objects.length);b.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);b.mesh.frustumCulled=false;b.mesh.castShadow=!material.emissive?.getHex();b.mesh.receiveShadow=true;
    b.objects.forEach(({mesh},i)=>b.mesh.setColorAt(i,mesh.material.color));scene.add(b.mesh);
  }
  return {refreshColors(){for(const b of batches.values()){b.objects.forEach(({mesh},i)=>b.mesh.setColorAt(i,mesh.material.color));b.mesh.instanceColor.needsUpdate=true;}},sync(){actors.forEach(a=>a.root.updateWorldMatrix(true,true));for(const b of batches.values()){b.objects.forEach(({mesh,actor},i)=>b.mesh.setMatrixAt(i,actor.root.visible?mesh.matrixWorld:hidden));b.mesh.instanceMatrix.needsUpdate=true;}}};
}

export function createCrowd(scene,m){
  const walkers=[],species=['hover','heavy','surveyor','disc'];
  for(let i=0;i<16;i++){
    let person;
    if(i%4===0){const coat=m.jacket.clone();coat.color.set(['#656d93','#b07f64','#477f83','#9a677b'][i/4]);person=humanoid(m,{jacket:coat});}
    else person=streetRobot(m,species[(i+Math.floor(i/4))%4]);
    const direction=i%2?1:-1,lane=(i%2?-1:1)*(10+(i%3)*1.1);
    const speed=person.model==='heavy'?.48:person.model==='disc'?1.6:person.model==='hover'?1.2:.85;
    person.root.position.set(lane,.23,-88+i*12);person.root.rotation.y=direction>0?Math.PI:0;
    walkers.push({...person,lane,direction,speed,index:i});
  }
  const batch=actorBatch(scene,walkers);
  return {walkers,update(t,dt){for(const p of walkers){p.root.position.z+=p.direction*p.speed*dt;if(p.root.position.z>105)p.root.position.z=-105;if(p.root.position.z<-105)p.root.position.z=105;p.animate(t+p.index,p.speed); }batch.sync();}};
}
export function createCar(m,color='#477d91'){
 const root=new T.Group(),paint=m.steel.clone();paint.color.set(color);const doors=[];
 shell(root,paint,0,.55,0,1.93,.55,4.25);shell(root,m.black,0,.34,0,1.98,.20,4.05);
 shell(root,paint,0,1.45,0,1.75,.12,2.5);
 for(const x of [-.79,.79])for(const z of [-1.16,1.16])shell(root,paint,x,1.12,z,.09,.60,.10);
 for(const z of [-1.22,1.22])box(root,m.glass,0,1.17,z,1.48,.42,.045);
 for(const side of [-1,1]){const d=joint(root,side*.91,.82,-.9);shell(d,paint,0,0,.85,.08,.36,1.8);box(d,m.glass,0,.34,.85,.045,.34,1.70);shell(d,m.chrome,side*.06,.10,1.25,.05,.055,.25);doors.push(d);}
 for(const x of [-.38,.38]){shell(root,m.rubber,x,.79,.1,.54,.18,.75);shell(root,m.rubber,x,1.04,.43,.54,.56,.12);}
 shell(root,m.dark,0,1.02,-.83,1.5,.18,.34);ring(root,m.chrome,-.38,1.1,-.64,.17).rotation.x=-.5;
 for(const x of [-.7,.7]){box(root,m.white,x,.68,-2.14,.45,.09,.04);box(root,m.redLight,x,.68,2.14,.42,.08,.04);}
 const wheels=[];for(const x of [-1,1])for(const z of [-1.3,1.3]){const w=joint(root,x,.35,z);part(w,cylinder,m.rubber,0,0,0,.35,.18,.35).rotation.z=Math.PI/2;const rim=ring(w,m.chrome,x*.1,0,0,.22);rim.rotation.y=Math.PI/2;wheels.push(w);}
 box(root,m.cyan,0,.31,0,1.3,.035,3.1);
 return {root,doors,wheels,paint,animate(open=0,wheel=0){doors.forEach((d,i)=>d.rotation.y=(i?1:-1)*open*1.1);wheels.forEach(w=>w.rotation.x=wheel);}};
}
export function createTraffic(scene,m){
 const cars=[];
 for(let i=0;i<10;i++){
  const model=createCar(m,['#36596c','#806549','#71475f','#36786f','#6b7193'][i%5]),direction=i%2?1:-1,s=i*LOOP_LENGTH/10;
  const p=loopPoint(s,direction*3.2);cars.push({...model,id:'car-'+i,direction,s,x:p.x,z:p.z,previousX:p.x,previousZ:p.z,angle:Math.atan2(-p.tx*direction,-p.tz*direction),speed:7+i%3,halfWidth:1.07,halfLength:2.16,roof:1.51,cabinHalfLength:1.28,hoodHeight:1,vx:0,vz:0,flying:false,stopTimer:0,door:0,dropCount:0,stopS:(s+direction*(30+i%3*20)+LOOP_LENGTH)%LOOP_LENGTH,nextStop:true,wheel:0});
 }
 const batch=actorBatch(scene,cars);let dropOff=()=>{};
 function advance(dt,moving=true,obstacles=[]){for(const c of cars){c.previousX=c.x;c.previousZ=c.z;let speed=moving?c.speed:0;
  const ahead=((c.stopS-c.s)*c.direction%LOOP_LENGTH+LOOP_LENGTH)%LOOP_LENGTH;
  if(c.nextStop&&ahead<18)speed*=Math.max(.15,ahead/18);
  if(c.nextStop&&ahead<.7){c.stopTimer=5;c.nextStop=false;}
  if(c.stopTimer>0&&moving){c.stopTimer-=dt;speed=0;c.door=Math.min(1,c.door+dt*2);if(c.stopTimer<3.8&&c.dropCount===0){const q=loopPoint(c.s,c.direction*10.7);dropOff({...q,start:{x:c.x+Math.cos(c.angle)*1.7,z:c.z-Math.sin(c.angle)*1.7}},c);c.dropCount=1;}if(c.stopTimer<.8)c.door=Math.max(0,c.door-dt*4);if(c.stopTimer<=0){c.door=0;c.stopS=(c.stopS+c.direction*LOOP_LENGTH/4+LOOP_LENGTH)%LOOP_LENGTH;c.nextStop=true;c.dropCount=0;}}
  if(c.stopTimer<=0){for(const other of [...cars,...obstacles]){if(other===c||other.flying||other.active===false)continue;const dx=other.x-c.x,dz=other.z-c.z,forward=-Math.sin(c.angle)*dx-Math.cos(c.angle)*dz,side=Math.abs(Math.cos(c.angle)*dx-Math.sin(c.angle)*dz);if(forward>0&&forward<8&&side<2.3)speed=Math.min(speed,Math.max(0,(forward-5)*1.2));}}
  c.s=(c.s+c.direction*speed*dt+LOOP_LENGTH)%LOOP_LENGTH;
  const pull=c.stopTimer>0?1:c.nextStop&&ahead<18?Math.max(0,1-ahead/18):Math.max(0,(c.door));c.lane=(c.lane??3.2)+(3.2+pull*2.5-(c.lane??3.2))*Math.min(1,dt*3);
  const p=loopPoint(c.s,c.direction*c.lane);c.x=p.x;c.z=p.z;c.angle=Math.atan2(-p.tx*c.direction,-p.tz*c.direction);c.vx=dt>0?(c.x-c.previousX)/dt:0;c.vz=dt>0?(c.z-c.previousZ)/dt:0;c.wheel+=speed*dt/.35;
 }}
 function sync(){cars.forEach(c=>{c.root.position.set(c.x,0,c.z);c.root.rotation.y=c.angle;c.animate(c.door,c.wheel);});batch.sync();}
 return {cars,advance,sync,setDropOff(fn){dropOff=fn;},update(t,dt){advance(dt);sync();}};
}
