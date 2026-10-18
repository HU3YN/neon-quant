# Meridian: the explorable trading district

The launcher now opens a real WebGL 2, third-person city. The existing dashboard remains available at `/dashboard` and through **Dashboard** in the city header. You can freely switch between them; changing views does not arm or pause trading.

The district is a compact, original, procedural game environment inspired by the supplied references. It has industrial towers, neon signs, road and airborne traffic, pedestrians, a roaming robot, a food stall, a moonlit skyline and a daylight toggle. Four buildings have walkable interiors and sliding doors. The labs use dark wall panels, luminous ceiling grids, suspended machinery, trailing cables, diagnostic displays and seated robot operators. It is not a GTA-scale world or a photorealistic game production; models, textures, animations and advertisements are generated locally, with no external art downloads.

## Start and controls

Run `launch.bat` as before, then click **Enter the district**. The same `.env`, account profile, database and paper engine are used.

| Control | Action |
|---|---|
| W / A / S / D | Walk relative to the camera |
| Shift | Run |
| Drag on the scene | Orbit the third-person camera |
| Left / right arrows | Turn the camera without a mouse |
| Up / down arrows | Walk forward / backward |
| Mouse wheel | Adjust camera distance |
| E | Open a nearby door or inspect a terminal |
| M | Open the district directory and choose a waypoint |
| Escape | Close a panel or release captured mouse |

The **Controls** panel has optional mouse capture for continuous free look, graphics settings and an ambient-animation switch. Mouse capture is not required. On small touchscreens, the movement pad controls walking; drag the scene to look and use the **E / USE** button to interact.

Follow the amber map marker to Aegis. At its illuminated entrance, press E, allow the doors to slide open, and walk through. Walk farther into the room and press E to open its readable terminal. Screens on the room's back and side walls show the same source data as the terminal. Press Escape or close the terminal before walking again.

## Buildings and data

- **Aegis:** selected volatility-scaled SPY strategy, historical evaluation and the existing paper command center.
- **Sentinel:** historical trend-filter comparison. It does not execute orders.
- **Vector:** historical absolute-momentum comparison. It does not execute orders.
- **Central Bank:** Aegis portfolio/account equity, profit and performance.
- **After Hours:** decorative noodle stall; entering it does not pause the engine.

**Historical** mode labels adjusted-price research for 2018–August 2025. It is not a live account balance. **Paper account** mode uses the verified Alpaca account snapshot for Aegis and the bank. Sentinel and Vector continue to identify themselves as historical comparisons. With no verified connection, paper balances and charts are unavailable rather than filled with backtest values. A broken refresh marks the connection unavailable; the app does not assume trading is paused merely because the browser cannot reach the server.

The account's profile and source filename are visible in the HUD and terminal. Current paper values refresh every 15 seconds from the app; the engine's broker refresh loop remains 60 seconds. A manual refresh requests a new broker check. Broker orders are explicitly distinguished from fills, and historical transactions from broker orders. Historical CSV downloads remain available. The classic dashboard retains full annual returns, methodology and ledger controls.

All walking, lighting, traffic, robots and particles are decorative. They do not submit orders or imply execution. Arming still requires a valid account, the existing eligibility checks, an explicit **Arm Aegis** action, and a second confirmation. Restarting the server always starts paused. Pause stops new submissions, not existing broker orders or positions.

## Graphics and compatibility

Use current 64-bit Edge or Chrome with **hardware acceleration enabled**. WebGL 2 is required. **Balanced** uses bloom at a limited render resolution. **High** adds dynamic shadows and a higher pixel ratio. **Performance** skips bloom and dynamic shadows and reduces resolution. If the initial frame rate remains low, the city falls back to Performance; you can adjust it in Controls. The ambient-animation switch freezes decorative traffic, crowd movement and particles while preserving your controls and the data refresh.

Graphics tests ran in Chromium using software rendering in the cloud. They establish rendering and interaction behavior, not a guaranteed frame rate on a Windows GPU. Native Windows testing and your particular graphics hardware remain unverified. If the city cannot start or loses its graphics context, it offers the classic dashboard. The paper engine is separate from rendering; a graphics failure does not stop broker orders.

Keep the console running and the PC awake for paper execution. A hidden browser tab or an open dialog stops the 3D render work; movement keys are cleared when focus is lost. Data requests and the server's paper engine operate separately from rendering. Opening a terminal or hiding the browser does not pause execution.

## Development and distribution

Runtime remains Python-only. The pinned Three.js engine and application code are compiled into the committed `static/city.bundle.js`. There are no CDN requests or external art dependencies at runtime. Three.js's MIT notice ships in `static/licenses/three.txt`.

Developers changing the city use Node.js 20 or newer:

```bash
npm ci --cache /tmp/neon-npm-cache
npm run build
npm test
.venv/bin/python -m pytest -q
.venv/bin/python scripts/city_smoke.py
.venv/bin/python scripts/browser_smoke.py
```

`city_smoke.py` starts a disposable blank-key server, renders real WebGL, walks with keyboard input, opens doors, crosses room thresholds, checks data and export, and verifies mobile layout and graphics-failure handling. It never contacts Alpaca. `browser_smoke.py` checks the retained classic dashboard. `scripts/package.py` includes the compiled engine, city source and license while excluding credentials, databases, `node_modules` and virtual environments.

When updating an existing installation, stop the server and preserve your `.env` files and entire `data` folder. Extract the new source, then copy those private files into the updated folder before launching. Preserve matching profile names and ports. Do not replace a configured `.env` with an example or blank template.
