import io
import json
from urllib.error import HTTPError
import pytest
from neonquant import broker
from neonquant.broker import AlpacaPaper, BrokerError
from neonquant.config import Settings
from neonquant.execution import PaperEngine, Store
from neonquant.web import create_app


def test_adapter_uses_paper_endpoint_and_whole_share_payload(monkeypatch):
    calls=[]
    def fetch(req, timeout):
        calls.append(req)
        return io.BytesIO(b'{"id":"order"}')
    monkeypatch.setattr(broker,'urlopen',fetch)
    b=AlpacaPaper('key','secret');b.submit_order('buy',2,'test-client')
    assert calls[0].full_url=='https://paper-api.alpaca.markets/v2/orders'
    assert json.loads(calls[0].data)=={'symbol':'SPY','side':'buy','qty':'2','type':'market','time_in_force':'day','extended_hours':False,'client_order_id':'test-client'}
    with pytest.raises(BrokerError):b.submit_order('buy',1.5,'test')


def test_broker_errors_do_not_leak_response_or_secrets(monkeypatch):
    def fail(req,timeout):raise HTTPError(req.full_url,403,'TOPSECRET',{},io.BytesIO(b'TOPSECRET'))
    monkeypatch.setattr(broker,'urlopen',fail)
    with pytest.raises(BrokerError, match='HTTP 403') as exc:AlpacaPaper('TOPSECRET','TOPSECRET').account()
    assert 'TOPSECRET' not in str(exc.value)


def test_daily_bar_session_filter_and_adjustment_request(monkeypatch):
    b=AlpacaPaper('key','secret');calls=[]
    def request(path,**kwargs):
        calls.append(kwargs)
        return {'bars':[{'t':'2025-08-28T04:00:00Z','o':100,'h':101,'l':99,'c':100,'v':5}, {'t':'2025-08-29T04:00:00Z','o':100,'h':101,'l':99,'c':100,'v':5}]}
    monkeypatch.setattr(b,'_request',request)
    bars=b.daily_bars('2025-08-28')
    assert len(bars)==1 and str(bars.index[0].date())=='2025-08-28'
    assert calls[0]['query']['adjustment']=='all' and calls[0]['query']['feed']=='iex'


@pytest.fixture
def app(tmp_path):
    settings=Settings('separate',8766,tmp_path/'paper.sqlite','.env.separate','LOCALKEY','LOCALSECRET')
    engine=PaperEngine(broker=AlpacaPaper('',''),store=Store(settings.database),eligible=True)
    return create_app(engine,settings)


def test_web_security_and_no_secret_exposure(app):
    c=app.test_client()
    assert c.get('/').status_code==200
    assert c.get('/.env').status_code==404
    assert c.get('/api/health',headers={'Host':'evil.example'}).status_code==400
    assert c.post('/api/paper/pause').status_code==403
    token=app.config['CONTROL_TOKEN']
    assert c.post('/api/paper/pause',headers={'X-Neon-Token':token,'Origin':'https://evil.example'}).status_code==403
    response=c.post('/api/paper/pause',headers={'X-Neon-Token':token})
    assert response.status_code==200 and response.json['profile']=='separate'
    assert c.post('/api/paper/arm',headers={'X-Neon-Token':token}).status_code==409
    assert 'LOCALKEY' not in c.get('/api/paper').text
    assert 'LOCALSECRET' not in c.get('/').text
    assert c.get('/api/health').json['mode']=='paper-only'
    assert "frame-ancestors 'none'" in response.headers['Content-Security-Policy']


def test_historical_export_matches_report(app):
    c=app.test_client();report=c.get('/api/research').json
    exported=c.get('/api/export/aegis')
    assert exported.status_code==200
    assert len(exported.text.strip().splitlines())==len(report['candidates']['aegis']['trades'])+1
    assert c.get('/api/export/invalid').status_code==404


def test_city_bundle_and_classic_dashboard_are_local_and_available(app):
    c=app.test_client()
    city=c.get('/');classic=c.get('/dashboard')
    assert city.status_code==200 and classic.status_code==200
    assert 'city.bundle.js' in city.text and 'id="world"' in city.text
    assert 'id="bank-total"' in classic.text
    assert c.get('/static/city.bundle.js').status_code==200
    assert c.get('/static/city.css').status_code==200
    assert 'MIT License' in c.get('/static/licenses/three.txt').text
    assert "script-src 'self'" in city.headers['Content-Security-Policy']
    assert 'unsafe-eval' not in city.headers['Content-Security-Policy']
    assert "media-src 'self' blob:" in city.headers['Content-Security-Policy']


def test_changed_templates_reload_in_running_local_app(app, tmp_path):
    import os
    from jinja2 import FileSystemLoader
    template=tmp_path/'city.html'
    template.write_text('<body>Original city</body>')
    app.jinja_loader=FileSystemLoader(tmp_path)
    client=app.test_client()
    assert 'Original city' in client.get('/').text
    before=template.stat().st_mtime
    template.write_text('<body><button id="touch-jump">JUMP</button></body>')
    os.utime(template,(before+2,before+2))
    assert 'id="touch-jump"' in client.get('/').text
