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

## Robot and movement update — October 18, 2026

The city now uses rebuilt human and analyst rigs, four distinct street robot architectures, denser neon detailing, reserved building footprints and a character physics controller. Trading strategy and broker code were not modified.

- **48 Python tests passed**, including account isolation and execution safeguards.
- **19 JavaScript tests passed**. New coverage verifies seated hands over the keyboard and knees toward the desk, avatar silhouette/foot placement, distinct robot proportions, parent transforms in actor batches, gravity and jump height, clearing cars, riding roofs, lower bonnet surfaces, moving-car impulses, recovery, stationary collision bodies, frame substeps, ceilings, walls, flying-car exclusion and recycled-car support handling.
- The full `scripts/city_smoke.py` walkthrough passed: all four physical doorways/interiors, actual historical displays, CSV, browser-intercepted paper controls, disconnected-account labels, mobile layout and context-loss fallback. Traffic was frozen through the real Controls panel for this data/navigation check; stationary vehicles retained their collision bodies. The test server remained unarmed.
- The actual world geometry was rendered in a close-up analyst-pose inspection, confirming that the chair back is behind the operator and both hands reach the keyboard. A separate lineup was rendered and visually reviewed to compare the human, analyst, parcel drone, freight loader, surveyor and disc courier. The pose-inspection image explicitly contains no account data.

The simulation uses a character collision body and blended knockdown animation, not a full articulated rigid-body ragdoll. Software-rendered cloud browser performance remains slow; native Windows and hardware GPU performance remain unverified. No credentials were supplied and no broker orders were sent.

`scripts/city_gameplay_smoke.py` also passed using actual browser controls. It measured a jump apex of **2.4125 m**, checked that holding Space does not autojump, stood in a moving car's path to observe impact/knockback/recovery, crossed a full parked car with a running jump, checked modal input isolation and the mobile jump button, and rendered High graphics. It found all four distinct street robot models. There were no JavaScript errors or trading-control POSTs; the disposable blank-key server remained unarmed with no account events. The acceptance driver accounts for Space activating a focused dialog button through normal browser keyboard behavior.

A final targeted check after the edge-smoothing change rendered **High, Balanced and Performance** using the final bundle, then used an actual Playwright touch tap on the mobile Jump button. All three graphics paths, the touch jump and responsive HUD passed without context loss, JavaScript errors or control POSTs. The High screenshot was visually reviewed. The allowlisted Windows package was rebuilt with the new source and compiled assets; private environment files and account databases remain excluded.

## Startup repair — October 18, 2026

The reported Chrome stack (`city.bundle.js:4269:58392` from 2.1.0) resolves to `touch-jump.onclick`. The HTML lacked that control. The exact `Cannot set properties of null (setting 'onclick')` failure was reproduced with the prior bundle and a page missing the Jump button. This is a page/script mismatch, not evidence of an Alpaca or API-key problem.

Version 2.1.1 enables template auto-reload in the local server, validates the city markup before attaching controls, and displays the startup stage and error. It also adds an explicit reduced-graphics startup path that avoids reflection and post-processing initialization, and avoids allocating unused effects during normal Performance startup.

- **49 Python tests passed**, including a regression that updates an already-cached template and checks the next response contains the new Jump button.
- **23 JavaScript tests passed**, including stale/incomplete markup checks and graphics-resolution limits.
- `scripts/city_startup_smoke.py` passed in real Chromium WebGL. It reproduced the old failure, checked the new explanatory errors, started a complete install, rendered all graphics modes, started reduced graphics at a 3840×2160 viewport with a 1280-pixel render cap, verified jumping, handled context loss and displayed a failed research request's actual error. There were no uncaught browser errors or trading-control POSTs. The disposable server remained unarmed with no account events.

The user's Windows installation cannot be inspected remotely. Stop its old server, extract the complete update, preserve the environment files and account data, restart, and hard-refresh Chrome. The new diagnostics identify any separate issue that remains.

## Square-block district — version 3.0.0

The district now has a continuous rounded square road loop, four trading labs and nineteen working city venues. The phone, inventory, restaurant seating, food, clothing, arcade, casino, apartment rest, club music/dance, driving and repair systems use a browser-local game state. Fictional play credits are independent of the account balance and broker API.

