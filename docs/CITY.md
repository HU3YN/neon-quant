# Meridian: the explorable trading district

The launcher now opens a real WebGL 2 city with first- and third-person views. The existing dashboard remains available at `/dashboard` and through **Dashboard** in the city header. You can freely switch between them; changing views does not arm or pause trading.

Meridian 4.1 is a complete rounded square road loop with buildings on both sides and a canal district. Fifty-three buildings have enterable interiors: the four trading labs and forty-nine city venues. Rounded towers, service balconies, neon ribs, advertisements, illuminated crowns and recessed facades give the district a more varied skyline. All geometry, textures and music are generated locally; runtime needs no external art or audio downloads.

## The city wallet

**PC means fictional play credits.** Your phone starts with 5,000 PC, and can refill it for free. Food, clothes, collectibles, car repairs and casino games use only this wallet. It is stored in browser local storage under `neon-meridian-play-v3`, along with inventory, your jacket, and individual vehicle paint colors. It has no connection to Alpaca, your `.env` keys, account equity, orders or trading profits. Clearing browser storage resets the city save; account data stays in the Python app's database.


## First person, aiming, paint and food — 4.1

Press **C** to switch first/third person, or use the view button in **Controls**. The preference is saved. Drag to look, or choose **Capture mouse** in Controls for continuous mouse look. Hold the **right mouse button** to zoom and aim at the center crosshair. Left click fires; the rifle also fires while held. R plays a reload animation. Guns follow the articulated palm; shots use the camera center and check walls from the muzzle. Cars, casino tables and resting use their dedicated cameras.

Open **P → Garage / paint studio**, choose your car, an individual traffic vehicle or all traffic, choose a color, and click **Apply paint**. Paint is free and persists in this browser. Your hypercar starts orange, with a faceted wedge body, carbon splitters, side intakes, rear wing and scissor doors.

Every food menu has a distinct serving: ramen with curled noodles and egg, folded gyoza, layered burgers, fries, rice/curry/miso bowls, sushi rolls, mochi, cake, gelato, sundaes, chips and a bean can. Drinks use cups: matcha has green tea over milk, boba has pearls, and mocktails have ice and citrus. Select **Eat / drink** in the venue or phone inventory: the menu closes and a short hand-to-mouth animation plays. You can eat standing or seated. Space cancels the animation; the item remains consumed once. Eating is unavailable while driving, airborne, knocked down or using another activity.

These are original procedural 3D food models. Online photo-reference requests were blocked by the cloud network proxy during this update; no downloaded food photos or claims of photo matching are included. Geometry is cached and merged by material to avoid adding one draw call per noodle or rice grain.

![All 19 original food and drink models under neutral review lighting](images/food-servings.png)

## Meridian 4 additions

The block now has 53 enterable buildings, including compact snack markets, four fuel/charging markets and fourteen apartment buildings. Narrow service alleys include fencing, dumpsters and resting robots. A canal crosses beneath both road bridges, with five animated boats and a small robot co-op on the lower promenade. Walk down either sloped bank to the lower paths. Both road bridges carry the sidewalks; two additional footbridges connect the canal banks. Boats are scenery, not drivable vehicles.

**Apartment lifts:** approach the LIFT sign and press E. Up/down selects floor 0–3; E closes the doors and travels. Space exits after the doors open. Each upper floor has windows, furnishings and a rest interaction. Commercial tower upper floors remain decorative.

**Traffic:** sedans, trucks, sports cars, hypercars and buses have different speeds. Two lanes in each direction support passing and curb stops. Buses contain visible robot passengers; transfers hold the doors until a resident boards or exits. Your summoned car has a low wedge body, scissor doors, a rear wing and a diffuser. Drive with WASD; brake before V to exit. At an energy market, park nearby and press E at a charger to restore vehicle energy for 20 PC.

![The original Neon Dragon cabinet, played directly inside the casino](images/casino-floor.png)

**Casino:** walk to a table or the Neon Dragon cabinet and press E. Games play directly on the 3D equipment; no venue dialog opens. `[ / ]` changes the stake (10, 20, 50, 100 PC), left/right selects red/black/green or player/banker/tie, and E starts. Space leaves and settles an unfinished round. Blackjack: H hit, S stand, D double on the first two cards. Dealer stands on soft 17; natural blackjack pays 3:2; no splits or insurance. Baccarat follows third-card rules, with 5% banker commission, 8:1 tie profit, and a push for player/banker bets on a tie. European roulette has one zero: red/black return 2× including stake; green returns 36×.

