import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {FXAAShader} from 'three/addons/shaders/FXAAShader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {buildWorld} from './world.js';
import {humanoid,actorBatch,createCar} from './characters.js';
import {createEating} from './eating.js';
import {createCombat} from './combat.js';
import {PlayerCar} from './driving.js';
import {GameState} from './game-state.js';
import {createGameUI} from './game-ui.js';
import {VENUES} from './venues.js';
import {loopPoint,LOOP_LENGTH} from './layout.js';
import {worldPoint} from './geometry.js';
import {CharacterPhysics} from './physics.js';
import {verifyMarkup,startupDiagnostic,graphicsRatio,CITY_VERSION} from './startup.js';
import {createDataUI} from './data-ui.js';
import {cameraObstruction,interactionAt} from './navigation.js';

const $=id=>document.getElementById(id),canvas=$('world');
const safeGraphics=new URLSearchParams(location.search).get('graphics')==='safe';
let renderer,startupStage='checking app files',startupFailed=false;
function showFailure(message,error){
  $('loading').hidden=false;if($('hud'))$('hud').hidden=true;
  $('loading-message').textContent=message;$('loading-message').style.maxWidth='480px';$('loading-message').style.fontSize='12px';$('loading-message').style.letterSpacing='0';$('enter-city').hidden=true;
  if($('startup-recovery'))$('startup-recovery').hidden=false;
  // Older copied HTML still gets readable diagnostics, even if it lacks the new error panel.
  if(error){const detail=startupDiagnostic(startupStage,error);if($('startup-detail')){$('startup-detail').textContent=detail;$('startup-diagnostics').hidden=false;}else $('loading-message').textContent+=' '+detail;}
}
function failStartup(error){startupFailed=true;console.error('City startup failed at '+startupStage,error);showFailure('The city stopped while '+startupStage+'. Read the details below. Your trading controls remain available in the classic dashboard.',error);}
try{
  verifyMarkup(document);startupStage='starting WebGL 2';
  renderer=new T.WebGLRenderer({canvas,antialias:!safeGraphics,powerPreference:safeGraphics?'default':'high-performance',alpha:false});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();startupFailed=true;showFailure('The graphics context was lost. Try reduced graphics below, or open the classic dashboard. This does not pause the trading engine.',new Error('WebGL context lost during '+startupStage));});
}catch(error){failStartup(error);}
if(renderer)start().catch(failStartup);

