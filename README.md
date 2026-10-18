# Neon Quant

A local Python trading research and **Alpaca paper-trading** app with an explorable third-person cyberpunk district. Walk a human character through neon streets, open the lab doors, meet the robot operators and inspect trading data on their wall screens. The original dashboard remains available through **Dashboard** in the city header.

**City controls:** WASD to walk, drag to look, Shift to run, E to open doors or inspect terminals, M for the district map. Day/night and graphics controls are in the top bar. Read [the city guide](docs/CITY.md) for controls, hardware requirements and limitations. The bundled 3D engine needs WebGL 2; Windows users do not need Node.js.

![Meridian Avenue, with the human character, traffic and lab entrances](docs/images/meridian-street.png)

![Inside Aegis, with ceiling machinery, the robot desk and actual research displays](docs/images/aegis-lab.png)

**Windows:** follow [docs/WINDOWS.md](docs/WINDOWS.md). Install Python 3.12, extract this project, copy `.env.example` to `.env`, then double-click `launch.bat`. Blank keys work for historical research. The UI opens in your browser; keep the console running.

Each selected `.env` exclusively owns its credentials. Use unique `NEON_PROFILE` and `NEON_PORT` values for separate accounts; `launch-second.bat` uses `.env.second`. Credentials are never returned through the UI or committed. Only Aegis executes paper orders; Sentinel and Vector are research comparisons. All execution starts paused and uses a fixed paper hostname.

## Historical evidence

Aegis was selected on 2010–2017 validation data. Its fixed 2018–August 2025 evaluation grew $100,000 to **$150,433.56**, after 10 bps per side, with **5.49% CAGR** and **15.41% maximum drawdown**. It remained profitable in higher-cost stress tests. It underperformed passive SPY's return and Sharpe, and future profitability is unknown.

Read [the research](docs/RESEARCH.md), [fixed protocol](docs/PROTOCOL.md), and [results](reports/RESULTS.md). The full ledger is in `reports/research.json` and can be exported from the dashboard. Historical adjusted units are not actual broker fills. Current account data is displayed separately.

## Development

```bash
bash scripts/setup.sh
.venv/bin/python -m neonquant serve
```

The setup script installs pinned dependencies, verifies source hashes, reproduces research and runs the tests. Optional browser validation (Chromium or Playwright Chromium required):

```bash
.venv/bin/python scripts/browser_smoke.py
```

Use `python -m neonquant serve --env-file .env.second` for an explicit profile. Missing selected files fail closed. The server binds only to loopback and refuses an occupied port before starting the worker. State persists in `data/paper.sqlite` or `data/accounts/PROFILE.sqlite`; preserve those files across updates. Each database binds to one account identity and records intents before submission. Uncertain submissions are never blindly retried.

The app must remain open and the PC awake during 09:35–10:00 New York time. Pause and process shutdown do not cancel existing broker orders or liquidate positions. Authenticated Alpaca connectivity and native Windows launch must be verified on the user's machine; automated tests use an isolated fake broker and never submit real orders.

This source was reconstructed after an earlier cloud workspace reset. Current validation results are recorded in [docs/VALIDATION.md](docs/VALIDATION.md). No GitHub publication is implied by files existing in this workspace.

The city now includes Space-to-jump movement, vehicle knockback and recovery, four distinct street robot designs, corrected seated analysts, and richer neon architecture. See [city controls and physics](docs/CITY.md#movement-traffic-and-the-robot-population).
