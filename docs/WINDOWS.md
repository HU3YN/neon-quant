# Run Neon Quant on Windows

## 1. Download and extract the app

After the source has been published to your repository, open https://github.com/HU3YN/tradingbotv3 in your web browser. Sign in if the repository is private. On the repository's **Code** tab, click the green **Code** button, then **Download ZIP**. Your browser normally saves it in Downloads.

Right-click the downloaded ZIP → **Extract All**. Choose a new folder such as `C:\Trading\NeonQuant`. Open the extracted inner folder containing `launch.bat`, `requirements.txt` and `.env.example`. Do not launch the app from inside the ZIP. A path beginning `/workspace/` in Codex belongs to the cloud machine and is not a Windows download link.

If the repository says it is empty, the source has not been pushed yet. A cloud-local ZIP cannot be downloaded through an ordinary filesystem link in the ChatGPT desktop app.

## 2. Install Python

Install **Python 3.12 (64-bit)** from https://www.python.org/downloads/windows/. In the installer select **Add python.exe to PATH**. Close and reopen any terminal windows afterward.

## 3. Configure this account's `.env`

In File Explorer, turn on **View → Show → File name extensions**. Copy `.env.example` to a new file called exactly **`.env`** in the same folder as `launch.bat`. Make sure it is not `.env.txt`. Right-click it and open with Notepad. Set:

```dotenv
APCA_API_KEY_ID=your_alpaca_paper_key
APCA_API_SECRET_KEY=your_alpaca_paper_secret
NEON_PROFILE=default
NEON_PORT=8765
```

Use the matching key and secret from your intended **Alpaca paper account**. Do not paste keys into chat or commit this file. To explore the historical dashboard without a broker connection, leave both key fields blank. The launcher creates a blank `.env` from the example if one does not exist. It never overwrites an existing `.env`.

The selected file is the exclusive configuration source: it does not borrow credentials from your Windows environment or another bot. A missing explicitly selected file or an incomplete key pair stops startup. Restart the app after changing its file.

## 4. Launch

Double-click **`launch.bat`**. The first run creates a Python virtual environment and installs pinned packages; if research reports are missing, it downloads and verifies historical data and regenerates them. Internet access is required initially. Keep the console window open. Your browser opens the local dashboard when the server is ready. The application serves only your own computer.

The launcher opens **Meridian**, the explorable third-person city. Click **Enter the district**. Use **WASD** to walk, drag to look around, **Shift** to run, **Space** to jump, **E** at a doorway or terminal, and **M** for the map. Follow the marker to Aegis, open the door and walk inside. The top bar switches day/night and opens graphics controls. See [CITY.md](CITY.md) for details.

Start in **Historical** mode. Aegis should show approximately **$150,434**, **5.49% CAGR**, **−15.41% maximum drawdown**, and **152 modeled transactions** for 2018–August 2025. This is a backtest, not your account balance. Press E at the room's terminal to inspect the data. **Dashboard** in the header returns to the original charts and ledger interface. Sentinel and Vector remain research comparisons.

Use current Edge or Chrome with hardware acceleration enabled. If frame rate is low, open **Controls → Graphics → Performance**. If WebGL cannot start, use the classic-dashboard link on the loading screen. The compiled engine is included; no Node.js installation is needed.

## 5. Connect the paper account

Click **Paper account**. Confirm the profile and `.env` filename in the HUD or command center. Open the Aegis or bank terminal, or use the classic dashboard. Click **Refresh** and wait for the broker checks. Check that the account equity and positions agree with the intended account on Alpaca. Use a dedicated account containing only cash and long SPY positions.

The app always starts **paused**. When ready, click **Arm Aegis**, review the profile and allocation, and confirm **Enable paper submissions**. Only Aegis can submit paper orders. The daily submission window is 09:35–10:00 New York time on trading days, using the previous completed session's signal. There is at most one recorded decision per session. If the app misses the window, it waits until a subsequent trading session.

Keep the app running and the PC awake for paper trading. Closing the browser tab does not stop the console process. **Pause** stops new submissions; it does not cancel broker orders or sell positions. Check Alpaca directly when an order outcome is uncertain. The app deliberately does not retry uncertain submissions.