async function start(){
  $('load-progress').style.width='15%';
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,innerWidth/innerHeight,.12,650);
  startupStage='creating reflections';
  if(!safeGraphics){
    const pmrem=new T.PMREMGenerator(renderer),environment=new RoomEnvironment();
    try{scene.environment=pmrem.fromScene(environment,.05).texture;scene.environmentIntensity=.35;}
    finally{environment.dispose();pmrem.dispose();}
  }
  // Allow the loading interface to paint before creating the deterministic district.
  await new Promise(resolve=>requestAnimationFrame(resolve));
  startupStage='building the district';
  const world=buildWorld(scene);$('load-progress').style.width='55%';
  let storage;try{storage=localStorage;}catch{}
  const game=new GameState(storage),jacket=world.materials.jacket.clone();jacket.color.set(game.jacket);
  world.casino.bind(game);
  const player=humanoid(world.materials,{jacket});scene.add(player.root);player.root.position.set(-10,.23,33);
  const car=new PlayerCar(),carModel=createCar(world.materials,game.carColor,'hyper');carModel.root.visible=false;scene.add(carModel.root);const carBatch=actorBatch(scene,[carModel]);let carWheel=0,doorTimer=0,pose=null,punch=0;
  const physics=new CharacterPhysics(-10,world.groundHeight(-10,33),33),playerBatch=actorBatch(scene,[player]);let lastImpacts=0;
  const combat=createCombat(scene,player,world.materials,world.crowd,world.solids);world.services.bind(game,world.crowd);const eating=createEating(scene,player);const handLight=new T.PointLight('#f2e0cc',0,2.8,2);scene.add(handLight);for(const [id,color] of Object.entries(game.trafficPaint))world.traffic.repaint(id,color);
  let composer=null,bloom=null,edgeSmoothing=null;
  function createEffects(){
    if(composer||safeGraphics)return;
    composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
    bloom=new UnrealBloomPass(new T.Vector2(1,1),.22,.45,1.2);composer.addPass(bloom);composer.addPass(new OutputPass());
    edgeSmoothing=new ShaderPass(FXAAShader);composer.addPass(edgeSmoothing);
  }
  startupStage='loading trading displays';
  const data=createDataUI(world.screens);await data.init();$('load-progress').style.width='90%';
  let quality=safeGraphics?'low':readSetting('neon-city-quality','balanced'),started=false,yaw=0,pitch=.09,distance=7.2,night=true,current=null,inside=null;
  let animated=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=performance.now(),frames=0,frameTime=0,lastFPS=60,adaptiveDone=false,disposed=false;
  const keys=new Set(),stick={x:0,z:0},drag={active:false,x:0,y:0,pointer:null};let touchRun=false,waypoint=world.interactions.find(i=>i.id==='aegis'&&i.type==='door');
  let firstPerson=readSetting('neon-city-view','third')==='first',aiming=false,fireHeld=false;
  const minimap=$('minimap'),mc=minimap.getContext('2d');
  function setQuality(value,persist=true){
    quality=safeGraphics?'low':['high','balanced','low'].includes(value)?value:'balanced';
    renderer.setPixelRatio(graphicsRatio(quality,safeGraphics,innerWidth,innerHeight,devicePixelRatio||1));
    renderer.shadowMap.enabled=quality==='high';renderer.shadowMap.needsUpdate=true;
    if(quality!=='low')createEffects();if(bloom)bloom.strength=quality==='high'?.32:.2;
    $('quality').value=quality;resize();if(persist&&!safeGraphics)saveSetting('neon-city-quality',quality);
  }
  function resize(){
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
    renderer.setPixelRatio(graphicsRatio(quality,safeGraphics,innerWidth,innerHeight,devicePixelRatio||1));
    renderer.setSize(innerWidth,innerHeight,false);
    if(composer){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(innerWidth,innerHeight);edgeSmoothing.uniforms.resolution.value.set(1/(innerWidth*renderer.getPixelRatio()),1/(innerHeight*renderer.getPixelRatio()));}
  }
  startupStage='configuring graphics';setQuality(quality,false);addEventListener('resize',()=>{try{resize();}catch(error){failStartup(error);}});
  if(safeGraphics){$('quality').disabled=true;$('performance-note').hidden=false;$('performance-note').textContent='Reduced-graphics startup active. Open the normal city URL to restore effects.';}
  startupStage='connecting city controls';
  $('ambient-animation').checked=animated;
  const modalOpen=()=>!!document.querySelector('dialog[open]');
  function release(){aiming=false;fireHeld=false;keys.clear();stick.x=stick.z=0;drag.active=false;touchRun=false;physics.jumpBuffer=0;if(document.pointerLockElement===canvas)document.exitPointerLock();}
  function openDialog(id){release();$(id).showModal();}
  document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('close',()=>{keys.clear();canvas.focus({preventScroll:true});}));
  function toggleView(){firstPerson=!firstPerson;saveSetting('neon-city-view',firstPerson?'first':'third');$('view-toggle').textContent=firstPerson?'First person · C':'Third person · C';data.toast(firstPerson?'First person. Drag to look, or capture the mouse in Controls. Hold right mouse to aim.':'Third-person camera.');}
  $('view-toggle').textContent=firstPerson?'First person · C':'Third person · C';$('view-toggle').onclick=toggleView;
  $('open-help').onclick=()=>openDialog('help-dialog');$('open-map').onclick=()=>openDialog('map-dialog');
  $('quality').onchange=()=>{adaptiveDone=true;$('performance-note').hidden=true;setQuality($('quality').value);};
  $('ambient-animation').onchange=()=>{animated=$('ambient-animation').checked;};
  $('capture-mouse').onclick=async()=>{$('help-dialog').close();try{await canvas.requestPointerLock();}catch{data.toast('Mouse capture is unavailable. Drag the scene to look around.');}};
  $('day-toggle').onclick=()=>{night=!night;world.setDay(night?'night':'day');$('day-toggle').innerHTML=night?'☾ <span>Night</span>':'☀ <span>Day</span>';renderer.toneMappingExposure=night?1.15:1.0;};
  const directory=document.querySelector('#map-dialog .destinations');
  for(const v of VENUES){const existing=directory.querySelector(`[data-destination="${v.id}"]`);if(existing)existing.remove();const button=document.createElement('button');button.dataset.destination=v.id;button.textContent=v.name+' / '+v.kind+' →';directory.append(button);}
  function setWaypoint(id){waypoint=world.interactions.find(i=>i.id===id&&i.type==='door');if(!waypoint)return;$('objective-title').textContent='Destination: '+waypoint.name;$('objective-detail').textContent='Follow the map to the illuminated entrance.';$('map-dialog').close();data.toast('Waypoint set: '+waypoint.name);}
  document.querySelectorAll('[data-destination]').forEach(button=>button.onclick=()=>setWaypoint(button.dataset.destination));
  function place(p){physics.x=p.x;physics.z=p.z;physics.y=p.y??world.groundHeight(p.x,p.z);physics.vx=physics.vy=physics.vz=0;physics.grounded=true;physics.support=null;player.root.position.set(physics.x,physics.y,physics.z);}
  function stand(){if(eating.active){eating.stop();pose=pose?.previous||null;}if(pose?.type==='elevator'){const exit=world.elevators.exit();if(!exit)return;place(exit);pose=null;return;}if(pose?.type==='casino')world.casino.leave();if(pose?.seat){pose.seat.occupied=null;pose.seat.plate.visible=false;}if(pose?.returnTo)place(pose.returnTo);pose=null;}
  function sit(id,selected){stand();const s=selected||world.seats.filter(s=>s.venue===id&&!s.occupied).sort((a,b)=>a.position.distanceTo(player.root.position)-b.position.distanceTo(player.root.position))[0];if(!s||s.occupied)throw new Error('Every table is occupied. Try another table shortly.');s.occupied='player';const back=new T.Vector3(Math.sin(s.angle)*1.2,0,Math.cos(s.angle)*1.2).add(s.position);pose={type:'sit',seat:s,returnTo:back};place(s.position);player.root.rotation.y=s.angle;data.toast('Seated. Press E to order, or Space to stand.');}
  function drive(){
    if(!car.active)throw new Error('Summon your car from the phone first.');
    if(car.driving){const p=car.exit(world.solids,world.traffic.cars);place(p);doorTimer=1.1;data.toast('Parked. Press V beside the car to drive again.');return;}
    if(physics.knockdown>0||!physics.grounded)throw new Error('Wait until you are standing.');
    if(Math.hypot(physics.x-car.x,physics.z-car.z)>3.6)throw new Error('Walk to your summoned car first.');
    stand();car.driving=true;car.door=1;doorTimer=1;pose=null;yaw=car.angle;place({x:car.x,z:car.z,y:0});data.toast('WASD drive · SPACE brake · V park and get out.');
  }
  const gameUI=createGameUI(game,{world,car,release,paint(target,color){game.paint(target,color);if(target==='player'){carModel.paint.color.set(color);carBatch.refreshColors();}else world.traffic.repaint(target,color);},consume(uid){if(car.driving||physics.knockdown>0||!physics.grounded||eating.active||(pose&&pose.type!=='sit'))throw new Error('Stand or sit at a table before eating.');const item=game.eat(uid);pose?.seat?.setFood(item);pose={type:'eat',previous:pose};eating.start(item);return item;},toast:data.toast,seat:sit,stand,dance(id){stand();pose={type:'dance'};data.toast('Dancing. Space to stop.');},rest(id){stand();const r=world.rooms.find(r=>r.id===id);pose={type:'rest',returnTo:player.root.position.clone()};place(worldPoint(r.root,4,1.18,-3));player.root.rotation.y=r.angle;data.toast('Resting. Space to get up.');},equip(){jacket.color.set(game.jacket);playerBatch.refreshColors();},spawn(){if(inside)throw new Error('Step outside before summoning your car.');car.spawn({x:physics.x,z:physics.z,angle:player.root.rotation.y},world.solids,world.traffic.cars);carModel.root.visible=true;data.toast('Your car is waiting nearby. Walk beside it and press V.');},drive,waypoint:setWaypoint});
  $('open-phone').onclick=()=>gameUI.phone();
  function jumpOrStand(){if(car.driving)return;if(pose)stand();else physics.jump();}
  function interact(){if(modalOpen()||!started||car.driving||physics.knockdown>0||!physics.grounded)return;
    if(eating.active)return;
    if(pose?.seat){gameUI.open(pose.seat.venue);return;}if(!current)return;
    if(current.type==='door'){current.door.open=!current.door.open;data.toast(current.door.open?current.name+' entrance opening. Walk through the doorway.':'Door closing.');}
    else if(current.type==='moneybag'){if(world.services.collect(current.store))data.toast('180 fictional play credits collected.');}
    else if(current.type==='charge'){try{if(!car.active||Math.hypot(car.x-physics.x,car.z-physics.z)>20)throw new Error('Park your car beside this station first.');game.spend(20);car.charge=100;game.record('Charged vehicle · 20 PC');data.toast('Vehicle energy restored.');}catch(e){data.toast(e.message);}}
    else if(current.type==='elevator'){stand();pose={type:'elevator'};place(world.elevators.enter(current.lift,current.floor));player.root.rotation.y=current.lift.room.angle+Math.PI;release();data.toast('Up / Down select floor · E travel · Space exit when doors open');}
    else if(current.type==='apartment'){stand();pose={type:'rest',returnTo:player.root.position.clone()};place(current.bed);game.energy=100;}
    else if(current.type==='casino'){stand();pose={type:'casino',station:current.station,returnTo:player.root.position.clone()};world.casino.enter(current.station);place(current.station.seat);player.root.rotation.y=current.station.angle;release();data.toast('[ ] bet · arrows choose · E deal/spin · H hit / S stand / D double · Space leave');}
    else if(current.type==='venue')gameUI.open(current.id);
    else if(current.type==='seat'){try{sit(current.id,current.seat);}catch(e){data.toast(e.message);}}
    else{release();data.openTerminal(current.id);}
  }
  $('touch-jump').onclick=()=>{if(started&&!modalOpen())jumpOrStand();};
  $('touch-jump').onpointerdown=e=>{if(car.driving){e.preventDefault();keys.add('Space');$('touch-jump').setPointerCapture(e.pointerId);}};
  $('touch-jump').onpointerup=$('touch-jump').onpointercancel=()=>keys.delete('Space');
  $('interact-button').onclick=interact;$('touch-interact').onclick=interact;
  $('touch-run').onpointerdown=e=>{e.preventDefault();touchRun=true;$('touch-run').setPointerCapture(e.pointerId);};
  $('touch-run').onpointerup=$('touch-run').onpointercancel=()=>{touchRun=false;};
  addEventListener('keydown',event=>{
    if(pose?.type==='elevator'&&!modalOpen()){event.preventDefault();if(event.code==='Space'||event.code==='Escape')stand();else if(!event.repeat)world.elevators.key(event.code);return;}
    if(pose?.type==='casino'&&!modalOpen()){event.preventDefault();if(event.code==='Space'||event.code==='Escape')stand();else if(!event.repeat)world.casino.key(event.code);return;}
    if(event.code==='Escape'){release();return;}
    if(!started||modalOpen()||event.ctrlKey||event.metaKey||event.altKey)return;
    if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(event.code))event.preventDefault();
    if(!event.repeat&&event.code==='Space')jumpOrStand();
    if(!event.repeat&&event.code==='KeyC')toggleView();
    if(!event.repeat&&event.code==='KeyP')gameUI.phone();
    if(!event.repeat&&event.code==='KeyV'){try{drive();}catch(e){data.toast(e.message);}}
    if(!pose&&!car.driving){if(['Digit1','Digit2','Digit3'].includes(event.code)){combat.equip(Number(event.code.slice(-1)));data.toast(combat.weapon===3?'Fists equipped':'Left click shoot · Hold right mouse to aim · C first person · R reload');}if(event.code==='KeyR'&&!event.repeat)combat.reload();}
    if(!event.repeat&&event.code==='KeyF'&&!pose&&!car.driving&&physics.knockdown===0&&punch===0){punch=.4;world.crowd.strike(player.root.position,player.root.rotation.y);}
    if(!event.repeat&&event.code==='KeyE')interact();
    if(!event.repeat&&event.code==='KeyM')openDialog('map-dialog');
    if(!modalOpen())keys.add(event.code);
  });
  addEventListener('keyup',event=>keys.delete(event.code));addEventListener('blur',release);
  document.addEventListener('visibilitychange',()=>{release();last=performance.now();});
  canvas.addEventListener('pointerdown',event=>{if(!started||modalOpen())return;canvas.focus({preventScroll:true});if(event.button===0&&combat.weapon!==3&&!pose&&!car.driving){if(event.pointerType!=='mouse')combat.shoot(camera);return;}if(event.button===2&&combat.weapon!==3&&!pose&&!car.driving)aiming=true;drag.active=true;drag.x=event.clientX;drag.y=event.clientY;drag.pointer=event.pointerId;canvas.setPointerCapture(event.pointerId);});
  canvas.addEventListener('mousedown',event=>{if(!started||modalOpen()||pose||car.driving||combat.weapon===3||physics.knockdown>0)return;if(event.button===0){player.root.rotation.y=yaw;fireHeld=true;combat.shoot(camera);}if(event.button===2)aiming=true;});
  addEventListener('mouseup',event=>{if(event.button===0)fireHeld=false;if(event.button===2)aiming=false;});
  canvas.addEventListener('contextmenu',event=>event.preventDefault());
  addEventListener('pointerup',event=>{if(event.button===2||event.buttons===0)drag.active=false;if(event.button===2)aiming=false;if(event.button===0)fireHeld=false;});canvas.addEventListener('pointercancel',()=>{drag.active=false;aiming=false;fireHeld=false;});
  document.addEventListener('pointerlockchange',()=>{drag.active=false;if(document.pointerLockElement!==canvas){aiming=false;fireHeld=false;}});
  addEventListener('pointermove',event=>{if(!started||modalOpen())return;
    let dx=0,dy=0;if(document.pointerLockElement===canvas){dx=event.movementX;dy=event.movementY;}else if(drag.active&&event.pointerId===drag.pointer){dx=event.clientX-drag.x;dy=event.clientY-drag.y;drag.x=event.clientX;drag.y=event.clientY;}
    yaw-=dx*.003;pitch=T.MathUtils.clamp(pitch+dy*(aiming?.0012:.002),-1.25,1.25);
  });
  canvas.addEventListener('wheel',event=>{if(!started||modalOpen())return;event.preventDefault();distance=T.MathUtils.clamp(distance+event.deltaY*.004,2.6,10);},{passive:false});
  const pad=$('move-pad');let padPointer=null;
  function updatePad(event){const rect=pad.getBoundingClientRect(),dx=(event.clientX-rect.left-rect.width/2)/34,dz=(event.clientY-rect.top-rect.height/2)/34,len=Math.max(1,Math.hypot(dx,dz));stick.x=dx/len;stick.z=dz/len;$('stick').style.transform=`translate(${stick.x*30}px,${stick.z*30}px)`;}
  pad.onpointerdown=event=>{if(modalOpen())return;event.preventDefault();padPointer=event.pointerId;pad.setPointerCapture(event.pointerId);updatePad(event);};pad.onpointermove=event=>{if(event.pointerId===padPointer)updatePad(event);};
  pad.onpointerup=pad.onpointercancel=()=>{padPointer=null;stick.x=stick.z=0;$('stick').style.transform='';};
  function drawMap(){
    mc.clearRect(0,0,210,180);mc.fillStyle='#0b1b26';mc.fillRect(0,0,210,180);const px=player.root.position.x,pz=player.root.position.z,s=.56;
    const mx=x=>105+(x-96)*s,mz=z=>90+(z+9)*s;
    mc.strokeStyle='#526771';mc.lineWidth=9;mc.beginPath();for(let i=0;i<=160;i++){const p=loopPoint(i/160*LOOP_LENGTH);i?mc.lineTo(mx(p.x),mz(p.z)):mc.moveTo(mx(p.x),mz(p.z));}mc.stroke();
    world.rooms.forEach(r=>{mc.fillStyle=r.id===inside?.id?'#487276':'#233a46';mc.fillRect(mx(r.x-r.size/2),mz(r.z-r.size/2),r.size*s,r.size*s);mc.strokeStyle=r.color;mc.lineWidth=1;mc.strokeRect(mx(r.x-r.size/2),mz(r.z-r.size/2),r.size*s,r.size*s);});
    if(waypoint){mc.strokeStyle='#e9bd84';mc.setLineDash([3,4]);mc.beginPath();mc.moveTo(mx(px),mz(pz));mc.lineTo(mx(waypoint.x),mz(waypoint.z));mc.stroke();mc.setLineDash([]);mc.fillStyle='#edbd86';mc.beginPath();mc.arc(mx(waypoint.x),mz(waypoint.z),4,0,7);mc.fill();}
    if(car.active){mc.fillStyle='#8edcff';mc.fillRect(mx(car.x)-2,mz(car.z)-2,4,4);}
    mc.save();mc.translate(mx(px),mz(pz));mc.rotate(-yaw);mc.fillStyle='#fff';mc.beginPath();mc.moveTo(0,-5);mc.lineTo(3,4);mc.lineTo(0,2);mc.lineTo(-3,4);mc.closePath();mc.fill();mc.restore();
    $('coordinates').textContent=Math.round(px)+' / '+Math.round(pz);
  }
  const temp=new T.Vector3(),desiredCamera=new T.Vector3(),look=new T.Vector3();let movementSpeed=0,uiElapsed=0,renderCalls=0;
  function frame(now){
    if(disposed||startupFailed)return;requestAnimationFrame(frame);
    try{gameUI.update(inside?.id);if(document.hidden||(started&&modalOpen())){last=now;return;}
    const raw=(now-last)/1000,dt=Math.min(.1,Math.max(.001,raw));last=now;time+=dt;
    const canMove=started&&!modalOpen()&&!pose;
    if(canMove){if(keys.has('ArrowLeft'))yaw+=dt*1.7;if(keys.has('ArrowRight'))yaw-=dt*1.7;}
    let sx=canMove?Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+stick.x:0;
    let sz=canMove?Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))+stick.z:0;
    const len=Math.max(1,Math.hypot(sx,sz));sx/=len;sz/=len;
    const speed=(keys.has('ShiftLeft')||keys.has('ShiftRight')||touchRun)?5.5:2.8;
    const velocityX=(sx*Math.cos(yaw)+sz*Math.sin(yaw))*speed,velocityZ=(-sx*Math.sin(yaw)+sz*Math.cos(yaw))*speed;
    const old=player.root.position.clone();
    const vehicles=car.active?[...world.traffic.cars,car]:world.traffic.cars;
    function advanceVehicles(step){world.traffic.advance(step,animated,car.active?[car]:[]);car.step(step,{throttle:canMove?-sz:0,steer:canMove?-sx:0,brake:keys.has('Space')},world.solids,world.traffic.cars);world.crowd.contactCars(vehicles);}
    if(car.driving){let remain=dt;while(remain>1e-8){const step=Math.min(1/120,remain);advanceVehicles(step);remain-=step;}place({x:car.x,z:car.z,y:0});if(!drag.active&&!document.pointerLockElement){const diff=T.MathUtils.euclideanModulo(car.angle-yaw+Math.PI,Math.PI*2)-Math.PI;yaw+=diff*Math.min(1,dt*2);}}
    else if(pose){let remain=dt;while(remain>1e-8){const step=Math.min(1/120,remain);advanceVehicles(step);remain-=step;}}
    else physics.advance(dt,{x:velocityX,z:velocityZ},{solids:world.solids,vehicles,groundHeight:world.groundHeight,ceilingHeight:world.ceilingHeight,advanceTraffic:advanceVehicles});
    if(pose?.type==='elevator')place(world.elevators.position());
    player.root.position.set(physics.x,physics.y,physics.z);
    movementSpeed=Math.hypot(physics.x-old.x,physics.z-old.z)/dt;
    if(movementSpeed>.05&&!car.driving&&!pose&&physics.knockdown===0){const desired=Math.atan2(-(physics.x-old.x),-(physics.z-old.z));const difference=T.MathUtils.euclideanModulo(desired-player.root.rotation.y+Math.PI,Math.PI*2)-Math.PI;player.root.rotation.y+=difference*Math.min(1,dt*12);}
    if(!pose&&!car.driving&&(firstPerson||combat.weapon!==3))player.root.rotation.y=yaw;
    punch=Math.max(0,punch-dt);player.animate(time,physics.knockdown||pose||car.driving?0:movementSpeed,(pose?.type==='sit'||pose?.type==='casino'||pose?.previous?.type==='sit'),{airborne:!physics.grounded,fall:pose?.type==='rest'?1:physics.fall,dance:pose?.type==='dance',weapon:pose?3:combat.weapon,reload:combat.reloading,punch:punch>0?1-punch/.4:0});
    if(eating.update(dt)){pose=pose?.previous||null;}
    doorTimer=Math.max(0,doorTimer-dt);if(doorTimer===0)car.door=Math.max(0,car.door-dt*2);carWheel+=car.speed*dt/.35;carModel.root.visible=car.active;carModel.root.position.set(car.x,0,car.z);carModel.root.rotation.y=car.angle;carModel.animate(car.door,carWheel);carBatch.sync();
    if(physics.impacts>lastImpacts){lastImpacts=physics.impacts;data.toast('Vehicle impact — recovering. Time a running jump with SPACE to clear traffic.');}
    document.body.classList.toggle('casino-focus',pose?.type==='casino');
    inside=world.update(time,dt,player.root.position,animated);world.services.update(dt,player.root.position,pose||car.driving?3:combat.weapon,inside);
    current=interactionAt(player.root.position,world.interactions.filter(i=>i.type==='door'||i.type==='charge'||i.id===inside?.id||(i.type==='casino'&&inside?.id==='casino')));
    look.copy(player.root.position);look.y+=(car.driving?1.9:1.45)+(combat.weapon===3&&!firstPerson?Math.max(0,-pitch-.15)*7.5:0);
    desiredCamera.set(look.x+Math.sin(yaw)*distance*Math.cos(pitch),look.y+distance*Math.sin(pitch)+.65,look.z+Math.cos(yaw)*distance*Math.cos(pitch));
    // Below the canal road deck, keep the orbit inside the open canal volume.
    // Otherwise a wide orbit can emerge above the bank and look through solid ground.
    if(physics.y<-.5&&physics.x>=60&&physics.x<=84){desiredCamera.x=T.MathUtils.clamp(desiredCamera.x,60.4,83.6);desiredCamera.y=Math.min(desiredCamera.y,world.ceilingHeight(physics.x,physics.z,physics.y)-.4);}
    desiredCamera.y=Math.max(world.groundHeight(desiredCamera.x,desiredCamera.z,physics.y)+.45,desiredCamera.y);
    const fraction=cameraObstruction(look,desiredCamera,world.solids);
    temp.copy(look).lerp(desiredCamera,fraction);if(inside)temp.y=Math.min(temp.y,world.ceilingHeight(physics.x,physics.z,physics.y)-.65);if(camera.position.distanceTo(look)>25)camera.position.copy(temp);else camera.position.lerp(temp,1-Math.exp(-dt*14));
    // Re-test the smoothed position: interpolation around a building corner must not cross its wall.
    const safeFraction=cameraObstruction(look,camera.position,world.solids);if(safeFraction<1){temp.copy(look).lerp(camera.position,safeFraction);camera.position.copy(temp);}camera.lookAt(look);
    if(pose?.type==='casino'){const s=pose.station;camera.position.copy(worldPoint(s.group,0,s.kind==='slots'?2.9:4.8,s.kind==='slots'?6.3:5.3));look.copy(worldPoint(s.group,0,s.kind==='slots'?2.1:1.3,0));camera.lookAt(look);}
    const fpsView=firstPerson&&!car.driving&&pose?.type!=='casino'&&pose?.type!=='rest'&&physics.knockdown===0;
    const forward=new T.Vector3(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
    if(fpsView){camera.position.copy(player.root.position);camera.position.y+=1.68+player.body.position.y;look.copy(camera.position).add(forward);camera.lookAt(look);}
    else if(aiming&&!pose&&!car.driving){look.copy(player.root.position).add(new T.Vector3(0,1.55,0));desiredCamera.copy(look).addScaledVector(forward,-2.4).add(new T.Vector3(Math.cos(yaw)*.48,.12,-Math.sin(yaw)*.48));camera.position.copy(look).lerp(desiredCamera,cameraObstruction(look,desiredCamera,world.solids));camera.lookAt(look.clone().addScaledVector(forward,40));}
    const fov=aiming&&!pose&&!car.driving?44:fpsView?74:62;camera.fov+=(fov-camera.fov)*Math.min(1,dt*14);camera.updateProjectionMatrix();
    handLight.position.copy(camera.position).add(new T.Vector3(.2,.25,.1));handLight.intensity=fpsView?1.4:0;
    player.firstPerson=fpsView;combat.update(dt,camera.getWorldDirection(new T.Vector3()),!pose&&!car.driving&&physics.knockdown===0,aiming);
    if(fireHeld&&combat.weapon===1&&!pose&&!car.driving&&!modalOpen())combat.shoot(camera);
    document.body.classList.toggle('armed-view',combat.weapon!==3&&!pose&&!car.driving);document.body.classList.toggle('aiming',aiming);document.body.classList.toggle('hit-marker',combat.hit);
    // Hide the avatar only when a very close camera would clip through it.
    player.root.visible=pose?.type!=='casino'&&!car.driving&&(fpsView||camera.position.distanceTo(look)>.85);playerBatch.sync();
    renderer.info.autoReset=false;renderer.info.reset();if(quality==='low'||!composer)renderer.render(scene,camera);else composer.render();renderCalls=renderer.info.render.calls;
    frames++;frameTime+=raw;uiElapsed+=dt;
    if(frameTime>2){lastFPS=Math.round(frames/frameTime);frames=0;frameTime=0;
      if(!adaptiveDone&&started&&now>12000&&lastFPS<22&&quality!=='low'){setQuality('low',false);$('performance-note').hidden=false;adaptiveDone=true;}
    }
    if(uiElapsed>.14){uiElapsed=0;drawMap();$('location-name').textContent=inside?inside.name:'Meridian District';
      $('location-detail').textContent=inside?'INTERIOR · '+(inside.kind?inside.kind.toUpperCase():inside.id==='aegis'?'PAPER STRATEGY LAB':inside.id==='bank'?'CAPITAL RESERVE':'RESEARCH COMPARISON'):'STREET LEVEL · FREE ROAM';
      $('sector').textContent=inside?'AUTHORIZED ACCESS / '+inside.name.toUpperCase():'SECTOR 04 / FINANCIAL QUARTER';
      $('interaction').hidden=(!current&&!pose?.seat)||!started||car.driving||modalOpen()||physics.knockdown>0||!physics.grounded||eating.active;
      $('touch-jump').textContent=car.driving?'BRAKE':pose?'STAND':'JUMP';
      const motionLabel=car.driving?Math.round(Math.abs(car.speed)*3.6)+' KM/H · '+car.health+'% CONDITION · SPACE BRAKE':pose?.type==='elevator'?'LIFT · FLOOR '+world.elevators.active.selected+' · ↑↓ SELECT / E TRAVEL / SPACE EXIT':pose?pose.type.toUpperCase()+' / SPACE TO STAND':physics.knockdown>0?'IMPACT / GETTING UP':!physics.grounded?'AIRBORNE':physics.support?'ON VEHICLE':'SPACE / JUMP';if($('motion-state').textContent!==motionLabel)$('motion-state').textContent=motionLabel;$('motion-state').classList.toggle('impacted',physics.knockdown>0);
      if(current){$('interaction-title').textContent=current.type==='door'?(current.door.open?'Close ':'Enter ')+current.name:current.type==='venue'?'Visit '+current.name:['seat','casino','elevator','apartment','charge','moneybag'].includes(current.type)?current.name:'Inspect '+current.name+' terminal';$('interaction-detail').textContent=current.type==='door'?'SLIDING ENTRY / WALK THROUGH':current.type==='venue'?'MENU / ACTIVITIES / PLAY CREDITS':current.type==='casino'?'E SIT / PLAY ON THE TABLE':current.type==='elevator'?'E ENTER / ↑↓ FLOOR / E TRAVEL':current.type==='moneybag'?'E COLLECT / FICTIONAL CURRENCY':current.type==='charge'?'PARK NEARBY / E CHARGE':current.type==='seat'?'TAKE A SEAT / E TO ORDER':'SIGNALS / TRADES / CAPITAL';}
      if(waypoint){$('waypoint-distance').textContent=inside?.id===waypoint.id?'DESTINATION REACHED / '+waypoint.name.toUpperCase():Math.round(Math.hypot(waypoint.x-player.root.position.x,waypoint.z-player.root.position.z))+' M  /  '+waypoint.name.toUpperCase();
        $('objective-title').textContent=inside?'Inside '+inside.name+'.':'Destination: '+waypoint.name;
        $('objective-detail').textContent=inside?(inside.kind?'Press E to browse activities. P opens your phone.':'Approach the console. Press E to inspect signals, transactions and capital.'):'Follow the map to the illuminated entrance.';}
    }
    }catch(error){startupStage='rendering the city';failStartup(error);}
  }
  // Read-only diagnostics support reproducible browser acceptance checks; no trade or movement hooks.
  Object.defineProperty(window,'neonCity',{value:Object.freeze({snapshot:()=>({version:CITY_VERSION,view:firstPerson?'first':'third',aiming,eating:eating.snapshot(),paint:{player:game.carColor,traffic:{...game.trafficPaint}},combat:combat.snapshot(),services:world.services.snapshot(),casino:world.casino.snapshot(),elevator:world.elevators.snapshot(),game:gameUI.snapshot(),pose:pose?.type||null,car:{active:car.active,driving:car.driving,x:car.x,z:car.z,speed:car.speed,health:car.health,charge:car.charge,impacts:car.impacts},citizens:world.crowd.stats(),safeGraphics,postProcessing:!!composer,reflections:!!scene.environment,position:{x:player.root.position.x,y:player.root.position.y,z:player.root.position.z},physics:physics.snapshot(),robots:world.crowd.walkers.map(p=>({model:p.model,x:p.x,z:p.z,activity:p.activity,fallen:p.knock>0})),vehicles:world.traffic.cars.filter(c=>!c.flying).map(c=>({id:c.id,x:c.x,z:c.z,speed:Math.hypot(c.vx,c.vz),door:c.door})),camera:{x:camera.position.x,y:camera.position.y,z:camera.position.z},yaw,inside:inside?.id||null,interaction:current?.id||null,started,quality,fps:lastFPS,day:!night,doorStates:world.doors.map(d=>({id:d.id,open:d.open,passable:!d.collider.enabled})),data:data.state,renderCalls,geometries:renderer.info.memory.geometries,contextLost:renderer.getContext().isContextLost()})})});
  camera.position.set(-10,3.2,40.2);camera.lookAt(-10,1.7,33);world.crowd.update(0,0);world.traffic.update(0,0);requestAnimationFrame(frame);
  if(startupFailed)return;startupStage='rendering the city';
  $('load-progress').style.width='100%';$('loading-message').textContent='DISTRICT ONLINE / YOUR AGENTS ARE WAITING';$('enter-city').disabled=false;
  $('enter-city').onclick=()=>{started=true;$('loading').hidden=true;$('hud').hidden=false;canvas.focus({preventScroll:true});data.toast('WASD walk · E interact · P phone · V car · F punch. Drag to look; Space jumps or stands up.');};
  canvas.addEventListener('webglcontextlost',()=>{disposed=true;release();});
}
function readSetting(key,fallback){try{return localStorage.getItem(key)||fallback;}catch{return fallback;}}
function saveSetting(key,value){try{localStorage.setItem(key,value);}catch{/* Browser storage may be disabled. */}}
