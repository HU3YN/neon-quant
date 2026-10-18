"""Verify complete/mixed city installs and low-cost startup in real Chromium WebGL."""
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
BASE='http://127.0.0.1:18766'


def main():
    with tempfile.TemporaryDirectory() as temp:
        config=Path(temp)/'.env.startup'
        config.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=startup-test\nNEON_PORT=18766\n')
        code='from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; serve(create_app(settings=load_settings(sys.argv[1],root=Path(sys.argv[2]))),host="127.0.0.1",port=18766)'
        server=subprocess.Popen([sys.executable,'-c',code,str(config),temp],cwd=ROOT,stdout=subprocess.DEVNULL)
        try:
            for _ in range(100):
                try:
                    with urlopen(BASE+'/api/health',timeout=.5) as r:assert json.load(r)['profile']=='startup-test'
                    break
                except OSError:time.sleep(.1)
            else:raise AssertionError('Startup test server did not start')
            with sync_playwright() as p:
                browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
                errors=[];posts=[]
                def new_page(width=960,height=640):
                    page=browser.new_page(viewport={'width':width,'height':height})
                    page.add_init_script("localStorage.setItem('neon-city-quality','low')")
                    page.on('pageerror',lambda e:errors.append(str(e)))
                    page.on('request',lambda r:posts.append(r.url) if r.method=='POST' else None)
                    return page
                def remove_jump(route):
                    response=route.fetch();route.fulfill(response=response,body=response.text().replace('<button id="touch-jump">JUMP</button>',''))
                # An optional prior bundle makes the reported regression independently reproducible.
                if len(sys.argv)>1:
                    page=new_page();messages=[];page.on('console',lambda m:messages.append(m.text))
                    page.route(BASE+'/',remove_jump)
                    page.route(BASE+'/static/city.bundle.js',lambda r:r.fulfill(path=sys.argv[1],content_type='text/javascript'))
                    page.goto(BASE+'/');expect(page.locator('#loading-message')).to_contain_text('could not finish loading',timeout=90000)
                    assert any('Cannot set properties of null' in m and 'onclick' in m for m in messages),messages
                    print('Reproduced the reported null.onclick failure with the prior bundle and missing Jump button.',flush=True);page.close()
                page=new_page();page.route(BASE+'/',remove_jump);page.goto(BASE+'/')
                expect(page.locator('#startup-detail')).to_contain_text('missing touch-jump')
                expect(page.locator('#startup-detail')).to_contain_text('checking app files')
                expect(page.locator('#startup-recovery')).to_be_visible();page.close()
                page=new_page()
                def old_schema(route):
                    response=route.fetch();route.fulfill(response=response,body=response.text().replace('data-city-schema="4"',''))
                page.route(BASE+'/',old_schema);page.goto(BASE+'/');expect(page.locator('#startup-detail')).to_contain_text('different app versions');page.close()
                print('Mixed-version and incomplete-template errors are caught before controls initialize.',flush=True)
                page=new_page();page.goto(BASE+'/');expect(page.locator('#enter-city')).to_be_enabled(timeout=90000);page.locator('#enter-city').click()
                state=lambda:page.evaluate('()=>neonCity.snapshot()')
                assert not state()['safeGraphics'] and not state()['postProcessing']
                for quality in ['balanced','high','low']:
                    page.locator('#open-help').click();page.locator('#quality').select_option(quality);page.locator('#help-dialog [data-close]').click();page.wait_for_timeout(800)
                    assert state()['quality']==quality and not state()['contextLost']
                assert state()['renderCalls']>0
                expect(page.locator('#city-equity')).to_have_text('$150,434');page.close()
                print('Complete install started; normal, high and low graphics rendered.',flush=True)
                page=new_page(3840,2160);page.goto(BASE+'/?graphics=safe');expect(page.locator('#enter-city')).to_be_enabled(timeout=90000);page.locator('#enter-city').click();page.wait_for_timeout(800)
                s=page.evaluate('()=>neonCity.snapshot()');assert s['safeGraphics'] and not s['postProcessing'] and not s['reflections'] and s['quality']=='low'
                assert page.locator('#world').evaluate('(c)=>c.width')<=1280
                page.set_viewport_size({'width':960,'height':640});page.locator('#world').focus();page.keyboard.press('Space')
                for _ in range(80):
                    if page.evaluate('()=>neonCity.snapshot().physics.jumps')==1:break
                    page.wait_for_timeout(100)
                else:raise AssertionError('Jump did not work in reduced graphics')
                page.screenshot(path=str(ROOT/'reports/city-safe-startup.png'))
                page.evaluate("()=>document.getElementById('world').dispatchEvent(new Event('webglcontextlost',{cancelable:true}))")
                expect(page.locator('#loading-message')).to_contain_text('graphics context was lost')
                expect(page.locator('#startup-recovery')).to_be_visible();page.close()
                print('Reduced startup skips HDR/reflections, bounds 4K resolution, supports jumping and handles context loss.',flush=True)
                page=new_page();page.route(BASE+'/api/research',lambda r:r.fulfill(status=503,json={'error':'Run python -m neonquant research'}));page.goto(BASE+'/?graphics=safe')
                expect(page.locator('#startup-detail')).to_contain_text('loading trading displays',timeout=90000)
                expect(page.locator('#startup-detail')).to_contain_text('Run python -m neonquant research');page.close()
                assert not errors,errors
                assert not posts,posts
                with urlopen(BASE+'/api/paper') as r:
                    actual=json.load(r);assert not actual['armed'] and actual['events']==[]
                browser.close();print('Startup acceptance passed. Expected failures explain the cause; no uncaught errors or trading requests.',flush=True)
        finally:
            server.terminate()
            try:server.wait(timeout=5)
            except subprocess.TimeoutExpired:server.kill();server.wait()


if __name__=='__main__':main()
