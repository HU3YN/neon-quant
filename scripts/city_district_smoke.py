"""All-venue WebGL acceptance with test-only curb placement in a disposable blank-key app.

The served production bundle is never modified. An intercepted, temporary test build adds
fixture placement/inspection to avoid walking kilometres between independent door checks.
Doors, movement, dialogs, purchases, driving and punching still use the production code.
"""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]
BASE='http://127.0.0.1:18767'
HOOK=r'''
window.__cityTest={
 venues:VENUES.map(v=>({id:v.id,kind:v.kind,menu:v.menu})),
 curb(id){release();stand();car.driving=false;const r=world.rooms.find(r=>r.id===id);place(r.approach);yaw=r.angle;pitch=.05;player.root.rotation.y=yaw;physics.knockdown=0;physics.invulnerable=0;inside=null;current=interactionAt(player.root.position,world.interactions);},
 casinoSeat(){stand();const s=world.casino.stations[0];place(s.seat);current=world.interactions.find(i=>i.station===s);inside=world.rooms.find(r=>r.id==='casino');},
 view(id){const r=world.rooms.find(r=>r.id===id);place(worldPoint(r.root,0,.23,4));yaw=r.angle;pitch=.05;},
 besideCar(){release();place({x:car.x+Math.cos(car.angle)*2.2,z:car.z-Math.sin(car.angle)*2.2});yaw=car.angle;player.root.rotation.y=yaw;inside=null;},
 damageCar(){car.health=40;},
 carVictim(){const c=world.crowd.walkers.find(c=>c.model==='petal'&&!c.role);Object.assign(car,{active:true,driving:false,x:-5.5,z:50,angle:0,speed:0});Object.assign(c,{x:-5.5,z:44,knock:0,immune:0,state:'idle',timer:100});c.root.position.set(c.x,0,c.z);return c.id;},
 victimDown:id=>world.crowd.walkers.find(c=>c.id===id).knock>0,

 fixturePerson(model){stand();punch=0;const c=world.crowd.walkers.find(c=>c.model===model&&c.state!=='worker'&&c.state!=='dormant');c.root.position.set(-10,.23,35);c.x=-10;c.z=35;c.immune=0;c.knock=0;c.state='idle';c.timer=100;place({x:-10,z:36.8});yaw=0;player.root.rotation.y=0;return c.id;},
 poseState(){return {seat:(pose?.seat||pose?.previous?.seat)?.id,plate:(pose?.seat||pose?.previous?.seat)?.plate.visible,jacket:jacket.color.getHexString()};},
 crowdRun(seconds){for(let i=0;i<seconds*10;i++){time+=.1;world.traffic.advance(.1,true,[]);world.crowd.contactCars(world.traffic.cars);world.update(time,.1,player.root.position,true);}return world.crowd.stats();},
 recovered:id=>world.crowd.walkers.find(c=>c.id===id).knock<=0,
 inventory:()=>game.inventory,
 memory:()=>[...document.querySelectorAll('.memory-pads button')].findIndex(b=>b.classList.contains('lit')),
 cameraSafe:()=>cameraObstruction(look,camera.position,world.solids)>=.98,
 geometries:()=>world.solids.length,
 sceneView(x,z,angle=0,tilt=.05){release();stand();car.driving=false;place({x,z});yaw=angle;pitch=tilt;},
 audit(){return {rooms:world.rooms.map(r=>({id:r.id,size:r.size,workers:world.crowd.walkers.filter(c=>c.venue===r.id||c.role==='analyst').length})),finite:world.crowd.walkers.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.z))};}
};
'''