Validation completed for this update:

- **49 Python tests** and **32 JavaScript tests** passed. New tests cover the complete road loop and building clearance, credit/inventory persistence, deterministic casino payouts, invalid/insufficient funds, driving/braking/collisions/exits, traffic drop-offs, thin-wall navigation, three-dimensional camera collision, ragdoll restoration and population coverage for all eight robot families.
- Browser walkthroughs exercised all **23 physical entrances and interiors** using the actual keyboard controls and venue UI. The test build places the player at each curb between independent checks; it does not substitute door logic, movement, menus or transactions. These fixture hooks exist only in an intercepted temporary bundle, never the shipped bundle. The larger Skyhome required the test driver to wait for the service prompt instead of assuming a fixed walking time.
- Each food/drink venue was checked for purchase, credit deduction, seating, eating and standing. Clothing changed the avatar's material. Shops retained items, apartments supported rest/standing, the club enabled music/dancing, the casino ran slots and roulette, and both arcade games completed.
- A follow-up browser run verified phone summoning, entering a car, acceleration, braking, parking, repair, punches against a human and several robot body types, vehicle impact against a robot, and recovery. A 180-second simulation recorded **28 venue visits and 9 passenger drop-offs**, with finite resident positions and no remaining knockdowns at the final sample. Counts vary with autonomous destination choices.
- The checks exposed and fixed a population-indexing error that omitted half the robot types, and a navigation-grid issue that could plan across thin walls. Held-key polling in the acceptance driver accounts for slow software rendering and asynchronous dialog focus changes.
- The disposable blank-key server remained unarmed, with no account events. Game and exploration actions sent **zero trading-control POSTs**.

The world uses procedural models and lightweight game physics. Upper tower floors and the distant skyline are scenery; the named venues have ground-floor interiors. Purchased non-food/non-clothing items are inventory collectibles. Native Windows GPU behavior and authenticated Alpaca execution remain outside these cloud tests. The existing strategy and execution rules were not changed.

The final camera pass tested **96 orbit positions** across the street, a road corner, Aegis and the club in Balanced, High and Performance. Camera obstruction checks passed in all three modes, with no WebGL context loss or uncaught JavaScript errors. Screenshots were reviewed, including the High skyline/interior and the 390-pixel-wide phone menu. This verifies the tested geometry and rendering paths; it cannot prove the absence of a driver-specific flicker on the user's Windows GPU.

The final production bundle also passed `city_startup_smoke.py` (mixed/incomplete templates, all graphics modes, reduced startup at 4K, jumping, context loss and failed-research diagnostics) and `browser_smoke.py` (retained classic dashboard, ledger/export, account labels and desktop/mobile layout). The allowlisted Windows archive was rebuilt with all city modules, the compiled runtime and the Three.js license, excluding real environment files and account databases.


## Dense district and in-world casino — version 4.0.0

- **49 Python tests and 40 JavaScript tests passed.** Added card/deck rules, baccarat third-card decisions and commission persistence, blackjack hit/double/bust/soft-17 behavior, single-settlement protection, 5×3 slot outcomes, and vertical collision/interaction separation. Road-clearance checks cover all four lanes and stopping shoulders with bus-sized bounds.
- The disposable Chromium expansion test exercised the four actual 3D casino stations using keyboard controls, without opening a casino dialog; inspected animated card/reel geometry; rode an apartment elevator to floor three and back; checked upper-floor movement; bought snacks; completed a clerk's bagging sequence; collected its reward once; charged a vehicle; and shot a robot and triggered reload.
- An entrance sweep found a canal-side approach below street level. Those five frontages were rotated toward the level alleys, then the remaining entrances were checked again. Across the two passes, all **53 physical entrances** were traversed through the character collision solver. All **56 apartment floor heights** were checked, including the 14 ground floors.
- A 120-second autonomous simulation after the activities produced **47 venue visits and 46 passenger transfers**, with finite resident positions and visible boarding/exiting actors. Counts vary with random destinations and the preceding test steps.
- Production startup checks passed for mixed/incomplete templates, normal/high/low rendering, reduced startup at a 4K viewport, jump input, context loss, and failed-research diagnostics. Test servers used blank keys, stayed unarmed, and recorded no trading-control POSTs.

