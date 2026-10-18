"""Exercise jump, traffic impacts and recovery through real keyboard/touch input only."""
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
PORT=18765


def main():
    with tempfile.TemporaryDirectory() as temp:
        config=Path(temp)/'.env.gameplay'
        config.write_text(f'APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=gameplay-test\nNEON_PORT={PORT}\n')
        code='from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; serve(create_app(settings=load_settings(sys.argv[1],root=Path(sys.argv[2]))),host="127.0.0.1",port=18765)'
        server=subprocess.Popen([sys.executable,'-c',code,str(config),temp],cwd=ROOT,stdout=subprocess.DEVNULL)
        try:
            for _ in range(100):
                try:
                    with urlopen(f'http://127.0.0.1:{PORT}/api/health',timeout=.5) as r:assert json.load(r)['profile']=='gameplay-test'
                    break
                except OSError:time.sleep(.1)
            else:raise AssertionError('Gameplay test server did not start')
            with sync_playwright() as p:
                browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
                page=browser.new_page(viewport={'width':960,'height':640});errors=[];posts=[]
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('request',lambda r:posts.append(r.url) if r.method=='POST' else None)
                page.add_init_script("localStorage.setItem('neon-city-quality','low')")
                page.goto(f'http://127.0.0.1:{PORT}/');expect(page.locator('#enter-city')).to_be_enabled(timeout=90000);page.locator('#enter-city').click()
                state=lambda:page.evaluate('()=>neonCity.snapshot()')
                def until(predicate,timeout=150):
                    start=time.monotonic()
                    while True:
                        s=state()
                        if predicate(s):return s
                        if time.monotonic()-start>timeout:raise AssertionError(f'Gameplay condition timed out: {s}')
                        page.wait_for_timeout(100)
                def walk(axis,target):
                    page.locator('#world').focus();page.wait_for_timeout(200)
                    before=state()['position'][axis]
                    if abs(before-target)<.2:return
                    positive=before<target;key=('d' if positive else 'a') if axis=='x' else ('s' if positive else 'w')
                    page.keyboard.down('Shift');page.keyboard.down(key)
                    try:until(lambda s:s['position'][axis]>=target-.12 if positive else s['position'][axis]<=target+.12)
                    finally:page.keyboard.up(key);page.keyboard.up('Shift')
                    page.wait_for_timeout(250)
                assert {r['model'] for r in state()['robots']}>={'human','hover','heavy','surveyor','disc','petal','orb','crab','hound'}
                page.locator('#world').focus();page.keyboard.down('Space')
                until(lambda s:s['physics']['jumps']==1)
                peak=0
                def landed(s):
                    nonlocal peak
                    peak=max(peak,s['position']['y'])
                    return s['physics']['grounded'] and peak>1
                until(landed);page.keyboard.up('Space')
                assert peak>2.2 and state()['physics']['jumps']==1
                print('Gravity jump and no held-key autojump passed; apex:',peak,flush=True)
                # Stand in the approaching west lane. A real moving vehicle must cause the fall.
                walk('x',-3.3)
                until(lambda s:s['physics']['impacts']==1)
                until(lambda s:s['physics']['fall']>.8)
                page.screenshot(path=str(ROOT/'reports/city-impact.png'))
                until(lambda s:s['physics']['knockdown']==0 and s['physics']['grounded'])
                print('Moving-car impact, knockback and automatic recovery passed.',flush=True)
                page.locator('#open-help').click();page.locator('#ambient-animation').uncheck();page.locator('#help-dialog [data-close]').click();page.wait_for_timeout(400)
                # Stationary traffic still has a collision body; clear it with a running jump.
                walk('x',-6.4)
                parked=min((c for c in state()['vehicles'] if -7<c['x']<-2 and -85<c['z']<65),key=lambda c:abs(c['z']-state()['position']['z']))
                walk('z',parked['z']);walk('x',-6.3)
                before=state()['physics'];page.locator('#world').focus();page.wait_for_timeout(200)
                page.keyboard.down('Shift');page.keyboard.down('d');page.keyboard.press('Space')
                try:
                    until(lambda s:s['position']['y']>1.7)
                    page.screenshot(path=str(ROOT/'reports/city-jump.png'))
                    until(lambda s:s['position']['x']>.1)
                finally:page.keyboard.up('d');page.keyboard.up('Shift')
                until(lambda s:s['physics']['grounded'] and s['position']['y']<.1)
                assert state()['physics']['impacts']==before['impacts']
                print('Running jump crossed a full car without an impact.',flush=True)
                page.keyboard.press('m');expect(page.locator('#map-dialog')).to_be_visible();snapshot=state()['physics'];page.keyboard.press('Space');page.wait_for_timeout(500);assert state()['physics']==snapshot
                # Space can activate the dialog's focused close button. Escape safely closes it either way.
                page.keyboard.press('Escape');page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(400)
                expect(page.locator('#touch-jump')).to_be_visible();before=state()['physics']['jumps'];page.locator('#touch-jump').click();until(lambda s:s['physics']['jumps']==before+1)
                assert page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth')
                page.screenshot(path=str(ROOT/'reports/city-gameplay-mobile.png'))
                page.set_viewport_size({'width':960,'height':640});page.locator('#open-help').click();page.locator('#quality').select_option('high');page.locator('#help-dialog [data-close]').click();page.wait_for_timeout(1000)
                page.screenshot(path=str(ROOT/'reports/city-v3-high.png'));assert state()['quality']=='high' and not state()['contextLost']
                assert not errors,errors
                assert not posts,posts
                with urlopen(f'http://127.0.0.1:{PORT}/api/paper') as r:
                    actual=json.load(r);assert not actual['armed'] and actual['events']==[]
                browser.close()
                print('Gameplay acceptance passed: four distinct robots, gravity, car contact, recovery, running clearance, modal isolation, touch jump; no JavaScript errors or trading requests.',flush=True)
        finally:
            server.terminate()
            try:server.wait(timeout=5)
            except subprocess.TimeoutExpired:server.kill();server.wait()


if __name__=='__main__':main()
