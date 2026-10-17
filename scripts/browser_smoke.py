"""Starts its own unconfigured test server; never contacts Alpaca."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))


def main():
    with tempfile.TemporaryDirectory() as temp:
        directory = Path(temp)
        config = directory / '.env.browser'
        config.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=browser-check\nNEON_PORT=18761\n')
        # Settings are constructed with an isolated root so test databases never touch user profiles.
        code = 'from pathlib import Path; from neonquant.config import load_settings; from neonquant.web import create_app; from waitress import serve; import sys; s=load_settings(sys.argv[1], root=Path(sys.argv[2])); serve(create_app(settings=s),host="127.0.0.1",port=18761)'
        process = subprocess.Popen([sys.executable, '-c', code, str(config), str(directory)], cwd=ROOT, stdout=subprocess.DEVNULL)
        try:
            for _ in range(50):
                if process.poll() is not None: raise RuntimeError('Test server failed to start')
                try:
                    with urlopen('http://127.0.0.1:18761/api/health', timeout=.5) as response:
                        assert json.load(response)['profile']=='browser-check'
                    break
                except OSError: time.sleep(.1)
            else: raise RuntimeError('Test server did not become healthy')
            with sync_playwright() as p:
                browser = p.chromium.launch(executable_path=shutil.which('chromium') or None, args=['--no-sandbox'])
                page = browser.new_page(viewport={'width':1440,'height':1100}, reduced_motion='reduce')
                errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
                page.goto('http://127.0.0.1:18761')
                page.wait_for_function('document.getElementById("bank-total").textContent.includes("150,434")')
                assert page.locator('#metrics').inner_text().find('15.41%')>=0
                assert 'Invalid Date' not in page.locator('#journal').inner_text()
                page.locator('[data-bot="sentinel"]').click()
                assert '$177,655' in page.locator('#bank-total').inner_text()
                page.locator('[data-bot="aegis"]').click()
                page.locator('#enter-room').click()
                assert page.locator('#room').is_visible()
                assert 'Completed session: 2025-08-29' in page.locator('#signal-date').inner_text()
                page.locator('#trade-filter').select_option('sell')
                assert page.locator('#ledger-body .buy').count()==0
                with page.expect_download() as download:
                    page.locator('#export').click()
                assert download.value.suggested_filename=='aegis-historical-trades.csv'
                page.locator('#settings').click()
                assert '.env.browser' in page.locator('#settings-dialog').inner_text()
                page.locator('#settings-dialog [data-close]').click()
                page.locator('#paper-mode').click()
                assert page.locator('#bank-total').inner_text()=='—'
                assert page.locator('#arm').is_disabled()
                assert 'No verified paper orders' in page.locator('#ledger-body').inner_text()
                assert page.locator('#profile').inner_text()=='browser-check'
                page.locator('#historical-mode').click()
                page.locator('#close-room').click()
                page.locator('#trade-filter').select_option('all')
                page.screenshot(path=str(ROOT/'reports/dashboard-desktop.png'),full_page=True)
                page.set_viewport_size({'width':390,'height':844})
                page.wait_for_timeout(250)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                page.locator('#enter-room').click()
                page.screenshot(path=str(ROOT/'reports/dashboard-mobile.png'),full_page=True)
                assert not errors, errors
                browser.close()
                print('Browser checks passed: historical results, agent selection, interiors, ledger/export, account isolation labels, disconnected paper mode, desktop/mobile layout; no JavaScript errors.')
        finally:
            process.terminate()
            try: process.wait(timeout=5)
            except subprocess.TimeoutExpired: process.kill();process.wait()


if __name__=='__main__':main()
