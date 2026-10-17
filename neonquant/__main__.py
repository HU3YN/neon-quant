import argparse
import threading
import time
import webbrowser
from urllib.request import urlopen
from .config import load_settings


def main():
    parser = argparse.ArgumentParser(description='Neon Quant · research and Alpaca paper dashboard')
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('research')
    serve = sub.add_parser('serve')
    serve.add_argument('--port', type=int)
    serve.add_argument('--env-file')
    serve.add_argument('--browser', action='store_true')
    args = parser.parse_args()
    if args.command == 'research':
        from .research import run_research
        report = run_research()
        print(f"Selected: {report['selected']}; historical gate: {report['historical_gate_passed']}. See reports/RESULTS.md.")
        return
    try:
        settings = load_settings(args.env_file)
        port = args.port if args.port is not None else settings.port
        if not 1024 <= port <= 65535:
            raise ValueError('Port must be between 1024 and 65535')
    except ValueError as exc:
        parser.error(str(exc))
    from waitress import create_server
    from .web import create_app
    app = create_app(settings=settings)
    try:
        server = create_server(app, host='127.0.0.1', port=port, threads=4)
    except OSError:
        parser.error(f'Cannot bind port {port}. Close the other app or select a different NEON_PORT.')
    engine = app.config['ENGINE']
    engine.start()
    print(f'Neon Quant · PAPER ONLY · profile {settings.profile} · {settings.config_source} · port {port} · starts PAUSED', flush=True)
    if args.browser:
        def open_browser():
            url = f'http://127.0.0.1:{port}'
            for _ in range(20):
                try:
                    with urlopen(url + '/api/health', timeout=.5) as response:
                        if response.status == 200:
                            webbrowser.open(url)
                            return
                except OSError:
                    time.sleep(.5)
        threading.Thread(target=open_browser, daemon=True).start()
    try:
        server.run()
    finally:
        engine.stop_event.set()
        server.close()


if __name__ == '__main__':
    main()