The environment uses procedural game geometry and lightweight collision/ragdoll physics. Four stories are usable in the apartment buildings; commercial upper towers remain scenery. Boats are animated scenery. The slot is an original five-reel game, and the club's default track is an original synthesized mix; users can play local audio files. Native Windows GPU performance, specific audio hardware, and authenticated broker execution were not exercised by these cloud tests.


Final graphics and audio follow-up:

- Reviewed **72 orbit views** across street, upper apartment and canal locations in Balanced, High and Performance, plus focused casino views. A follow-up covered the corrected canal orbit in each mode. Bridge supports now participate in camera collision while remaining excluded from street-level vehicle and pedestrian navigation.
- Verified the final High render after correcting the below-bridge camera volume and reducing glare. Casino focus hides peripheral HUD panels and the obstructing chair back.
- The local-audio test caught a Content Security Policy restriction. The response now permits local `blob:` media without widening script or network access. The final test verified decoded audio, advancing playback time, and stopping on leaving the club; no browser errors or trading POSTs occurred.
- The final code passed **49 Python tests and 40 JavaScript tests**. The extra traffic regression ensures doors stay open until the passenger transfer completes. A bridge regression checks that below-road piers do not obstruct vehicles or street navigation.

## Camera, canal, garage and food — version 4.1.0

- **49 Python and 47 JavaScript tests passed.** New checks cover every menu food, reusable food geometry, bank continuity, bridge sidewalk support, water barriers beneath decks, persisted vehicle paint, outward-facing car panels, hand attachment across the full pitch range and reload, camera/muzzle wall occlusion, meal cleanup, and pedestrian routes around abrupt changes in height.
- Chromium exercised first/third-person controls, right-mouse zoom, firing and reload, player/all-traffic/individual-traffic paint, and persistence after reload. The complete food pass ordered and consumed **all 19 food kinds**, verified menus closed, each item left inventory once, and each animation completed. Follow-up checks covered seated meals, cancellation and eating from the phone.
- The graphics pass rendered **72 orbit views** across street, lower canal and apartment locations in Balanced, High and Performance, plus focused casino views. It also checked original/local club audio and stopping playback outside the club. No context loss, uncaught browser errors or trading-control POSTs occurred in that completed pass.
- Startup checks covered mismatched/incomplete templates, all graphics modes, reduced rendering at a 4K viewport, jumping, context-loss recovery and failed research requests. The new view button participates in startup markup validation; schema 6 rejects an old page paired with a new bundle.
- Reviewed neutral-light food, car and weapon renders and in-city screenshots. Corrections included reversing inward-facing car panels, lowering the first-person sight line, removing the stock from the first-person view, moving the canal sign out of the camera path, and initializing room bounds before elevation-aware navigation. Browser input uses mouse-button events so firing works while the right button remains held.

Food models are original procedural geometry. Requests to Wikipedia, Wikimedia Commons, Just One Cookbook, BBC Good Food and Google were blocked by the environment proxy with HTTP 403 tunnel errors; no external photo references were retrieved. The app requires no food-image downloads at runtime. All menu food is distinct, but these are stylized game models rather than photogrammetry.

Testing uses disposable blank-key profiles and Chromium software rendering. Native Windows launch, GPU frame rate and authenticated Alpaca connectivity remain unverified here. Financial strategy, execution rules, account isolation and paper-only broker endpoints were unchanged.

The final combined browser pass verified firing while the right mouse button remained held, reload and palm attachment, painting and reload persistence, seated eating/cancellation, phone consumption, and the rebuilt bank slope. A 120-second autonomous simulation completed **12 venue visits and 23 passenger transfers**, with finite citizen positions. This final pass reported no uncaught browser errors and no trading-control POSTs. The production bundle contains no test-control hooks. The allowlisted Windows ZIP includes the new modules and food preview, with a blank `.env` template and no account databases or private credentials.