## 6. Use another account

For another instance of Aegis, copy `.env.second.example` to **`.env.second`**, then edit it with the second account's keys:

```dotenv
APCA_API_KEY_ID=second_account_paper_key
APCA_API_SECRET_KEY=second_account_paper_secret
NEON_PROFILE=second-account
NEON_PORT=8766
```

Double-click **`launch-second.bat`**. It opens a second dashboard and uses its own database. Both windows can run simultaneously on different ports. More profiles can be launched from Command Prompt in this folder:

```bat
launch.bat ".env.third"
```

Create `.env.third` first, with a unique profile and port. Use one running instance per account. Do not reuse a profile's database for a different account; the app binds it to the authenticated account identity and will refuse a mismatch. Rotating keys for the same account is supported after restart.

For other strategy programs, give each program its own folder, `.env`, account and port. Account profiles in this app do **not** change its algorithm; Sentinel and Vector are historical comparisons only.

## Stop, update, or troubleshoot

- Press **Ctrl+C** in the console to stop the server. Trading positions and broker orders remain on Alpaca.
- Preserve `.env` files and the entire `data` folder when updating. Default account state is `data/paper.sqlite`; named profiles use `data/accounts/PROFILE.sqlite`. These hold account bindings, high-water marks and order intents. Deleting them removes safeguards and history.
- “The city could not finish loading” / `Cannot set properties of null (setting 'onclick')`: the 2.1.0 script expects the new Jump button. Stop the old server console, extract the complete latest ZIP into a fresh folder, copy your `.env` files and `data` folder, run `launch.bat` there, and press **Ctrl+F5**. Do not update only `static/city.bundle.js` or leave the old server running while replacing files. Version 2.1.1 adds a clear mixed-version error and template reloading.
- Other city startup failures: expand **Startup error** and copy its step and message. **Start with reduced graphics** skips reflections and post-processing, and limits rendering resolution; the classic dashboard remains available.
- “Cannot bind port”: another app uses that port. Close that instance or set a different `NEON_PORT`. The app refuses to open a browser on an occupied port.
- “Python not found”: reinstall Python 3.12 with the PATH option, then relaunch.
- “Paper keys not configured”: check the displayed filename, exact extension and both fields, then restart. Blank local fields intentionally override process-wide keys.
- HTTP 401/403: verify matching **paper** credentials and data access on Alpaca. Error logs omit response bodies and secrets.
- Data checksum failure: stop and inspect the source; do not disable verification. Source URLs and checksums are in `neonquant/data.py`.
- No orders: inspect market hours, paused status, existing orders, today's recorded decision and allocation thresholds in the dashboard journal.

The Python application and browser workflow were tested on Linux. The `.bat` files have Windows line endings and Windows-compatible dependency wheels were checked; native Windows execution and an authenticated Alpaca account still require local verification.

## Updating to Meridian 4.0

Stop the old console/server first. Extract the complete new ZIP into a fresh folder, then copy your configured `.env` files and entire `data` folder from the old installation. Keep each profile name and port unchanged. Run `launch.bat` from the new folder and press **Ctrl+F5** in Chrome. Do not copy the old `static`, `templates`, or `frontend` folders over the update.

Use **P** for the phone, **V** to enter/exit your summoned car, **WASD** to drive, **Space** to brake, and **F** to punch. **E** opens doors and venue menus; **Space** stands up from a chair or bed. The club's music starts only when enabled in its menu. Food, shops and casino games use free fictional play credits, never your Alpaca balance.

Chrome does not choose the app's graphics preset based on the PC's capabilities. The app initially uses **Balanced**, remembers manual changes, and can fall back to **Performance** when rendering is slow. Choose **Controls → Graphics** to see or change the current setting. Hardware acceleration should be enabled in Chrome.

Meridian 4 adds in-world casino tables, apartment elevators, a canal district, varied vehicles and game weapons. See [CITY.md](CITY.md) for the new controls. Keep your existing `.env` files and `data` directory when updating.
