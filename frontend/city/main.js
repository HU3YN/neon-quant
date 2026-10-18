import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {FXAAShader} from 'three/addons/shaders/FXAAShader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {buildWorld} from './world.js';
import {humanoid,actorBatch} from './characters.js';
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
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,innerWidth/innerHeight,.12,420);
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
  const player=humanoid(world.materials);scene.add(player.root);player.root.position.set(0,0,33);
  const physics=new CharacterPhysics(0,world.groundHeight(0,33),33),playerBatch=actorBatch(scene,[player]);let lastImpacts=0;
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
  function release(){keys.clear();stick.x=stick.z=0;drag.active=false;touchRun=false;physics.jumpBuffer=0;if(document.pointerLockElement===canvas)document.exitPointerLock();}
  function openDialog(id){release();$(id).showModal();}
  document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('close',()=>{keys.clear();canvas.focus({preventScroll:true});}));
  $('open-help').onclick=()=>openDialog('help-dialog');$('open-map').onclick=()=>openDialog('map-dialog');
  $('quality').onchange=()=>{adaptiveDone=true;$('performance-note').hidden=true;setQuality($('quality').value);};
  $('ambient-animation').onchange=()=>{animated=$('ambient-animation').checked;};
  $('capture-mouse').onclick=async()=>{$('help-dialog').close();try{await canvas.requestPointerLock();}catch{data.toast('Mouse capture is unavailable. Drag the scene to look around.');}};
  $('day-toggle').onclick=()=>{night=!night;world.setDay(night?'night':'day');$('day-toggle').innerHTML=night?'☾ <span>Night</span>':'☀ <span>Day</span>';renderer.toneMappingExposure=night?1.15:1.0;};
  document.querySelectorAll('[data-destination]').forEach(button=>button.onclick=()=>{const id=button.dataset.destination;waypoint=world.interactions.find(i=>i.id===id&&(i.type==='door'||i.type==='food'));$('objective-title').textContent='Destination: '+waypoint.name;$('objective-detail').textContent=id==='food'?'A warm corner of the district. Follow the map.':'Follow the map to the illuminated entrance.';$('map-dialog').close();data.toast('Waypoint set: '+waypoint.name);});
  function interact(){if(!current||modalOpen()||!started||physics.knockdown>0||!physics.grounded)return;
    if(current.type==='door'){current.door.open=!current.door.open;data.toast(current.door.open?current.name+' entrance opening. Walk through the doorway.':'Door closing.');}
    else{release();if(current.type==='food')$('food-dialog').showModal();else data.openTerminal(current.id);}
  }
  $('touch-jump').onclick=()=>{if(started&&!modalOpen())physics.jump();};
  $('interact-button').onclick=interact;$('touch-interact').onclick=interact;
  $('touch-run').onpointerdown=e=>{e.preventDefault();touchRun=true;$('touch-run').setPointerCapture(e.pointerId);};
  $('touch-run').onpointerup=$('touch-run').onpointercancel=()=>{touchRun=false;};
  addEventListener('keydown',event=>{
    if(event.code==='Escape'){release();return;}
    if(!started||modalOpen()||event.ctrlKey||event.metaKey||event.altKey)return;
    if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(event.code))event.preventDefault();
    if(!event.repeat&&event.code==='Space')physics.jump();
    if(!event.repeat&&event.code==='KeyE')interact();
    if(!event.repeat&&event.code==='KeyM')openDialog('map-dialog');
    if(!modalOpen())keys.add(event.code);
  });
  addEventListener('keyup',event=>keys.delete(event.code));addEventListener('blur',release);
  document.addEventListener('visibilitychange',()=>{release();last=performance.now();});
  canvas.addEventListener('pointerdown',event=>{if(!started||modalOpen())return;canvas.focus({preventScroll:true});drag.active=true;drag.x=event.clientX;drag.y=event.clientY;drag.pointer=event.pointerId;canvas.setPointerCapture(event.pointerId);});
  canvas.addEventListener('pointerup',()=>{drag.active=false;});canvas.addEventListener('pointercancel',()=>{drag.active=false;});
  document.addEventListener('pointerlockchange',()=>{drag.active=false;});
  addEventListener('pointermove',event=>{if(!started||modalOpen())return;
    let dx=0,dy=0;if(document.pointerLockElement===canvas){dx=event.movementX;dy=event.movementY;}else if(drag.active&&event.pointerId===drag.pointer){dx=event.clientX-drag.x;dy=event.clientY-drag.y;drag.x=event.clientX;drag.y=event.clientY;}
    yaw-=dx*.003;pitch=T.MathUtils.clamp(pitch+dy*.002,-.75,.75);
  });
  canvas.addEventListener('wheel',event=>{if(!started||modalOpen())return;event.preventDefault();distance=T.MathUtils.clamp(distance+event.deltaY*.004,2.6,10);},{passive:false});
  const pad=$('move-pad');let padPointer=null;
  function updatePad(event){const rect=pad.getBoundingClientRect(),dx=(event.clientX-rect.left-rect.width/2)/34,dz=(event.clientY-rect.top-rect.height/2)/34,len=Math.max(1,Math.hypot(dx,dz));stick.x=dx/len;stick.z=dz/len;$('stick').style.transform=`translate(${stick.x*30}px,${stick.z*30}px)`;}
  pad.onpointerdown=event=>{if(modalOpen())return;event.preventDefault();padPointer=event.pointerId;pad.setPointerCapture(event.pointerId);updatePad(event);};pad.onpointermove=event=>{if(event.pointerId===padPointer)updatePad(event);};
  pad.onpointerup=pad.onpointercancel=()=>{padPointer=null;stick.x=stick.z=0;$('stick').style.transform='';};
  function drawMap(){
    mc.clearRect(0,0,210,180);mc.fillStyle='#0b1b26';mc.fillRect(0,0,210,180);const px=player.root.position.x,pz=player.root.position.z,s=1.65,ox=105,oz=105;
    const mx=x=>ox+(x-px)*s,mz=z=>oz+(z-pz)*s;
    mc.strokeStyle='#28414d';mc.lineWidth=1;for(let z=-150;z<150;z+=10){mc.beginPath();mc.moveTo(0,mz(z));mc.lineTo(210,mz(z));mc.stroke();}for(let x=-100;x<100;x+=10){mc.beginPath();mc.moveTo(mx(x),0);mc.lineTo(mx(x),180);mc.stroke();}
    mc.fillStyle='#49616a44';mc.fillRect(mx(-8),0,16*s,180);mc.strokeStyle='#93b1b533';mc.beginPath();mc.moveTo(mx(0),0);mc.lineTo(mx(0),180);mc.stroke();
    world.rooms.forEach(room=>{const p=room.root.position;mc.fillStyle=room.id===inside?.id?'#436b6a':'#233a46';mc.fillRect(mx(p.x-12),mz(p.z-12),24*s,24*s);mc.strokeStyle=room.color;mc.strokeRect(mx(p.x-12),mz(p.z-12),24*s,24*s);mc.fillStyle=room.color;mc.font='8px monospace';mc.textAlign='center';mc.fillText(room.id==='bank'?'BANK':room.name.toUpperCase(),mx(p.x),mz(p.z)+3);});
    if(waypoint){let wx=mx(waypoint.x),wz=mz(waypoint.z);const dx=wx-ox,dz=wz-oz,f=Math.min(1,85/Math.max(Math.abs(dx),Math.abs(dz)));wx=ox+dx*f;wz=oz+dz*f;mc.strokeStyle='#e9bd84';mc.setLineDash([3,4]);mc.beginPath();mc.moveTo(ox,oz);mc.lineTo(wx,wz);mc.stroke();mc.setLineDash([]);mc.fillStyle='#edbd86';mc.beginPath();mc.arc(wx,wz,4,0,7);mc.fill();}
    mc.save();mc.translate(ox,oz);mc.rotate(-yaw);mc.fillStyle='#e4e9df';mc.beginPath();mc.moveTo(0,-6);mc.lineTo(4,5);mc.lineTo(0,3);mc.lineTo(-4,5);mc.closePath();mc.fill();mc.restore();
    $('coordinates').textContent=Math.round(px)+' / '+Math.round(pz);
  }
  const temp=new T.Vector3(),desiredCamera=new T.Vector3(),look=new T.Vector3();let movementSpeed=0,uiElapsed=0,renderCalls=0;
  function frame(now){
    if(disposed||startupFailed)return;requestAnimationFrame(frame);
    try{if(document.hidden||(started&&modalOpen())){last=now;return;}
    const raw=(now-last)/1000,dt=Math.min(.1,Math.max(.001,raw));last=now;time+=dt;
    const canMove=started&&!modalOpen();
    if(canMove){if(keys.has('ArrowLeft'))yaw+=dt*1.7;if(keys.has('ArrowRight'))yaw-=dt*1.7;}
    let sx=canMove?Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+stick.x:0;
    let sz=canMove?Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))+stick.z:0;
    const len=Math.max(1,Math.hypot(sx,sz));sx/=len;sz/=len;
    const speed=(keys.has('ShiftLeft')||keys.has('ShiftRight')||touchRun)?5.5:2.8;
    const velocityX=(sx*Math.cos(yaw)+sz*Math.sin(yaw))*speed,velocityZ=(-sx*Math.sin(yaw)+sz*Math.cos(yaw))*speed;
    const old=player.root.position.clone();
    physics.advance(dt,{x:velocityX,z:velocityZ},{solids:world.solids,vehicles:world.traffic.cars,groundHeight:world.groundHeight,ceilingHeight:world.ceilingHeight,advanceTraffic:step=>world.traffic.advance(step,animated)});
    player.root.position.set(physics.x,physics.y,physics.z);
    movementSpeed=Math.hypot(physics.x-old.x,physics.z-old.z)/dt;
    if(movementSpeed>.05&&physics.knockdown===0){const desired=Math.atan2(-(physics.x-old.x),-(physics.z-old.z));const difference=T.MathUtils.euclideanModulo(desired-player.root.rotation.y+Math.PI,Math.PI*2)-Math.PI;player.root.rotation.y+=difference*Math.min(1,dt*12);}
    player.animate(time,physics.knockdown?0:movementSpeed,false,{airborne:!physics.grounded,fall:physics.fall});
    if(physics.impacts>lastImpacts){lastImpacts=physics.impacts;data.toast('Vehicle impact — recovering. Time a running jump with SPACE to clear traffic.');}
    inside=world.update(time,dt,player.root.position,animated);
    current=interactionAt(player.root.position,world.interactions);
    look.copy(player.root.position);look.y+=1.45+Math.max(0,-pitch-.15)*7.5;
    desiredCamera.set(look.x+Math.sin(yaw)*distance*Math.cos(pitch),look.y+distance*Math.sin(pitch)+.65,look.z+Math.cos(yaw)*distance*Math.cos(pitch));
    desiredCamera.y=Math.max(world.groundHeight(desiredCamera.x,desiredCamera.z)+.45,desiredCamera.y);
    const fraction=cameraObstruction(look,desiredCamera,world.solids);
    temp.copy(look).lerp(desiredCamera,fraction);if(inside)temp.y=Math.min(temp.y,6.25);camera.position.lerp(temp,1-Math.exp(-dt*14));
    // Re-test the smoothed position: interpolation around a building corner must not cross its wall.
    const safeFraction=cameraObstruction(look,camera.position,world.solids);if(safeFraction<1){temp.copy(look).lerp(camera.position,safeFraction);camera.position.copy(temp);}camera.lookAt(look);
    // Hide the avatar only when a very close camera would clip through it.
    player.root.visible=camera.position.distanceTo(look)>.85;playerBatch.sync();
    renderer.info.autoReset=false;renderer.info.reset();if(quality==='low'||!composer)renderer.render(scene,camera);else composer.render();renderCalls=renderer.info.render.calls;
    frames++;frameTime+=raw;uiElapsed+=dt;
    if(frameTime>2){lastFPS=Math.round(frames/frameTime);frames=0;frameTime=0;
      if(!adaptiveDone&&started&&now>12000&&lastFPS<22&&quality!=='low'){setQuality('low',false);$('performance-note').hidden=false;adaptiveDone=true;}
    }
    if(uiElapsed>.14){uiElapsed=0;drawMap();$('location-name').textContent=inside?inside.name+' / Operations':Math.abs(player.root.position.z-30)<12&&player.root.position.x<-14?'After Hours Market':'Meridian Avenue';
      $('location-detail').textContent=inside?'INTERIOR · '+(inside.id==='aegis'?'PAPER STRATEGY LAB':inside.id==='bank'?'CAPITAL RESERVE':'RESEARCH COMPARISON'):'STREET LEVEL · FREE ROAM';
      $('sector').textContent=inside?'AUTHORIZED ACCESS / '+inside.name.toUpperCase():'SECTOR 04 / FINANCIAL QUARTER';
      $('interaction').hidden=!current||!started||modalOpen()||physics.knockdown>0||!physics.grounded;
      const motionLabel=physics.knockdown>0?'IMPACT / GETTING UP':!physics.grounded?'AIRBORNE':physics.support?'ON VEHICLE':'SPACE / JUMP';if($('motion-state').textContent!==motionLabel)$('motion-state').textContent=motionLabel;$('motion-state').classList.toggle('impacted',physics.knockdown>0);
      if(current){$('interaction-title').textContent=current.type==='door'?(current.door.open?'Close ':'Enter ')+current.name:current.type==='food'?'Visit After Hours':'Inspect '+current.name+' terminal';$('interaction-detail').textContent=current.type==='door'?'SLIDING ENTRY / WALK THROUGH':current.type==='food'?'NOODLE BAR 88':'SIGNALS / TRADES / CAPITAL';}
      if(waypoint){$('waypoint-distance').textContent=inside?.id===waypoint.id?'DESTINATION REACHED / '+waypoint.name.toUpperCase():Math.round(Math.hypot(waypoint.x-player.root.position.x,waypoint.z-player.root.position.z))+' M  /  '+waypoint.name.toUpperCase();
        $('objective-title').textContent=inside?'Inside '+inside.name+'.':'Destination: '+waypoint.name;
        $('objective-detail').textContent=inside?'Approach the console. Press E to inspect signals, transactions and capital.':'Follow the map to the illuminated entrance.';}
    }
    }catch(error){startupStage='rendering the city';failStartup(error);}
  }
  // Read-only diagnostics support reproducible browser acceptance checks; no trade or movement hooks.
  Object.defineProperty(window,'neonCity',{value:Object.freeze({snapshot:()=>({version:CITY_VERSION,safeGraphics,postProcessing:!!composer,reflections:!!scene.environment,position:{x:player.root.position.x,y:player.root.position.y,z:player.root.position.z},physics:physics.snapshot(),robots:world.crowd.walkers.map(p=>({model:p.model,x:p.root.position.x,z:p.root.position.z})),vehicles:world.traffic.cars.filter(c=>!c.flying).map(c=>({id:c.id,x:c.x,z:c.z,speed:c.vz})),camera:{x:camera.position.x,y:camera.position.y,z:camera.position.z},yaw,inside:inside?.id||null,interaction:current?.id||null,started,quality,fps:lastFPS,day:!night,doorStates:world.doors.map(d=>({id:d.id,open:d.open,passable:!d.collider.enabled})),data:data.state,renderCalls,geometries:renderer.info.memory.geometries,contextLost:renderer.getContext().isContextLost()})})});
  camera.position.set(0,3.2,40.2);camera.lookAt(0,1.7,33);world.crowd.update(0,0);world.traffic.update(0,0);requestAnimationFrame(frame);
  if(startupFailed)return;startupStage='rendering the city';
  $('load-progress').style.width='100%';$('loading-message').textContent='DISTRICT ONLINE / YOUR AGENTS ARE WAITING';$('enter-city').disabled=false;
  $('enter-city').onclick=()=>{started=true;$('loading').hidden=true;$('hud').hidden=false;canvas.focus({preventScroll:true});data.toast('WASD to walk, SPACE to jump. Drag to look. Approach an illuminated doorway and press E.');};
  canvas.addEventListener('webglcontextlost',()=>{disposed=true;release();});
}
function readSetting(key,fallback){try{return localStorage.getItem(key)||fallback;}catch{return fallback;}}
function saveSetting(key,value){try{localStorage.setItem(key,value);}catch{/* Browser storage may be disabled. */}}
