"""Real Chromium UI acceptance; temporary test hooks never enter the shipped bundle."""
import json,shutil,subprocess,sys,tempfile,time
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright,expect
from city_expansion_smoke import HOOK
ROOT=Path(__file__).resolve().parents[1]
BASE='http://127.0.0.1:18769'
EXTRA=r'''
window.__experience={
 foods:VENUES.flatMap(v=>(v.menu||[]).filter(i=>i.type==='food').map(i=>({venue:v.id,id:i.id}))).filter((x,i,a)=>a.findIndex(y=>foodKind(y.id)===foodKind(x.id))===i),
 tickMeal(){for(let i=0;i<40;i++){player.animate(time,0,pose?.previous?.type==='sit');if(eating.update(.1))pose=pose?.previous||null;}},
 mealView(){yaw=.7;pitch=.23;distance=2.6;},
 bankWalk(){stand();place({x:61,y:.23,z:-52});const heights=[];for(let i=0;i<60;i++){physics.advance(.05,{x:1.5,z:0},{solids:world.solids,groundHeight:world.groundHeight,ceilingHeight:world.ceilingHeight});heights.push(physics.y);}return {heights,x:physics.x,y:physics.y};},
 paint:()=>({player:carModel.paint.color.getHexString(),traffic:world.traffic.cars.map(c=>c.paint.color.getHexString())}),
 carView(){stand();place({x:90,y:.23,z:50});Object.assign(car,{active:true,x:94,z:46,angle:.7});yaw=-.65;pitch=.05;distance=7;},
};
'''
def main():
 with tempfile.TemporaryDirectory() as td:
  temp=Path(td);config=temp/'.env';config.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=experience-test\nNEON_PORT=18769\n')
  source=(ROOT/'frontend/city/main.js').read_text();marker='  // Read-only diagnostics support reproducible browser acceptance checks; no trade or movement hooks.'
  source="import {foodKind} from './food.js';\n"+source.replace(marker,HOOK+EXTRA+'\n'+marker)
  entry=temp/'main.js';entry.write_text(source);bundle=temp/'test.js'
  build="import {build} from 'esbuild';import fs from 'node:fs';await build({stdin:{contents:fs.readFileSync(process.argv[1],'utf8'),resolveDir:process.cwd()+'/frontend/city'},bundle:true,format:'esm',outfile:process.argv[2]});"
  subprocess.run(['node','--input-type=module','-e',build,str(entry),str(bundle)],cwd=ROOT,check=True)
  code='from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; serve(create_app(settings=load_settings(sys.argv[1],root=Path(sys.argv[2]))),host="127.0.0.1",port=18769)'
  server=subprocess.Popen([sys.executable,'-c',code,str(config),td],cwd=ROOT,stdout=subprocess.DEVNULL)
  try:
   for _ in range(100):
    try:
     with urlopen(BASE+'/api/health',timeout=.5) as r:assert json.load(r)['profile']=='experience-test'
     break
    except OSError:time.sleep(.1)
   with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':960,'height':640});errors=[];posts=[]
    page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:print('BROWSER:',m.text[:350],flush=True) if m.type=='error' else None);page.on('request',lambda r:posts.append(r.url) if r.method=='POST' else None)
    page.route(BASE+'/static/city.bundle.js',lambda r:r.fulfill(path=str(bundle),content_type='text/javascript'))
    page.goto(BASE+'/?graphics=safe');page.wait_for_function("()=>window.neonCity || !document.getElementById('startup-diagnostics').hidden",timeout=120000);assert page.locator('#startup-diagnostics').is_hidden(),page.locator('#startup-detail').inner_text();expect(page.locator('#enter-city')).to_be_enabled(timeout=120000);page.locator('#enter-city').click();state=lambda:page.evaluate('()=>neonCity.snapshot()')
    page.locator('#open-help').click();page.locator('#ambient-animation').uncheck();page.locator('#help-dialog [data-close]').click()
    page.keyboard.press('c');page.keyboard.press('2');page.wait_for_function("()=>neonCity.snapshot().view==='first' && neonCity.snapshot().combat.handGap<0.001")
    page.mouse.move(480,320);page.mouse.down(button='right');page.wait_for_function('()=>neonCity.snapshot().aiming');page.screenshot(path=str(ROOT/'reports/experience-first-person.png'));aimShots=state()['combat']['shots'];page.mouse.down(button='left');page.mouse.up(button='left');page.wait_for_function('(n)=>neonCity.snapshot().combat.shots>n',arg=aimShots);assert state()['aiming'];page.mouse.up(button='right');page.wait_for_function('()=>!neonCity.snapshot().aiming')
    page.wait_for_timeout(300);page.evaluate('()=>new Promise(done=>{let n=4;const tick=()=>--n?requestAnimationFrame(tick):done();requestAnimationFrame(tick);})');shots=state()['combat']['shots'];page.mouse.click(480,320);page.wait_for_function('(n)=>neonCity.snapshot().combat.shots>n',arg=shots);page.keyboard.press('r');assert state()['combat']['reloading'];print('Reload started:',state()['fps'],'FPS /',state()['renderCalls'],'draw calls',flush=True);page.wait_for_function('()=>!neonCity.snapshot().combat.reloading',timeout=60000);assert state()['combat']['handGap']<.001
    page.keyboard.press('1');page.mouse.down(button='right');page.wait_for_timeout(1000);page.screenshot(path=str(ROOT/'reports/experience-rifle-aim.png'));page.mouse.up(button='right');page.keyboard.press('c');page.keyboard.press('3');print('First/third person, ADS, firing, reload and hand attachment passed.',flush=True)
    page.keyboard.press('p');page.locator('#car-paint').fill('#ee5500');page.locator('[data-game="paint"]').click();page.locator('#paint-target').select_option('all');page.locator('#car-paint').fill('#8844cc');page.locator('[data-game="paint"]').click();page.locator('#paint-target').select_option('car-3');page.locator('#car-paint').fill('#00bbcc');page.locator('[data-game="paint"]').click();paint=page.evaluate('()=>__experience.paint()');assert paint['player']=='ee5500' and paint['traffic'][3]=='00bbcc' and paint['traffic'][0]=='8844cc';page.keyboard.press('Escape');print('Player, all traffic and individual traffic paint controls passed.',flush=True)
    foods=page.evaluate('()=>__experience.foods');assert len(foods)==19
    for item in ([] if '--controls' in sys.argv else foods):
     page.evaluate('([v])=>__expansion.target("venue",v)',[item['venue']]);page.wait_for_timeout(200);page.keyboard.press('e');expect(page.locator('#venue-dialog')).to_be_visible();page.locator('[data-game="buy"][data-value="'+item['id']+'"]').click();page.locator('[data-game="eat"]').last.click();expect(page.locator('#venue-dialog')).not_to_be_visible();expect(page.locator('#phone-dialog')).not_to_be_visible();assert state()['eating'] is not None,item
     if item['id'] in ['ramen','burger','matcha']:
      page.evaluate('()=>__experience.mealView()');page.wait_for_timeout(600);page.screenshot(path=str(ROOT/('reports/experience-'+item['id']+'.png')))
     page.evaluate('()=>__experience.tickMeal()');assert state()['eating'] is None and not state()['game']['inventory'],item
    print('Food loop previously verified; focused controls pass.' if '--controls' in sys.argv else 'All 19 food kinds: ordered, consumed once, menus closed and animation completed.',flush=True)
    page.evaluate('()=>__expansion.target("venue","food")');page.wait_for_timeout(200);page.keyboard.press('e');page.locator('[data-game="buy"][data-value="ramen"]').click();page.locator('[data-game="sit"]').click();page.wait_for_function("()=>neonCity.snapshot().pose==='sit'");page.keyboard.press('e');page.locator('[data-game="eat"]').click();expect(page.locator('#venue-dialog')).not_to_be_visible();assert state()['pose']=='eat';page.keyboard.press('Space');assert state()['pose'] is None and state()['eating'] is None
    page.evaluate('()=>__expansion.target("venue","tea")');page.wait_for_timeout(200);page.keyboard.press('e');page.locator('[data-game="buy"][data-value="matcha"]').click();page.keyboard.press('Escape');page.keyboard.press('p');page.locator('#phone-content [data-game="eat"]').click();expect(page.locator('#phone-dialog')).not_to_be_visible();page.evaluate('()=>__experience.tickMeal()');assert not state()['game']['inventory'];print('Seated meal, cancellation and phone consumption passed.',flush=True)
    bank=page.evaluate('()=>__experience.bankWalk()');assert bank['x']>65 and abs(bank['y']+2.7)<.05,bank;assert max(bank['heights'])<.3 and min(bank['heights'])>-2.8,bank;page.evaluate('()=>__expansion.view(66,-2.7,-103,.4)');page.wait_for_timeout(1200);page.screenshot(path=str(ROOT/'reports/experience-river.png'));assert state()['position']['y']<-.5
    page.evaluate('()=>__experience.carView()');page.wait_for_timeout(600);page.screenshot(path=str(ROOT/'reports/experience-hypercar.png'));print('Walkable bank slope and below-bridge promenade passed.',flush=True)
    stats=page.evaluate('()=>__expansion.step(120)');assert stats['visits']>0 and stats['drops']>0 and page.evaluate('()=>__expansion.audit().finite'),stats;print('Autonomous city after 120 seconds:',stats,flush=True)
    page.reload();expect(page.locator('#enter-city')).to_be_enabled(timeout=120000);assert state()['paint']['player']=='#ee5500';assert state()['paint']['traffic']['car-3']=='#00bbcc';assert not errors,errors;assert not posts,posts;print('Reload persistence, no uncaught errors and no trading requests passed.',flush=True);browser.close()
  finally:
   server.terminate()
   try:server.wait(timeout=5)
   except subprocess.TimeoutExpired:server.kill();server.wait()
if __name__=='__main__':main()
