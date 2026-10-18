import {VENUE_BY_ID,VENUES,isDining} from './venues.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(label,action,value='')=>`<button data-game="${action}" data-value="${esc(value)}">${label}</button>`;
// This controller only owns a browser-local game wallet. It has no trading API dependency.
export function createGameUI(game,{world,car,release,toast,seat,stand,dance,rest,equip,spawn,drive,waypoint}){
 const dialog=document.getElementById('venue-dialog'),phone=document.getElementById('phone-dialog');let venue=null,reaction=null,memory=null,timers=[],audio=null,music=false,beat=0,nextBeat=0,currentRoom=null;
 const $=id=>document.getElementById(id);
 const credits=()=>`<div class="play-wallet"><b>${game.credits.toLocaleString()} PC</b><span>Fictional play credits · separate from your trading account</span></div>`;
 const inventory=()=>`<h3>Your inventory</h3>${game.inventory.length?game.inventory.map(i=>`<div class="menu-item"><span>${esc(i.name)}</span>${i.type==='food'?button('Eat / drink','eat',i.uid):i.type==='jacket'?button('Wear','equip',i.uid):'<small>Owned collectible</small>'}</div>`).join(''):'<p>No items yet. Order food or browse a shop.</p>'}`;
 function clearGames(){timers.forEach(clearTimeout);timers=[];reaction=null;memory=null;}
 function show(d){release();if(!d.open)d.showModal();}
 function phoneHTML(){return `<span class="micro">MERIDIAN / POCKET OS</span><h2>Your city. Your time.</h2>${credits()}<div class="game-grid">${button('Summon a car nearby','spawn')}${button(car.driving?'Park & leave car':'Enter nearby car','drive')}${button('Stand / stop dancing','stand')}${button('Refill free play credits','refill')}</div><p class="fine-print">WASD drive · Space brake · V enter / exit. Cars appear in a clear road space near you. Park before getting out. Vehicle condition: ${car.health}%.</p>${inventory()}<h3>Choose a destination</h3><div class="game-grid">${VENUES.map(v=>button(esc(v.name),'waypoint',v.id)).join('')}</div><h3>Activity</h3><p class="fine-print">${game.log.map(esc).join('<br>')||'Explore, meet the residents, and make yourself at home.'}</p>`;}
 function venueHTML(){const v=venue;let body='';
  if(v.menu)body=`<div class="menu-list">${v.menu.map(i=>`<div class="menu-item"><div><b>${esc(i.name)}</b><small>${i.price} play credits</small></div>${button(i.type==='food'?'Order':'Buy','buy',i.id)}</div>`).join('')}</div>`;
  if(isDining(v))body+=`<div class="game-grid">${button('Sit at an available table','sit')}${button('Stand up','stand')}</div>${inventory()}`;
  else if(v.kind==='club')body=`<p>Humans, service bots, and night-shift engineers share the floor. Music is synthesized locally and starts only when you enable it.</p><div class="game-grid">${button('Join the dance floor','dance')}${button(music?'Mute music':'Enable club music','music')}</div><label>Music volume <input id="music-volume" type="range" min="0" max="100" value="${Math.round(volume*100)}"></label>`;
  else if(v.kind==='casino')body=`<p>Play for fictional credits. No deposits, withdrawals, or real-money prizes.</p><label>Play-credit bet <select id="play-bet"><option>10</option><option>25</option><option>50</option><option>100</option></select></label><div class="game-grid">${button('Spin the slots','slots')}${button('Roulette · red','roulette','red')}${button('Roulette · black','roulette','black')}${button('Roulette · green','roulette','green')}</div><output id="game-result" class="game-result" aria-live="polite">◇ ⚡ ✦</output><p class="fine-print">Slots: three matching symbols return 12× your stake; an adjacent pair returns 2×. Roulette: red/black return 2×; green returns 36×. The stake is deducted first.</p>`;
  else if(v.kind==='arcade')body=`<div class="game-grid">${button('Start reflex test','reaction')}${button('Start memory challenge','memory')}</div><div id="arcade-stage"><p>Reflex: wait for green, then tap. Memory: watch four colors, then repeat the sequence. Free to play.</p></div><p>Best reflex: ${game.bestReaction?game.bestReaction+' ms':'—'}</p>`;
  else if(v.kind==='repair')body=`<p>Patch Bay checks the chassis, replaces damaged panels, and restores your summoned vehicle.</p><p>Vehicle condition: <b>${car.health}%</b></p>${button('Repair car · 80 play credits','repair')}`;
  else if(v.kind==='home')body=`<p>A quiet apartment above the city. Rest on the bed or change into an outfit you own.</p><div class="game-grid">${button('Rest and restore energy','rest')}${button('Stand up','stand')}</div><p>Energy: ${Math.round(game.energy)}%</p>${inventory()}`;
  else body+=inventory();
  return `<span class="micro">MERIDIAN / ${esc(v.kind.toUpperCase())}</span><h2>${esc(v.name)}</h2>${credits()}${body}`;
 }
 function render(){if(dialog.open)$('venue-content').innerHTML=venueHTML();if(phone.open)$('phone-content').innerHTML=phoneHTML();bindVolume();}
 function bindVolume(){const slider=$('music-volume');if(slider)slider.oninput=()=>{volume=Number(slider.value)/100;};}
 let volume=.3;
 async function toggleMusic(){music=!music;if(music){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio){music=false;throw new Error('This browser does not support synthesized music.');}if(!audio){audio=new Audio();audio.master=audio.createGain();audio.master.gain.value=0;audio.master.connect(audio.destination);}await audio.resume();nextBeat=audio.currentTime;}render();}
 function tone(freq,start,duration,type,gain){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,start);g.gain.setValueAtTime(.001,start);g.gain.exponentialRampToValueAtTime(gain,start+.012);g.gain.exponentialRampToValueAtTime(.001,start+duration);o.connect(g);g.connect(audio.master);o.start(start);o.stop(start+duration+.02);o.onended=()=>{o.disconnect();g.disconnect();};}
 function audioTick(room){currentRoom=room;const playing=music&&room==='club'&&!document.hidden;if(!audio)return;audio.master.gain.setTargetAtTime(playing?volume*.5:0,audio.currentTime,.15);if(!playing){nextBeat=audio.currentTime;return;}while(nextBeat<audio.currentTime+.08){const t=Math.max(nextBeat,audio.currentTime),notes=[55,55,65.41,73.42,55,82.41,73.42,65.41];tone(notes[beat%8],t,.17,'triangle',.35);if(beat%2===0)tone(beat%4===0?85:130,t,.09,'sine',.6);if(beat%4===3)tone(notes[beat%8]*8,t,.13,'sine',.12);beat++;nextBeat=t+60/112/2;}}
 function resetArcade(){clearGames();$('arcade-stage').innerHTML='';}
 function reactionStart(){resetArcade();reaction={ready:false,started:0};$('arcade-stage').innerHTML=button('Wait for green…','tap');timers.push(setTimeout(()=>{if(!reaction||!dialog.open)return;reaction.ready=true;reaction.started=performance.now();const b=$('arcade-stage').querySelector('button');b.textContent='NOW — TAP!';b.classList.add('ready');},1200+Math.random()*2000));}
 function memoryStart(){resetArcade();memory={sequence:Array.from({length:4},()=>Math.floor(Math.random()*4)),input:[],ready:false};$('arcade-stage').innerHTML='<p id="memory-status">Watch the sequence…</p><div class="memory-pads">'+['CYAN','PINK','GOLD','LIME'].map((c,i)=>button(c,'memory-tap',i)).join('')+'</div>';memory.sequence.forEach((n,i)=>{timers.push(setTimeout(()=>{const b=$('arcade-stage').querySelectorAll('button')[n];b.classList.add('lit');timers.push(setTimeout(()=>b.classList.remove('lit'),400));},500+i*700));});timers.push(setTimeout(()=>{if(memory){memory.ready=true;$('memory-status').textContent='Your turn — repeat the four colors.';}},3500));}
 async function action(event){const b=event.target.closest('[data-game]');if(!b)return;const a=b.dataset.game,value=b.dataset.value;try{
  if(a==='buy'){const item=game.buy(venue.id,value);equip();toast('Purchased '+item.name+'. Find it in your inventory.');render();}
  else if(a==='eat'){const item=game.eat(value);const s=world.seats.find(s=>s.occupied==='player');if(s){s.plate.visible=true;s.plate.children[1].material.color.set(item.color||'#e9b75a');}toast('Enjoying '+item.name+'.');render();}
  else if(a==='equip'){game.equip(value);equip();toast('Outfit updated.');render();}
  else if(a==='sit'){seat(venue.id);dialog.close();}
  else if(a==='stand'){stand();dialog.close();phone.close();}
  else if(a==='dance'){dance(venue.id);dialog.close();}
  else if(a==='music')await toggleMusic();
  else if(a==='slots'||a==='roulette'){const result=game.bet(a,Number($('play-bet').value),value);$('game-result').textContent=`${result.result} · ${result.payout?result.payout+' PC returned':'No return'}`;dialog.querySelector('.play-wallet b').textContent=game.credits.toLocaleString()+' PC';}
  else if(a==='reaction')reactionStart();
  else if(a==='tap'){if(!reaction)return;if(!reaction.ready){clearGames();$('arcade-stage').textContent='Too soon! Start again and wait for green.';}else{const ms=Math.round(performance.now()-reaction.started);game.bestReaction=Math.min(ms,game.bestReaction||Infinity);game.record(`Reflex test: ${ms} ms`);clearGames();$('arcade-stage').textContent=`${ms} ms · Best ${game.bestReaction} ms`;}}
  else if(a==='memory')memoryStart();
  else if(a==='memory-tap'){if(!memory?.ready)return;memory.input.push(Number(value));if(memory.sequence[memory.input.length-1]!==Number(value)){clearGames();$('arcade-stage').textContent='Sequence missed. Start again to try a new pattern.';}else if(memory.input.length===4){game.record('Completed a memory challenge');clearGames();$('arcade-stage').textContent='Perfect sequence. All four colors matched!';}else $('memory-status').textContent=memory.input.length+' / 4 matched';}
  else if(a==='repair'){if(!car.active)throw new Error('Summon a car from your phone first.');if(car.health===100)throw new Error('Your car is already in perfect condition.');game.spend(80);car.health=100;game.record('Patch Bay restored your car');render();toast('Vehicle restored to 100%.');}
  else if(a==='rest'){rest(venue.id);game.energy=100;game.home=true;game.record('Rested at '+venue.name);dialog.close();}
  else if(a==='spawn'){spawn();phone.close();}
  else if(a==='drive'){drive();phone.close();}
  else if(a==='refill'){game.refill();render();}
  else if(a==='waypoint'){waypoint(value);phone.close();}
 }catch(error){toast(error.message);}}
 dialog.addEventListener('click',action);phone.addEventListener('click',action);dialog.addEventListener('close',clearGames);
 return {open(id){venue=VENUE_BY_ID[id];if(!venue)return;clearGames();show(dialog);render();},phone(){show(phone);render();},update(room){audioTick(room);$('play-credits').textContent=game.credits.toLocaleString()+' PC';},snapshot:()=>({venue:dialog.open?venue?.id:null,music,room:currentRoom,credits:game.credits,inventory:game.inventory.map(i=>({id:i.id,type:i.type})),energy:game.energy})};
}
