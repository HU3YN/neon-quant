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
