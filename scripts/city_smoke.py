"""Real WebGL + keyboard acceptance checks in a disposable, blank-key app instance."""
import json
import re
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]


def main():
    with tempfile.TemporaryDirectory() as temp:
        directory=Path(temp);config=directory/'.env.city-test'
        config.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=city-test\nNEON_PORT=18763\n')
        code='from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; s=load_settings(sys.argv[1],root=Path(sys.argv[2])); serve(create_app(settings=s),host="127.0.0.1",port=18763)'
        server=subprocess.Popen([sys.executable,'-c',code,str(config),str(directory)],cwd=ROOT,stdout=subprocess.DEVNULL)
        try:
            for _ in range(100):
                if server.poll() is not None:raise RuntimeError('City test server exited')
                try:
                    with urlopen('http://127.0.0.1:18763/api/health',timeout=.5) as response:assert json.load(response)['profile']=='city-test'
                    break
                except OSError:time.sleep(.1)
            else:raise RuntimeError('City test server never became healthy')
            with sync_playwright() as p:
                browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
                page=browser.new_page(viewport={'width':960,'height':640},device_scale_factor=1)
                page.add_init_script("localStorage.setItem('neon-city-quality','low')")
                errors=[];posts=[];external=[]
                page.on('pageerror',lambda error:errors.append(str(error)))
                page.on('request',lambda req:posts.append(req.url) if req.method=='POST' else None)
                page.on('request',lambda req:external.append(req.url) if not req.url.startswith('http://127.0.0.1:18763/') else None)
                page.goto('http://127.0.0.1:18763/')
                expect(page.locator('#enter-city')).to_be_enabled(timeout=90000)
                page.screenshot(path=str(ROOT/'reports/city-welcome.png'))
                page.locator('#enter-city').click();expect(page.locator('#city-equity')).to_be_visible()
                expect(page.locator('#city-equity')).to_have_text('$150,434')
                state=lambda:page.evaluate('() => window.neonCity.snapshot()')
                print('City initialized:',state(),flush=True)
                assert not state()['data']['armed'] and not external
                page.screenshot(path=str(ROOT/'reports/city-night.png'))
                page.locator('#day-toggle').click()
                assert state()['day']
                page.wait_for_timeout(1500);page.screenshot(path=str(ROOT/'reports/city-day.png'))
                page.locator('#day-toggle').click()

                # Isolate data/door acceptance from moving traffic; gameplay is exercised separately.
                page.locator('#open-help').click();page.locator('#ambient-animation').uncheck()
                page.locator('#help-dialog [data-close]').click()

                def walk(axis,target,timeout=150):
                    page.bring_to_front()
                    assert page.locator('dialog[open]').count()==0,'Walk requested while a dialog is open'
                    page.locator('#world').focus()
                    page.wait_for_timeout(180)
                    before=state()['position'][axis]
                    if abs(before-target)<.5:return
                    positive=target>before;key=('d' if positive else 'a') if axis=='x' else ('s' if positive else 'w')
                    page.keyboard.down('Shift');page.keyboard.down(key)
                    start=time.monotonic();last_progress=start;previous=before
                    try:
                        while True:
                            value=state()['position'][axis]
                            if (positive and value>=target-.35) or (not positive and value<=target+.35):break
                            if time.monotonic()-start>timeout:raise AssertionError(f'Movement blocked on {axis}: {value} -> {target}; {state()}')
                            if abs(value-previous)>.1:previous=value;last_progress=time.monotonic()
                            elif time.monotonic()-last_progress>2:
                                # Parked vehicles remain solid. Use the real jump key to clear them.
                                page.keyboard.press('Space');last_progress=time.monotonic()
                            # Real held keys repeat. This also avoids racing the asynchronous dialog
                            # close event, which deliberately clears any pre-existing movement keys.
                            page.keyboard.down('Shift');page.keyboard.down(key)
                            page.wait_for_timeout(120)
                    finally:page.keyboard.up(key);page.keyboard.up('Shift')
                    print('Walked',axis,round(state()['position'][axis],2),flush=True)

                # Approach on foot, open the physical door, cross the threshold, inspect actual screens.
                walk('z',5);walk('x',12.6)
                assert state()['interaction']=='aegis'
                page.keyboard.press('e')
                page.wait_for_timeout(1800)
                assert next(d for d in state()['doorStates'] if d['id']=='aegis')['open']
                walk('x',21)
                assert state()['inside']=='aegis'
                # Orbit toward the room using the same pointer input available to a user.
                page.mouse.move(250,260);page.mouse.down();page.mouse.move(774,260,steps=10);page.mouse.up()
                assert abs(state()['yaw']+1.572)<.02,'Camera drag did not reach the canvas'
                page.wait_for_timeout(1200);page.screenshot(path=str(ROOT/'reports/city-aegis-interior.png'))
                page.keyboard.press('e');expect(page.locator('#terminal-dialog')).to_be_visible()
                expect(page.locator('#terminal-metrics')).to_contain_text('$150,434')
                expect(page.locator('#terminal-signals')).to_contain_text('2025-08-29')
                expect(page.locator('#arm-account')).to_be_disabled()
                page.screenshot(path=str(ROOT/'reports/city-terminal.png'))
                with page.expect_download() as download:page.locator('#terminal-export').click()
                assert download.value.suggested_filename=='aegis-historical-trades.csv'
                assert not posts,'Exploration unexpectedly sent a trading-control POST'
                # Exercise connected-account rendering and two-step authorization with browser-only
                # fixtures. All control requests in this block are intercepted; no server is armed.
                report=json.loads((ROOT/'reports/research.json').read_text())
                fixture={'connected':True,'configured':True,'checks_passed':True,'eligible':True,'armed':False,
                    'strategy':'aegis','mode':'paper','profile':'paper-fixture','config_source':'.env.fixture',
                    'status':'Connected · paused','account':{'equity':'101250','last_equity':'100000','cash':'25000'},
                    'signal':report['signals']['aegis'],'orders':[{'symbol':'SPY','side':'buy','qty':'2','filled_qty':'1',
                    'filled_avg_price':'600','status':'<b>fixture-status</b>','submitted_at':'2025-08-29T14:00:00Z'}],
                    'positions':[],'price':600,'price_time':'2025-08-29T14:00:00Z','drawdown':-.02,
                    'updated':'2025-08-29T14:00:00Z','events':[],
                    'portfolio':{'equity':[100000,101250],'timestamp':[1756375200,1756461600]}}
                mocked=[]
                token=page.locator('meta[name="neon-token"]').get_attribute('content')
                def account_fixture(route):
                    request=route.request
                    if request.method=='POST':
                        assert request.headers['x-neon-token']==token
                        action=request.url.rsplit('/',1)[-1];mocked.append(action)
                        if action=='arm':fixture['armed']=True;fixture['status']='Fixture armed'
                        if action=='pause':fixture['armed']=False;fixture['status']='Fixture paused'
                    route.fulfill(json=fixture)
                paper_pattern=re.compile(r'.*/api/paper(?:/[^/?]+)?$')
                page.route(paper_pattern,account_fixture)
                page.locator('#refresh-account').click();expect(page.locator('#arm-account')).to_be_enabled()
                page.locator('#terminal-dialog [data-close]').click();page.locator('#paper-mode').click()
                expect(page.locator('#city-equity')).to_have_text('$101,250')
                page.keyboard.press('e');expect(page.locator('#terminal-dialog')).to_be_visible()
                expect(page.locator('#terminal-metrics')).to_contain_text('$101,250')
                expect(page.locator('#terminal-trades')).to_contain_text('<b>fixture-status</b>')
                assert page.locator('#terminal-trades b').count()==0,'Broker text became HTML'
                page.locator('#arm-account').click();expect(page.locator('#arm-dialog')).to_be_visible()
                assert 'arm' not in mocked
                page.locator('#arm-dialog [data-close]').click();assert 'arm' not in mocked
                page.locator('#arm-account').click();page.locator('#confirm-arm').click()
                expect(page.locator('#terminal-paper-status')).to_have_text('Fixture armed')
                assert mocked.count('arm')==1
                page.locator('#pause-account').click();expect(page.locator('#terminal-paper-status')).to_have_text('Fixture paused')
                page.unroute(paper_pattern,account_fixture)
                page.locator('#refresh-account').click();expect(page.locator('#arm-account')).to_be_disabled()
                page.locator('#terminal-dialog [data-close]').click();page.locator('#history-mode').click()
                page.keyboard.press('e');expect(page.locator('#terminal-dialog')).to_be_visible()
                page.locator('#terminal-dialog [data-close]').click()
                # Restore the camera heading, then leave the same doorway on foot.
                page.mouse.move(774,260);page.mouse.down();page.mouse.move(250,260,steps=10);page.mouse.up()
                assert abs(state()['yaw'])<.02
                walk('x',10.8);assert state()['inside'] is None
                walk('x',3);walk('z',-8);walk('x',-12.6)
                assert state()['interaction']=='sentinel'
                page.keyboard.press('e');page.wait_for_timeout(1500);walk('x',-21)
                assert state()['inside']=='sentinel'
                page.keyboard.press('e');expect(page.locator('#terminal-dialog')).to_be_visible()
                expect(page.locator('#terminal-context')).to_contain_text('SENTINEL')
                expect(page.locator('#terminal-metrics')).to_contain_text('$177,655')
                page.locator('#terminal-dialog [data-close]').click()
                walk('x',-10.8);walk('x',3);walk('z',-33);walk('x',12.6)
                assert state()['interaction']=='vector'
                page.keyboard.press('e');page.wait_for_timeout(1500);walk('x',21)
                assert state()['inside']=='vector'
                page.keyboard.press('e');expect(page.locator('#terminal-context')).to_contain_text('VECTOR')
                expect(page.locator('#terminal-metrics')).to_contain_text('$176,782')
                page.locator('#terminal-dialog [data-close]').click()
                walk('x',10.8);walk('x',0);walk('z',-53.5)
                assert state()['interaction']=='bank'
                page.keyboard.press('e');page.wait_for_timeout(1500);walk('z',-62)
                assert state()['inside']=='bank'
                page.keyboard.press('e');expect(page.locator('#terminal-context')).to_contain_text('CENTRAL BANK')
                expect(page.locator('#terminal-metrics')).to_contain_text('$150,434')
                page.locator('#terminal-dialog [data-close]').click()

                # Unconfigured paper mode must not show the historical balance as account money.
                page.locator('#paper-mode').click();expect(page.locator('#city-equity')).to_have_text('—')
                assert state()['data']['mode']=='paper' and not state()['data']['connected']
                page.locator('#history-mode').click()
                page.keyboard.press('m');expect(page.locator('#map-dialog')).to_be_visible()
                before=state()['position'];page.keyboard.down('w');page.wait_for_timeout(500);page.keyboard.up('w')
                assert state()['position']==before,'Modal did not stop movement'
                page.locator('[data-destination="bank"]').click();expect(page.locator('#objective-title')).to_contain_text('Central Bank')
                page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(700)
                assert page.evaluate('() => document.documentElement.scrollWidth <= innerWidth')
                expect(page.locator('#move-pad')).to_be_visible()
                page.screenshot(path=str(ROOT/'reports/city-mobile.png'))
                # A lost graphics context should offer the working classic dashboard instead of a blank page.
                page.evaluate("() => document.getElementById('world').dispatchEvent(new Event('webglcontextlost',{cancelable:true}))")
                expect(page.locator('#loading-message')).to_contain_text('graphics context was lost')
                expect(page.locator('#loading a[href="/dashboard"]')).to_be_visible()
                assert sum(url.endswith('/arm') for url in posts)==1 and mocked.count('arm')==1
                with urlopen('http://127.0.0.1:18763/api/paper') as response:
                    actual=json.load(response)
                    assert not actual['armed'] and actual['events']==[],'Mocked controls reached the real engine'
                assert not errors,errors
                browser.close()
                print('City acceptance passed: real WebGL rendering, day/night, keyboard navigation, all four buildings, historical CSV, connected/disconnected account labels, escaped broker text, mocked two-step arm/pause controls, modal input isolation, mobile HUD, context-loss fallback; no external assets, no JavaScript errors, real engine stayed unarmed.',flush=True)
        finally:
            server.terminate()
            try:server.wait(timeout=5)
            except subprocess.TimeoutExpired:server.kill();server.wait()


if __name__=='__main__':main()
