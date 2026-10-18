# Meridian: the explorable trading district

The launcher now opens a real WebGL 2, third-person city. The existing dashboard remains available at `/dashboard` and through **Dashboard** in the city header. You can freely switch between them; changing views does not arm or pause trading.

The district is a compact, original, procedural game environment inspired by the supplied references. It has industrial towers, neon signs, road and airborne traffic, pedestrians, a roaming robot, a food stall, a moonlit skyline and a daylight toggle. Four buildings have walkable interiors and sliding doors. The labs use dark wall panels, luminous ceiling grids, suspended machinery, trailing cables, diagnostic displays and seated robot operators. It is not a GTA-scale world or a photorealistic game production; models, textures, animations and advertisements are generated locally, with no external art downloads.

## Start and controls

Run `launch.bat` as before, then click **Enter the district**. The same `.env`, account profile, database and paper engine are used.

| Control | Action |
|---|---|
| W / A / S / D | Walk relative to the camera |
| Shift | Run |
| Space | Jump; combine with running to clear cars |
| Drag on the scene | Orbit the third-person camera |
| Left / right arrows | Turn the camera without a mouse |
| Up / down arrows | Walk forward / backward |
| Mouse wheel | Adjust camera distance |
| E | Open a nearby door or inspect a terminal |
| M | Open the district directory and choose a waypoint |
| Escape | Close a panel or release captured mouse |

The **Controls** panel has optional mouse capture for continuous free look, graphics settings and an ambient-animation switch. Mouse capture is not required. On small touchscreens, the movement pad controls walking; drag the scene to look and use **E / USE** to interact and **JUMP** to jump.

Follow the amber map marker to Aegis. At its illuminated entrance, press E, allow the doors to slide open, and walk through. Walk farther into the room and press E to open its readable terminal. Screens on the room's back and side walls show the same source data as the terminal. Press Escape or close the terminal before walking again.

## Movement, traffic and the robot population

Space jumps once per press. A running jump can clear a car; a late jump can still hit its side. You can land on a roof and ride the vehicle. A moving car applies knockback, puts the character into a short fall, and lets them get up automatically. Stationary cars block movement too. There is no health system or permanent penalty. The character starts between the traffic lanes.

Physics uses gravity, fixed substeps, a character collision body, vehicle contacts and a blended knockdown/get-up pose. This is lightweight gameplay physics, not a full rigid-body ragdoll or a vehicle simulator. Walls remain solid during jumps; lab ceilings limit jump height. Ground traffic recycles at the ends of the avenue, before reaching the bank. Ambient animation can freeze traffic, but parked vehicles remain solid. Opening a dialog or hiding the tab pauses the scene simulation; trading remains controlled separately by the server.

The street population includes four independently built and animated machines:

- **Parcel drone:** a hovering box with four turbines, optical sensors and cargo grippers.
- **Freight loader:** a broad, slow walker with hydraulic legs, asymmetric armour and a power cage.
- **Surveyor:** a tall, narrow robot with binocular optics, a scanning head and antennae.
- **Disc courier:** an upright rolling wheel with a stabilised camera and beacon.

The seated analysts have separate designs: split torso shells, exposed connections, optical arrays and individually animated fingers. Their arms and knees now point toward the desk. The human avatar uses a tapered cloth torso and small flush details in place of protruding accessories.

Neon facade circuits, illuminated crowns, diagonal light ribs, communications rings, street scanners and overhead rails add architectural detail. Reserved building footprints keep towers out of the labs and market. Opaque reflective storefront panels and offset billboard faces avoid transparent-instance sorting and coplanar flicker.

![Distinct robot and human silhouettes](images/robot-lineup.png)

![Analyst facing the keyboard; isolated pose inspection without account data](images/analyst-pose.png)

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

Use current 64-bit Edge or Chrome with **hardware acceleration enabled**. WebGL 2 is required. **Balanced** uses bloom and edge smoothing at a limited render resolution. **High** adds dynamic shadows and a higher pixel ratio. **Performance** skips bloom and dynamic shadows and reduces resolution. If the initial frame rate remains low, the city falls back to Performance; you can adjust it in Controls. The ambient-animation switch freezes decorative traffic, crowd movement and particles while preserving your controls and the data refresh.

Graphics tests ran in Chromium using software rendering in the cloud. They establish rendering and interaction behavior, not a guaranteed frame rate on a Windows GPU. Native Windows testing and your particular graphics hardware remain unverified. If the city cannot start or loses its graphics context, it offers the classic dashboard. The paper engine is separate from rendering; a graphics failure does not stop broker orders.

Keep the console running and the PC awake for paper execution. A hidden browser tab or an open dialog stops the 3D render work; movement keys are cleared when focus is lost. Data requests and the server's paper engine operate separately from rendering. Opening a terminal or hiding the browser does not pause execution.

## Startup recovery

If startup stops, the loading panel now shows the failing step and the actual browser error. A mixed page/script version is detected before controls are attached. Stop the server and extract the complete update into a new folder; preserve your `.env` files and `data` folder, restart, and press Ctrl+F5. The local server reloads changed templates, but a complete update still requires a restart.

**Start with reduced graphics** opens `/?graphics=safe`. This mode skips environment-reflection generation and all post-processing, disables antialiasing and shadows, and caps the longest render dimension at 1280 pixels. It keeps the city, movement and account displays. Open the normal city URL to restore the saved graphics preference. Normal Performance startup also avoids allocating unused post-processing effects. Normal rendering is capped at 2560 pixels on its longest side.

`city_startup_smoke.py` checks mismatched and incomplete templates, normal startup, graphics changes, reduced startup at a 4K viewport, jump input, context-loss recovery and a failed research request. It can take a previous compiled bundle path as an optional argument to reproduce the old missing-Jump-button crash.

## Development and distribution

Runtime remains Python-only. The pinned Three.js engine and application code are compiled into the committed `static/city.bundle.js`. There are no CDN requests or external art dependencies at runtime. Three.js's MIT notice ships in `static/licenses/three.txt`.

Developers changing the city use Node.js 20 or newer:

```bash
npm ci --cache /tmp/neon-npm-cache
npm run build
npm test
.venv/bin/python -m pytest -q
.venv/bin/python scripts/city_smoke.py
.venv/bin/python scripts/city_gameplay_smoke.py
.venv/bin/python scripts/city_startup_smoke.py
.venv/bin/python scripts/browser_smoke.py
```

`city_smoke.py` starts a disposable blank-key server, renders real WebGL, walks with keyboard input, opens doors, crosses room thresholds, checks data and export, and verifies mobile layout and graphics-failure handling. It never contacts Alpaca. `city_gameplay_smoke.py` uses keyboard and touch controls to test jumping, vehicle impact and recovery, and clearing a parked car. `browser_smoke.py` checks the retained classic dashboard. `scripts/package.py` includes the compiled engine, city source and license while excluding credentials, databases, `node_modules` and virtual environments.

When updating an existing installation, stop the server and preserve your `.env` files and entire `data` folder. Extract the new source, then copy those private files into the updated folder before launching. Preserve matching profile names and ports. Do not replace a configured `.env` with an example or blank template.