Neon Dragon uses original dragon/pearl artwork, five reels and three visible rows. Five fixed paylines pay left-to-right for three or more matching symbols; dragon substitutes as wild. Three/four/five matches return 1/3/10 times the line stake (one fifth of the total stake); all-wild lines multiply that by three. Six pearls trigger an original three-respin hold feature. This is not a reproduction of a commercial slot's artwork or mathematical model. All casino credits are fictional, free to refill from the phone, and unrelated to brokerage funds.

**Game combat:** 1 equips the rifle, 2 the pistol, 3 fists. Left click fires; hold right mouse to zoom and aim; R performs a visual reload with unlimited ammunition. F punches. People fall and recover; robots spark and reboot. Enter a convenience store armed and approach the clerk to trigger a six-second bagging animation; collect the bag with E for 180 PC. Each store has a 90-second cooldown. These are simple fictional game reactions, not a police/wanted system.

**Music:** enable the original 132 BPM club mix from the club menu and adjust volume. You can also select an audio file from your PC, including a lawfully obtained track you want to hear. It stays local, is not uploaded, and plays only while you are in the club. No Knock2 recording is bundled.

## Start and controls

Run `launch.bat` as before, then click **Enter the district**. The same `.env`, account profile, database and paper engine are used.

| Control | Action |
|---|---|
| W / A / S / D | Walk relative to the camera; accelerate, reverse and steer when driving |
| Shift | Run |
| Space | Jump; stand from a chair/bed or stop dancing; brake when driving |
| Drag on the scene | Orbit the third-person camera |
| Left / right arrows | Turn the camera without a mouse |
| Up / down arrows | Walk forward / backward |
| Mouse wheel | Adjust camera distance |
| E | Open doors, use venue services, sit, or inspect a trading terminal |
| P / Phone | Car summon, inventory, free credits and venue waypoints |
| V | Enter your nearby car; stop and exit to park |
| F | Punch a nearby citizen; temporary knockdown and recovery |
| M | Open the district directory and choose a waypoint |
| Escape | Close a panel or release captured mouse |

The **Controls** panel has optional mouse capture for continuous free look, graphics settings and an ambient-animation switch. Mouse capture is not required. On small touchscreens, the movement pad controls walking; drag the scene to look and use **E / USE** to interact and **JUMP** to jump.

Follow the amber map marker to Aegis. At its illuminated entrance, press E, allow the doors to slide open, and walk through. Walk farther into the room and press E to open its readable terminal. Screens on the room's back and side walls show the same source data as the terminal. Press Escape or close the terminal before walking again.

## Movement, traffic and the robot population

Space jumps once per press. A running jump can clear a car; a late jump can hit its side. You can land on a roof and ride the vehicle. Moving cars apply knockback; the player gets up automatically. Parked cars remain solid.

Open **Phone → Summon a car nearby** while outside near the road. A clear space is chosen in front of you if possible, otherwise along the nearest curb. Walk beside your car and press **V**. Use W/S for throttle/reverse, A/D for steering and Space for braking. Stop before pressing V to get out. Walls and other vehicles block the car; collisions reduce its condition, and heavy damage limits speed. Patch Bay can restore the summoned car for 80 PC. You can resummon it after leaving it.

Ambient cars follow continuous curved lanes, slow and pull aside, open their doors, deliver a resident who walks onto the sidewalk, close their doors and drive away. They do not wrap through buildings. Residents leave apartments, navigate to venues, enter, browse/order/rest/dance, and return to the street. Human diners occupy available chairs; other robot body types remain standing or hovering. New arrivals can return home and free the passenger pool.

Humans use several skin tones, coats and trousers. Eight independently built robot families share the district:

- **Parcel drone:** hovering cargo box, turbines and grippers.
- **Freight loader:** broad armour, heavy hydraulic legs and a slow gait.
- **Surveyor:** tall, narrow robot with scanning optics and antennae.
- **Disc courier:** upright rolling wheel with a stabilised camera.
- **Petal:** small pink service robot, expressive optics, rounded shell and petal antennae.
- **Orb medic:** floating spherical body with a luminous halo.
- **Maintenance crab:** six articulated legs beneath a compact tool body.
- **Companion hound:** quadruped frame, sensor head and illuminated tail.

Punching or driving into citizens triggers temporary knockdown. Humans use constrained particles driving their articulated rig; non-humanoid machines tumble, spark and show electrical arcs. They recover and resume their activities. These are lightweight gameplay physics: no gore, permanent injury, vehicle deformation, suspension simulation or full rigid-body engine. Jumping, car motion and character contacts use fixed substeps. Walls and ceilings remain collision surfaces.

Opening a dialog or hiding the tab pauses scene simulation; the server's trading engine continues independently. Music is opt-in, synthesized locally, and fades outside the club. Ambient animation can freeze traffic and residents while retaining player controls.

