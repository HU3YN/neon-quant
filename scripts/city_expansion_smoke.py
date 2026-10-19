"""Disposable WebGL acceptance for Meridian 4. Test hooks never enter the shipped bundle."""
import json, shutil, subprocess, sys, tempfile, time, wave, struct, math
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1]
BASE='http://127.0.0.1:18768'
HOOK=r'''
window.__expansion={
 target(type,id,floor){release();stand();car.driving=false;const i=world.interactions.find(i=>i.type===type&&(!id||i.id===id)&&(floor==null||i.floor===floor));if(!i)throw Error('Missing '+type+' '+id);place({x:i.x,y:i.y??.23,z:i.z});physics.knockdown=0;physics.invulnerable=0;inside=world.insideRoom(player.root.position);current=i;const r=world.rooms.find(r=>r.id===id);yaw=r?.angle??Math.PI/2;pitch=.05;player.root.rotation.y=yaw;return {x:i.x,z:i.z};},
 step(seconds){for(let i=0;i<seconds*20;i++){time+=.05;world.traffic.advance(.05,true,[]);world.update(time,.05,player.root.position,true);world.services.update(.05,player.root.position,combat.weapon,inside);if(pose?.type==='elevator')place(world.elevators.position());}return world.crowd.stats();},
 floorWalk(){const old={x:physics.x,y:physics.y,z:physics.z};physics.advance(.1,{x:1,z:0},{solids:world.solids,groundHeight:world.groundHeight,ceilingHeight:world.ceilingHeight});return {old,next:{x:physics.x,y:physics.y,z:physics.z}};},
 shootFixture(){stand();place({x:-13,y:.23,z:36.8});yaw=0;player.root.rotation.y=0;const c=world.crowd.walkers.find(c=>c.model==='petal'&&!c.role);Object.assign(c,{x:-13,z:32,immune:0,knock:0,state:'idle',timer:100});c.root.position.set(c.x,.23,c.z);return c.id;},
 carAt(id){const r=world.rooms.find(r=>r.id===id),p=r.approach;Object.assign(car,{active:true,x:p.x,z:p.z,charge:10});},
 view(x,y,z,a=0){stand();place({x,y,z});yaw=a;pitch=.05;},
 orbit(a){yaw=a;},
 cameraSafe:()=>cameraObstruction(look,camera.position,world.solids)>=.98,
 audit(){return {rooms:world.rooms.length,lifts:world.elevators.lifts.length,stations:world.services.stores.filter(s=>s.room.station).length,vehicles:world.traffic.cars.map(c=>({kind:c.kind,lane:c.lane,speed:c.speed,door:c.door,stopped:c.stopTimer>0,transfer:c.transfer?.done,passenger:c.passengerVisible})),transfers:world.crowd.walkers.filter(c=>c.transfer).map(c=>({mode:c.transfer.mode,state:c.state,visible:c.root.visible})),casino:world.casino.stations.map(s=>({kind:s.kind,cards:s.cards.length,symbols:s.symbols.length})),finite:world.crowd.walkers.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.z)),boats:world.river.boats.length};},
 doorWalk(id){const r=world.rooms.find(r=>r.id===id);for(let k=0;k<20;k++){physics.advance(.1,{x:-Math.sin(r.angle)*3,z:-Math.cos(r.angle)*3},{solids:world.solids,groundHeight:world.groundHeight,ceilingHeight:world.ceilingHeight});player.root.position.set(physics.x,physics.y,physics.z);}return world.insideRoom(player.root.position)?.id;},
 floors(){return world.elevators.lifts.every(l=>l.levels.every(y=>{const p=worldPoint(l.room.root,0,y,0);return Math.abs(world.groundHeight(p.x,p.z,y)-y)<.01&&world.ceilingHeight(p.x,p.z,y)>y+2;}));},
 doors:world.doors.map(d=>d.id),
 crowdDown:id=>world.crowd.walkers.find(c=>c.id===id).knock>0,
 balance:()=>game.credits
};
'''
def main():
 with tempfile.TemporaryDirectory() as td:
  temp=Path(td);config=temp/'.env';config.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=expansion-test\nNEON_PORT=18768\n')
  source=(ROOT/'frontend/city/main.js').read_text();marker='  // Read-only diagnostics support reproducible browser acceptance checks; no trade or movement hooks.'
  entry=temp/'main.js';entry.write_text(source.replace(marker,HOOK+'\n'+marker));bundle=temp/'test.js'
  build="import {build} from 'esbuild';import fs from 'node:fs';await build({stdin:{contents:fs.readFileSync(process.argv[1],'utf8'),resolveDir:process.cwd()+'/frontend/city'},bundle:true,format:'esm',outfile:process.argv[2]});"
  subprocess.run(['node','--input-type=module','-e',build,str(entry),str(bundle)],cwd=ROOT,check=True)
  code='from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; serve(create_app(settings=load_settings(sys.argv[1],root=Path(sys.argv[2]))),host="127.0.0.1",port=18768)'
  server=subprocess.Popen([sys.executable,'-c',code,str(config),td],cwd=ROOT,stdout=subprocess.DEVNULL)
  try:
   for _ in range(100):
    try:
     with urlopen(BASE+'/api/health',timeout=.5) as r:assert json.load(r)['profile']=='expansion-test'
     break
    except OSError:time.sleep(.1)
   with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1100,'height':720});errors=[];posts=[]
    page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:print('BROWSER:',m.text[:350],flush=True) if m.type=='error' else None)
    page.on('request',lambda r:posts.append(r.url) if r.method=='POST' else None)
    page.route(BASE+'/static/city.bundle.js',lambda r:r.fulfill(path=str(bundle),content_type='text/javascript'))
    page.add_init_script("localStorage.setItem('neon-city-quality','low')")
    page.goto(BASE+('/' if '--graphics' in sys.argv else '/?graphics=safe'));expect(page.locator('#enter-city')).to_be_enabled(timeout=120000);page.locator('#enter-city').click()
    state=lambda:page.evaluate('()=>neonCity.snapshot()')
    def step(n):return page.evaluate('(n)=>__expansion.step(n)',n)
    def target(kind,id=None,floor=None):
     page.evaluate('([t,id,f])=>__expansion.target(t,id,f)',[kind,id,floor]);page.wait_for_timeout(180);page.locator('#world').focus()
    page.locator('#open-help').click();page.locator('#ambient-animation').uncheck();page.locator('#help-dialog [data-close]').click()
    audit=page.evaluate('()=>__expansion.audit()');assert audit['rooms']>=50 and audit['lifts']>=10 and audit['boats']==5;print('Boot:',audit['rooms'],'buildings,',audit['lifts'],'lifts',flush=True)
    if '--graphics' in sys.argv:
     for quality in (['high'] if '--final' in sys.argv else ['balanced','high','low']):
      page.locator('#open-help').click();page.locator('#quality').select_option(quality);page.locator('#help-dialog [data-close]').click()
      for name,x,y,z in ([('river',66,-2.7,-103)] if '--river' in sys.argv else [('street',-13,.23,33),('river',66,-2.7,-103),('apartment',219,16.03,8)]):
       page.evaluate('([x,y,z])=>__expansion.view(x,y,z)',[x,y,z])
       for k in range(8):
        page.evaluate('(a)=>__expansion.orbit(a)',k*3.141592653589793/4);page.evaluate('()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
        assert not state()['contextLost'] and page.evaluate('()=>__expansion.cameraSafe()'),(quality,name,k,state()['camera'])
       page.evaluate('()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
       if name=='river':assert state()['position']['y']<-.5 and state()['camera']['y']<-.8,state()['camera']
       page.screenshot(path=str(ROOT/f'reports/expansion-{quality}-{name}.png'))
      target('casino','casino:slots');page.keyboard.press('e');page.wait_for_timeout(1200);page.screenshot(path=str(ROOT/f'reports/expansion-{quality}-slots.png'));page.keyboard.press('Space')
     target('venue','club');page.keyboard.press('e');expect(page.locator('#venue-dialog')).to_be_visible();page.locator('[data-game="music"]').click();assert state()['game']['music']
     wav=temp/'test-tone.wav'
     with wave.open(str(wav),'wb') as out:
      out.setparams((1,2,22050,0,'NONE','not compressed'));out.writeframes(b''.join(struct.pack('<h',int(1000*math.sin(i*440*math.tau/22050))) for i in range(22050)))
     page.locator('#club-track').set_input_files(str(wav));page.wait_for_function('()=>neonCity.snapshot().game.trackPlaying && neonCity.snapshot().game.trackTime>0.1',timeout=15000);assert state()['game']['track']=='test-tone.wav';page.keyboard.press('Escape');page.evaluate('()=>__expansion.view(-13,.23,33)');page.wait_for_function('()=>!neonCity.snapshot().game.trackPlaying',timeout=15000)
     print('Original music controls and local audio playback / stop-on-exit passed.',flush=True)
     assert not errors,errors;assert not posts,posts;print(('High-graphics follow-up' if '--final' in sys.argv else 'Three graphics modes')+': camera orbit views and casino focus passed.',flush=True);browser.close();return
    door_ids=page.evaluate('()=>__expansion.doors')
    if '--remaining' in sys.argv:door_ids=door_ids[door_ids.index('canal-home-a'):]
    for id in door_ids:
     target('door',id)
     if not next(d for d in state()['doorStates'] if d['id']==id)['open']:page.keyboard.press('e')
     step(.8);assert page.evaluate('(id)=>__expansion.doorWalk(id)',id)==id,id
    assert page.evaluate('()=>__expansion.floors()');print(len(door_ids),'physical entrances and all 56 apartment floor heights passed in this pass',flush=True)
    for kind in ['roulette','slots','blackjack','baccarat']:
     target('casino','casino:'+kind);page.keyboard.press('e');assert state()['pose']=='casino',state();assert not page.locator('#venue-dialog').is_visible();page.keyboard.press('e');step(1.5)
     if kind=='blackjack':page.keyboard.press('s')
     step(25);assert state()['casino']['round']['settled'],state()['casino'];page.screenshot(path=str(ROOT/f'reports/expansion-{kind}.png'));page.keyboard.press('Space');assert state()['pose'] is None
     print('3D casino:',kind,flush=True)
    target('elevator','apartments',0);page.keyboard.press('e');assert state()['pose']=='elevator';page.keyboard.press('ArrowUp');page.keyboard.press('ArrowUp');page.keyboard.press('ArrowUp');page.keyboard.press('e');step(8);s=state();assert s['elevator']['floor']==3 and s['elevator']['phase']=='open',s['elevator'];page.keyboard.press('Space');assert state()['pose'] is None
    walk=page.evaluate('()=>__expansion.floorWalk()');assert abs(walk['next']['y']-16.03)<.02,walk;page.screenshot(path=str(ROOT/'reports/expansion-apartment.png'));print('Elevator travel, landing and upper-floor collision passed',flush=True)
    target('elevator','apartments',3);page.keyboard.press('e');[page.keyboard.press('ArrowDown') for _ in range(3)];page.keyboard.press('e');step(8);page.keyboard.press('Space');assert state()['position']['y']<1
    target('venue','wire-mart');page.keyboard.press('e');expect(page.locator('#venue-dialog')).to_be_visible();before=state()['game']['credits'];page.locator('[data-game="buy"]').first.click();assert state()['game']['credits']==before-6;page.keyboard.press('Escape')
    target('moneybag','wire-mart');page.keyboard.press('1');step(7);assert next(s for s in state()['services'] if s['id']=='wire-mart')['phase']=='ready';before=state()['game']['credits'];page.keyboard.press('e');assert state()['game']['credits']==before+180;step(7);assert state()['game']['credits']==before+180;print('Store buying, clerk bagging, collection and duplicate prevention passed',flush=True)
    target('charge','west-charge');page.evaluate("()=>__expansion.carAt('west-charge')");page.keyboard.press('e');assert state()['car']['charge']==100;print('Charging passed',flush=True)
    victim=page.evaluate('()=>__expansion.shootFixture()');page.keyboard.press('2');page.locator('#world').click(position={'x':540,'y':350});assert page.evaluate('(id)=>__expansion.crowdDown(id)',victim);page.keyboard.press('r');assert state()['combat']['reloading'];page.keyboard.press('3');assert state()['combat']['weapon']=='fists';print('Pistol hit, robot recovery and visual reload controls passed',flush=True)
    stats=step(120);audit=page.evaluate('()=>__expansion.audit()');assert stats['drops']>0 and stats['visits']>0 and audit['finite'];assert len(set(c['kind'] for c in audit['vehicles']))==5;print('Traffic/citizens:',stats,'transfers:',audit['transfers'],flush=True)
    page.evaluate('()=>__expansion.view(66,-2.7,-103,Math.PI/2)');page.wait_for_timeout(1800);page.screenshot(path=str(ROOT/'reports/expansion-river.png'))
    page.evaluate('()=>__expansion.view(-13,.23,33,Math.PI/2)');page.wait_for_timeout(1800);page.screenshot(path=str(ROOT/'reports/expansion-street.png'))
    if errors:raise AssertionError(errors)
    assert not posts,posts
    with urlopen(BASE+'/api/paper') as r:assert not json.load(r)['armed']
    print('Expansion WebGL acceptance passed; no trading POSTs.',flush=True);browser.close()
  finally:
   server.terminate()
   try:server.wait(timeout=5)
   except subprocess.TimeoutExpired:server.kill()
if __name__=='__main__':main()
