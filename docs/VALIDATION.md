# Reconstruction validation — October 17, 2026

The earlier cloud source and ZIP were absent when this workspace was inspected. The application was reconstructed from the recorded design and code. This is a tested reconstruction, not a claim that all files are byte-identical to the earlier version.

Executed in the current Linux workspace:

- `bash scripts/setup.sh`: pinned installation, verified historical data, research generation and **47 tests passed**.
- `python scripts/browser_smoke.py`: desktop 1440×1100 and mobile 390×844 checks passed. Historical values, bot selection, tower interiors, trigger dates, trade filtering, CSV download, settings/profile labels and disconnected paper mode were verified. No JavaScript errors or mobile document overflow. Screenshots were generated and the desktop screenshot was visually inspected; a journal timestamp display bug found during inspection was corrected and rechecked.
- Real CLI process test: two blank-key profiles served separate ports/databases; a pause event in one did not appear in the other. A third process targeting an occupied port exited with an error before starting a worker.
- All pinned runtime dependencies downloaded successfully as Python 3.12 Windows x64 compatible wheels using pip's cross-platform binary-only download mode.
- Reproduced Aegis evaluation: final equity **$150,433.563646**, net profit **$50,433.563646**, CAGR **5.488225%**, max drawdown **−15.406264%**, **152** transactions. Source hashes and independent overlapping-return checks passed. No parameters were retuned.

Tests cover signal causality and next-session execution, cash/P&L/annual-return reconciliation, passive benchmark reconciliation, invalid price rejection, allocation limits, isolated `.env` parsing, no credential inheritance or UI leakage, immutable account bindings, atomic daily intent reservation, uncertain-submission reconciliation without resubmission, pause during refresh, stale quotes, existing orders, drawdown halt, elapsed execution windows, fixed paper endpoint, host/CSRF controls and CSV export.

Not verified: native Windows `.bat` execution, authenticated Alpaca connectivity, actual broker order acceptance/fills, future profitability, or recovery in a newly published cloud environment. No account credentials were supplied and no broker orders were sent. Local package creation and saved environment configuration do not mean GitHub publication or a downloadable chat attachment.

## Meridian city update — October 17, 2026

The landing page is now an explorable WebGL 2 city. The existing dashboard is retained at `/dashboard`; trading strategy, broker adapter and execution rules were not changed.

Executed for the city update:

- **48 Python tests passed**, including account isolation, real two-process CLI startup, execution safeguards, retained historical metrics, local city assets and the unchanged CSP protections.
- **5 JavaScript navigation tests passed**: sprint tunneling prevention, sliding along walls, closed/open door collision, camera obstruction and proximity-based interactions.
- `npm ci --cache /tmp/neon-npm-cache --no-audit --no-fund`, `npm run build`, and `npm test` passed using the committed lockfile. The compiled runtime is included, so Windows users do not need Node.js.
- `scripts/city_smoke.py` passed in real Chromium WebGL using SwiftShader. It walked a character with actual keyboard input through Aegis, Sentinel, Vector and Central Bank, opened the doors, crossed the thresholds and inspected each terminal. It verified historical values and CSV downloads, day/night state, camera orbit, connected/disconnected labels, escaped broker text, explicit two-step authorization using intercepted browser fixtures, modal input isolation, the 390×844 mobile HUD and context-loss fallback. There were no JavaScript errors or external asset requests. The real blank-key server remained unarmed with no account events.
- The retained `scripts/browser_smoke.py` passed for the classic dashboard at desktop and mobile sizes.
- High graphics rendered with bloom and shadows without losing its WebGL context. Street and lab screenshots were visually reviewed. The screen-frame occlusion and doorway-graffiti overlap found during review were corrected before the successful full walkthrough.
- A subsequent targeted skyward-orbit check passed after extending upward camera movement: the scene rendered without JavaScript errors and the camera remained above the ground. The default walking/orbit behavior is unchanged. Mobile and skyline screenshots were visually inspected.
- Source and Windows archive checks confirmed inclusion of the compiled engine, city source, styles, templates and Three.js MIT license. Real `.env` credentials, account databases, `node_modules` and virtual environments are excluded; the optional distribution ZIP inserts a blank template.

Rendering was tested with software graphics, which was slow (approximately 1–3 FPS in observed runs), not a Windows GPU. Native hardware performance remains unverified. Use hardware-accelerated Edge/Chrome and adjust quality as needed. The city is a procedural, stylized browser environment; it does not claim GTA-scale content or photorealistic production assets. The model results remain historical, and authenticated Alpaca integration still requires the user's local paper account.
