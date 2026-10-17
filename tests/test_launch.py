"""Exercise real CLI processes with blank credentials and disposable source copies."""
import json
import re
import shutil
import socket
import subprocess
import sys
import time
from urllib.request import Request, urlopen
from neonquant.config import ROOT


def free_port():
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        return sock.getsockname()[1]


def test_two_cli_accounts_are_isolated_and_collision_refuses_startup(tmp_path):
    for folder in ('neonquant', 'templates', 'static', 'reports'):
        shutil.copytree(ROOT / folder, tmp_path / folder, ignore=shutil.ignore_patterns('__pycache__', '*.png'))
    ports = [free_port(), free_port()]
    while ports[0] == ports[1]: ports[1] = free_port()
    procs=[]
    try:
        for i, port in enumerate(ports):
            config=tmp_path/f'.env.{i}'
            config.write_text(f'APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\nNEON_PROFILE=account-{i}\nNEON_PORT={port}\n')
            procs.append(subprocess.Popen([sys.executable,'-m','neonquant','serve','--env-file',str(config)],cwd=tmp_path,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True))
            for _ in range(100):
                if procs[-1].poll() is not None: raise AssertionError(procs[-1].communicate())
                try:
                    with urlopen(f'http://127.0.0.1:{port}/api/health',timeout=.5) as response:
                        assert json.load(response)['profile']==f'account-{i}'
                    break
                except OSError:time.sleep(.05)
            else:raise AssertionError('CLI server never became healthy')
        with urlopen(f'http://127.0.0.1:{ports[0]}/') as response:
            token=re.search(r'name="neon-token" content="([^"]+)"',response.read().decode())[1]
        request=Request(f'http://127.0.0.1:{ports[0]}/api/paper/pause',data=b'',headers={'X-Neon-Token':token})
        with urlopen(request) as response:
            data=json.load(response)
            assert data['profile']=='account-0' and len(data['events'])==1
        with urlopen(f'http://127.0.0.1:{ports[1]}/api/paper') as response:
            data=json.load(response)
            assert data['profile']=='account-1' and data['events']==[] and not data['armed']
        collision=subprocess.run([sys.executable,'-m','neonquant','serve','--env-file',str(tmp_path/'.env.1'),'--port',str(ports[0])],cwd=tmp_path,capture_output=True,text=True,timeout=10)
        assert collision.returncode==2 and 'Cannot bind port' in collision.stderr
        assert 'starts PAUSED' not in collision.stdout
        assert (tmp_path/'data/accounts/account-0.sqlite').exists()
        assert (tmp_path/'data/accounts/account-1.sqlite').exists()
    finally:
        for proc in procs:
            proc.terminate()
        for proc in procs:
            try:proc.communicate(timeout=5)
            except subprocess.TimeoutExpired:proc.kill();proc.communicate()
