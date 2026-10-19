import csv
import hmac
import io
import json
import secrets
import threading
from flask import Flask, Response, abort, jsonify, render_template, request
from .broker import AlpacaPaper, BrokerError
from .config import ROOT, load_settings
from .execution import PaperEngine, Store


def create_app(engine=None, settings=None):
    settings = settings or load_settings()
    app = Flask(__name__, template_folder=str(ROOT / 'templates'), static_folder=str(ROOT / 'static'))
    # Local updates must not pair cached old HTML with a newly extracted city bundle.
    app.config.update(TEMPLATES_AUTO_RELOAD=True, TRUSTED_HOSTS=['127.0.0.1', 'localhost', '[::1]'], MAX_CONTENT_LENGTH=4096,
                      CONTROL_TOKEN=secrets.token_urlsafe(32))
    path = ROOT / 'reports/research.json'
    report = json.loads(path.read_text()) if path.is_file() else None
    engine = engine or PaperEngine(broker=AlpacaPaper(settings.api_key, settings.api_secret),
                                  store=Store(settings.database), eligible=bool(report and report['historical_gate_passed'] and report['selected'] == 'aegis'))
    app.config['ENGINE'] = engine
    refresh_lock = threading.Lock()

    def snapshot():
        return dict(engine.snapshot(), profile=settings.profile, config_source=settings.config_source)

    @app.before_request
    def protect():
        if request.method == 'POST':
            if not hmac.compare_digest(request.headers.get('X-Neon-Token', ''), app.config['CONTROL_TOKEN']):
                abort(403)
            if request.headers.get('Origin') and request.headers['Origin'] != request.host_url.rstrip('/'):
                abort(403)

    @app.after_request
    def headers(response):
        response.headers.update({'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
            'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"})
        return response

    @app.get('/')
    def index():
        return render_template('city.html', token=app.config['CONTROL_TOKEN'])

    @app.get('/dashboard')
    def dashboard():
        return render_template('index.html', token=app.config['CONTROL_TOKEN'])

    @app.get('/api/health')
    def health():
        return jsonify(status='ok', mode='paper-only', research=bool(report), profile=settings.profile)

    @app.get('/api/research')
    def research():
        return jsonify(report) if report else (jsonify(error='Run python -m neonquant research'), 503)

    @app.get('/api/paper')
    def paper():
        return jsonify(snapshot())

    @app.post('/api/paper/<action>')
    def control(action):
        try:
            if action == 'arm':
                engine.arm()
            elif action == 'pause':
                engine.pause()
            elif action == 'refresh':
                if not refresh_lock.acquire(blocking=False):
                    return jsonify(error='Refresh already in progress'), 409
                def refresh():
                    try:
                        engine.tick()
                    finally:
                        refresh_lock.release()
                threading.Thread(target=refresh, daemon=True).start()
            else:
                abort(404)
        except BrokerError as exc:
            return jsonify(error=str(exc)), 409
        return jsonify(snapshot())

    @app.get('/api/export/<strategy>')
    def export(strategy):
        if not report or strategy not in report['candidates']:
            abort(404)
        out = io.StringIO(newline='')
        fields = ['date', 'signal_date', 'symbol', 'side', 'units', 'price', 'notional', 'cost', 'realized_pnl', 'target_weight']
        writer = csv.DictWriter(out, fieldnames=fields)
        writer.writeheader()
        writer.writerows(report['candidates'][strategy]['trades'])
        return Response(out.getvalue(), mimetype='text/csv', headers={'Content-Disposition': f'attachment; filename="{strategy}-historical-trades.csv"'})

    return app