The seated analysts have separate designs: split torso shells, exposed connections, optical arrays and individually animated fingers. Their arms and knees now point toward the desk. The human avatar uses a tapered cloth torso and small flush details in place of protruding accessories.

Neon facade circuits, illuminated crowns, diagonal light ribs, communications rings, street scanners and overhead rails add architectural detail. Reserved building footprints keep towers out of the labs and market. Opaque storefront panels, separated facade layers and offset billboard faces avoid transparent-instance sorting and coplanar flicker. Camera obstruction uses wall height, furniture height and roof volumes, and rechecks the smoothed camera position so orbiting cannot interpolate through a wall.

![Distinct robot and human silhouettes](images/robot-lineup.png)

![Analyst facing the keyboard; isolated pose inspection without account data](images/analyst-pose.png)

## Buildings and data

- **Aegis:** selected volatility-scaled SPY strategy, historical evaluation and the existing paper command center.
- **Sentinel:** historical trend-filter comparison. It does not execute orders.
- **Vector:** historical absolute-momentum comparison. It does not execute orders.
- **Central Bank:** Aegis portfolio/account equity, profit and performance.

The original nineteen additional venues have physical doors, workers and working activities:

| Venue | Activities |
|---|---|
| Noodle / 88 | Lower service counter, ramen/gyoza, seating and eating |
| Koi / Station | Sushi and miso, seating and eating |
| Solar Kitchen / Chrome Diner | Meals, seating and eating |
| Sugar Circuit / Zero Kelvin | Desserts and ice cream, seating and eating |
| Boba Transit / Low Orbit | Tea and mocktails, seating and drinking |
| Thread / Future | Buy and wear four different jackets |
| Night Market / Orbital Books / Battery Bloom | Collectibles, books and plants in your inventory |
| Patch Bay | Repair your summoned car |
| Pixel District | Reflex timer and four-color memory game |
| Probability Club | In-world 5×3 slots, roulette, blackjack and baccarat with fictional credits |
| Pulse / 2089 | Dance animation, mixed human/robot crowd, lasers, optional music and volume |
| Skyline Residences / Arc Light Homes / Meridian Skyhome | Rest on a bed, restore energy, change owned jackets |

Inside a venue, approach the central service area and press **E**. At restaurants you can order, choose an available seat, then press E again to eat from your inventory. Space stands up. Orders and clothing purchases remain available on your phone. Other purchases are inventory collectibles; they are not placeable furniture. Apartment buildings now have a ground floor and three furnished upper stories with a moving elevator. Upper stories on commercial towers remain scenery.

**Historical** mode labels adjusted-price research for 2018–August 2025. It is not a live account balance. **Paper account** mode uses the verified Alpaca account snapshot for Aegis and the bank. Sentinel and Vector continue to identify themselves as historical comparisons. With no verified connection, paper balances and charts are unavailable rather than filled with backtest values. A broken refresh marks the connection unavailable; the app does not assume trading is paused merely because the browser cannot reach the server.

The account's profile and source filename are visible in the HUD and terminal. Current paper values refresh every 15 seconds from the app; the engine's broker refresh loop remains 60 seconds. A manual refresh requests a new broker check. Broker orders are explicitly distinguished from fills, and historical transactions from broker orders. Historical CSV downloads remain available. The classic dashboard retains full annual returns, methodology and ledger controls.

City activities and the play wallet do not submit orders or imply execution. Arming still requires a valid account, the existing eligibility checks, an explicit **Arm Aegis** action, and a second confirmation. Restarting the server always starts paused. Pause stops new submissions, not existing broker orders or positions.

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
.venv/bin/python scripts/city_district_smoke.py
.venv/bin/python scripts/city_district_smoke.py --graphics
.venv/bin/python scripts/city_startup_smoke.py
.venv/bin/python scripts/city_experience_smoke.py
.venv/bin/python scripts/browser_smoke.py
```

`city_smoke.py` starts a disposable blank-key server, renders real WebGL, walks with keyboard input, opens doors, crosses room thresholds, checks data and export, and verifies mobile layout and graphics-failure handling. It never contacts Alpaca. `city_district_smoke.py` uses a temporary, intercepted test bundle to place the player at each curb, then exercises the real doors, controls and activities in every interior. It also checks driving, repair, knockdown recovery, resident visits and car drop-offs. Its placement hooks are never included in the production bundle. `city_gameplay_smoke.py` retains the earlier dedicated jump/impact regression scenario. `browser_smoke.py` checks the retained classic dashboard. `scripts/package.py` includes the compiled engine, city source and license while excluding credentials, databases, `node_modules` and virtual environments.

When updating an existing installation, stop the server and preserve your `.env` files and entire `data` folder. Extract the new source, then copy those private files into the updated folder before launching. Preserve matching profile names and ports. Do not replace a configured `.env` with an example or blank template.