def main():
 graphics_mode="--graphics" in sys.argv
 with tempfile.TemporaryDirectory() as temp:
  temp=Path(temp);config=temp/'.env.test';config.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=district-test\nNEON_PORT=18767\n')
  source=(ROOT/'frontend/city/main.js').read_text();marker='  // Read-only diagnostics support reproducible browser acceptance checks; no trade or movement hooks.'
  assert marker in source
  instrumented=temp/'main.js';instrumented.write_text(source.replace(marker,HOOK+'\n'+marker));bundle=temp/'test.js'
  build="import {build} from 'esbuild';import fs from 'node:fs';await build({stdin:{contents:fs.readFileSync(process.argv[1],'utf8'),resolveDir:process.cwd()+'/frontend/city',sourcefile:'main-test.js'},bundle:true,format:'esm',outfile:process.argv[2]});"
  subprocess.run(['node','--input-type=module','-e',build,str(instrumented),str(bundle)],cwd=ROOT,check=True)
  code='from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; serve(create_app(settings=load_settings(sys.argv[1],root=Path(sys.argv[2]))),host="127.0.0.1",port=18767)'
  server=subprocess.Popen([sys.executable,'-c',code,str(config),str(temp)],cwd=ROOT,stdout=subprocess.DEVNULL)
  try:
   for _ in range(100):
    try:
     with urlopen(BASE+'/api/health',timeout=.5) as r:assert json.load(r)['profile']=='district-test'
     break
    except OSError:time.sleep(.1)
   with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':960,'height':640});errors=[];posts=[]
    page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:posts.append(r.url) if r.method=='POST' else None)
    page.route(BASE+'/static/city.bundle.js',lambda r:r.fulfill(path=str(bundle),content_type='text/javascript'))
    page.add_init_script("localStorage.setItem('neon-city-quality','low')")
    page.goto(BASE+('/' if graphics_mode else '/?graphics=safe'));expect(page.locator('#enter-city')).to_be_enabled(timeout=120000);page.locator('#enter-city').click()
    state=lambda:page.evaluate('()=>neonCity.snapshot()')
    def wait_for(fn,seconds=45,held=()):
     start=time.monotonic()
     while not fn():
      assert time.monotonic()-start<seconds,{k:v for k,v in state().items() if k in ['car','position','physics','inside','interaction','fps','pose']}
      for key in held:page.keyboard.down(key)
      page.wait_for_timeout(100)
    # Freeze residents to make door/UI checks reproducible. Separate simulation below tests resident behavior.
    page.locator('#open-help').click();page.locator('#ambient-animation').uncheck();page.locator('#help-dialog [data-close]').click()
    venues=page.evaluate('()=>__cityTest.venues')
    checks=[{'id':'aegis'},{'id':'sentinel'},{'id':'vector'},{'id':'bank'}]+venues
    if graphics_mode:checks=[]
    elif len(sys.argv)>1:
     start=next(i for i,v in enumerate(checks) if v['id']==sys.argv[1]);checks=checks[start:]
    for v in checks:
     ident=v['id'];page.evaluate('(id)=>__cityTest.curb(id)',ident);page.wait_for_timeout(250);page.locator('#world').focus();page.keyboard.press('e')
     wait_for(lambda:next(d for d in state()['doorStates'] if d['id']==ident)['passable'])
     page.keyboard.down('Shift');page.keyboard.down('w')
     try:wait_for(lambda:state()['inside']==ident and (ident=='casino' or page.locator('#interaction-title').inner_text().startswith(('Visit ','Inspect '))),60,held=('Shift','w'))
     finally:page.keyboard.up('w');page.keyboard.up('Shift')
     page.wait_for_timeout(200)
     if ident=='casino':
      page.evaluate('()=>__cityTest.casinoSeat()');page.keyboard.press('e');assert state()['pose']=='casino';page.keyboard.press('e');page.evaluate('()=>__cityTest.crowdRun(7)');assert state()['casino']['round']['settled'];page.keyboard.press('Space');print('Venue: casino (in-world roulette)',flush=True);continue
     page.keyboard.press('e')
     if ident in ['aegis','sentinel','vector','bank']:
      expect(page.locator('#terminal-dialog')).to_be_visible();expect(page.locator('#terminal-metrics')).not_to_be_empty();page.keyboard.press('Escape');print('Terminal:',ident,flush=True);continue
     expect(page.locator('#venue-dialog')).to_be_visible();assert state()['game']['venue']==ident
     kind=v['kind']
     if v.get('menu'):
      before=state()['game']['credits'];item=v['menu'][0];page.locator(f'[data-game="buy"][data-value="{item["id"]}"]').click();assert state()['game']['credits']==before-item['price']
      if item['type']=='food' and kind=='convenience':
       page.locator('#venue-content [data-game="eat"]').first.click();assert not any(i['id']==item['id'] for i in state()['game']['inventory'])
      elif item['type']=='food':
       page.locator('[data-game="sit"]').click();wait_for(lambda:state()['pose']=='sit');page.keyboard.press('e');expect(page.locator('#venue-dialog')).to_be_visible();page.locator('#venue-content [data-game="eat"]').first.click();assert page.evaluate('()=>__cityTest.poseState().plate');page.keyboard.press('Escape');page.keyboard.press('Space');assert state()['pose'] is None
      elif item['type']=='jacket':assert page.evaluate('()=>__cityTest.poseState().jacket')==item['color'][1:]
     elif kind=='club':
      page.locator('[data-game="music"]').click();assert state()['game']['music'];page.locator('[data-game="dance"]').click();wait_for(lambda:state()['pose']=='dance');page.wait_for_timeout(300);page.screenshot(path=str(ROOT/'reports/district-club.png'));page.keyboard.press('Space')
     elif kind=='arcade':
      page.locator('[data-game="reaction"]').click();expect(page.locator('[data-game="tap"]')).to_have_text('NOW — TAP!',timeout=6000);page.locator('[data-game="tap"]').click();expect(page.locator('#arcade-stage')).to_contain_text('ms')
      page.locator('[data-game="memory"]').click();seq=[];last=-1;start=time.monotonic()
      while time.monotonic()-start<3.6:
       n=page.evaluate('()=>__cityTest.memory()')
       if n>=0 and last<0:seq.append(n)
       last=n;page.wait_for_timeout(50)
      assert len(seq)==4,seq
      for n in seq:page.locator(f'[data-game="memory-tap"][data-value="{n}"]').click()
      expect(page.locator('#arcade-stage')).to_contain_text('Perfect sequence')
     elif kind=='home':
      page.locator('[data-game="rest"]').click();assert state()['pose']=='rest';page.keyboard.press('Space');assert state()['pose'] is None
     elif kind=='repair':
      # No car yet: verify a clear actionable result. Actual repair after summoning below.
      page.locator('[data-game="repair"]').click();expect(page.locator('#toast')).to_contain_text('Summon a car')
     if page.locator('#venue-dialog').is_visible():page.keyboard.press('Escape')
     print('Venue:',ident,kind,'passed',flush=True)
    if not graphics_mode:
     # Real phone -> summon -> nearby V -> WASD -> brake -> exit.
     page.evaluate("()=>__cityTest.sceneView(-10,33,0)");wait_for(lambda:state()['inside'] is None);page.keyboard.press('p');expect(page.locator('#phone-dialog')).to_be_visible();page.locator('[data-game="spawn"]').click();assert state()['car']['active'],page.locator('#toast').inner_text()
     page.evaluate('()=>__cityTest.besideCar()');page.wait_for_timeout(200);page.keyboard.press('v');assert state()['car']['driving'];before=state()['car'];page.keyboard.down('w');wait_for(lambda:state()['car']['speed']>5,held=('w',));page.keyboard.up('w');page.keyboard.down('Space');wait_for(lambda:abs(state()['car']['speed'])<.3,held=('Space',));page.keyboard.up('Space');page.keyboard.press('v');assert not state()['car']['driving'];assert abs(state()['car']['z']-before['z'])>1
     page.evaluate("()=>{__cityTest.damageCar();__cityTest.view('repair')}");wait_for(lambda:state()['inside']=='repair' and state()['interaction']=='repair');page.keyboard.press('e');expect(page.locator('#venue-dialog')).to_be_visible();page.locator('[data-game="repair"]').click();assert state()['car']['health']==100;page.keyboard.press('Escape')
     for model in ['human','petal','heavy','disc']:
      cid=page.evaluate('(model)=>__cityTest.fixturePerson(model)',model);page.wait_for_timeout(500);page.keyboard.press('f');assert state()['citizens']['fallen']>0;page.evaluate('()=>__cityTest.crowdRun(5)');assert page.evaluate('(id)=>__cityTest.recovered(id)',cid)
     victim=page.evaluate('()=>__cityTest.carVictim()');page.evaluate('()=>__cityTest.besideCar()');page.wait_for_timeout(300);page.keyboard.press('v');assert state()['car']['driving'];page.keyboard.down('w')
     try:wait_for(lambda:page.evaluate('(id)=>__cityTest.victimDown(id)',victim),held=('w',))
     finally:page.keyboard.up('w')
     page.keyboard.down('Space');wait_for(lambda:abs(state()['car']['speed'])<.3,held=('Space',));page.keyboard.up('Space');page.keyboard.press('v');page.evaluate('()=>__cityTest.crowdRun(5)');assert page.evaluate('(id)=>__cityTest.recovered(id)',victim)
     stats=page.evaluate('()=>__cityTest.crowdRun(180)');assert stats['visits']>5,stats;assert stats['drops']>0,stats;assert page.evaluate('()=>__cityTest.audit().finite');print('Driving, repair, human/robot knockdowns, recovery, visits and drop-offs:',stats,flush=True)
     page.evaluate("()=>__cityTest.sceneView(-10,33,0)");page.wait_for_timeout(500);page.screenshot(path=str(ROOT/'reports/district-night.png'))
     page.locator('#day-toggle').click();page.wait_for_timeout(500);page.screenshot(path=str(ROOT/'reports/district-day.png'))
    else:
     import math
     for quality in ['balanced','high','low']:
      page.locator('#open-help').click();page.locator('#quality').select_option(quality);page.locator('#help-dialog [data-close]').click()
      for x,z in [(-10,33),(14,-93),(21,5),(165,16)]:
       for i in range(8):
        page.evaluate('(v)=>__cityTest.sceneView(...v)',[x,z,i*math.pi/4,-.65 if i%2 else .3]);page.wait_for_timeout(900)
        assert not state()['contextLost'] and state()['quality']==quality
        assert page.evaluate('()=>__cityTest.cameraSafe()'),(quality,x,z,i,state()['camera'])
       page.screenshot(path=str(ROOT/f'reports/district-{quality}-{x}-{z}.png'))
      print('Camera orbit / graphics passed:',quality,flush=True)
     page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(400);assert page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth');page.locator('#open-phone').click();expect(page.locator('#phone-dialog')).to_be_visible();page.screenshot(path=str(ROOT/'reports/district-phone-mobile.png'));page.keyboard.press('Escape')
    assert not errors,errors;assert not posts,posts
    with urlopen(BASE+'/api/paper') as r:actual=json.load(r);assert not actual['armed'] and actual['events']==[]
    print(f'{len(checks)} interiors passed in this run. No uncaught errors, broker actions, or trading POSTs.',flush=True);browser.close()
  finally:
   server.terminate()
   try:server.wait(timeout=5)
   except subprocess.TimeoutExpired:server.kill();server.wait()

if __name__=='__main__':main()
