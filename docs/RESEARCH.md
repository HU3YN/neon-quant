# Research basis and limitations

The fixed Aegis rules combine trend and absolute momentum with a volatility-scaled allocation. They are an engineering adaptation inspired by published momentum research, not a replication of a multi-asset futures portfolio and not proof of the best available strategy.

1. Moskowitz, Ooi and Pedersen (2012), *Time Series Momentum*, Journal of Financial Economics 104, 228–250. DOI: [10.1016/j.jfineco.2011.11.003](https://doi.org/10.1016/j.jfineco.2011.11.003). The paper motivates trailing-return signals and volatility scaling across markets. A [public PDF mirror](https://github.com/alphagoal/TimeSeries_Momentum_Papers/blob/d54d6b3917d871a1ef2dc5d0261af484880afe74/AQR%20Time%20Series%20Momentum.pdf) was used during the initial research.
2. Daniel, Jagannathan and Kim (2012), *Tail Risk in Momentum Strategy Returns*, NBER Working Paper 18169. [Publisher page](https://www.nber.org/papers/w18169), [public PDF mirror](https://github.com/alphagoal/TimeSeries_Momentum_Papers/blob/d54d6b3917d871a1ef2dc5d0261af484880afe74/Kent%20Daniel%20-%20Tail%20Risk%20and%20Momentum%20Strategy.pdf). Momentum crash risk motivates explicit loss reporting and caution; this equity-only strategy does not reproduce that paper's strategy or eliminate tail risk.

## Fixed selection procedure

See [PROTOCOL.md](PROTOCOL.md). Three candidates share a 252-session warmup and a 90% maximum equity allocation: Sentinel uses the 200-session moving-average filter; Vector uses positive 252-session momentum; Aegis averages those two binary signals and multiplies by `min(0.90, 0.10 / max(annualized 63-session volatility, 0.01))`.

The 2001–2009 development interval provides context. Selection uses 2010–2017: require positive CAGR and maximum drawdown within 20%, then select the highest Sharpe. The selected model is frozen for January 2018–August 2025. Aegis was selected and met the historical gate. No repeated parameter search against that final interval is performed. Because these are known historical years and publicly familiar strategies, this is not equivalent to a prospective blind trial.

Signals are calculated after a completed close and shifted one session. Historical fills occur at the next adjusted open. A cash-and-units ledger charges 10 basis points per side and tracks weighted cost basis, realized and unrealized P&L. It rebalances at a five percentage-point allocation difference, or to fully exit a zero target. Cash earns zero; there are no taxes, borrowing or shorts. An unconstrained buy-and-hold SPY benchmark and a 90% SPY comparison are included. Transaction counts are modeled rebalances, not completed round trips.

## Data and audit

The price mirror has 6,454 SPY sessions from January 3, 2000 through August 29, 2025. Its exact Git commit and SHA-256 are pinned in `neonquant/data.py`. The independently pinned Riskfolio price sample overlaps 1,004 observations in 2016–2019; daily returns agree within a small tolerance. The importer validates dates, finite positive prices, OHLC bounds and nonnegative volume. Downloads retain TLS and checksum verification.

Adjusted OHLC is inferred from source structure and return comparison. This secondary dataset is not vendor-certified, and overlapping agreement cannot audit the full history or adjustment methodology. It represents one surviving US ETF and does not establish robustness across markets, regimes or alternative datasets. The cache ends in August 2025 and is never used to place current orders.

The dashboard labels historical adjusted-price figures separately from paper account data. Current paper signals require Alpaca's previous-session adjusted daily bars, use IEX market data, and submit whole-share market orders after 09:35. Coverage, signal values, cash drag and fills will differ from the historical model. The paper execution budget is capped at $100,000 even when account equity is larger; the historical simulation compounds the full portfolio, another difference to consider.

## Interpretation

Aegis produced about $50,434 in historical net profit on $100,000, with 5.49% CAGR, 15.41% maximum drawdown and 0.63 Sharpe. It remained positive under 25 and 50 basis-point costs. It lost money in 2018, 2020, 2022 and partial 2025. Passive SPY earned a higher return and Sharpe with a deeper drawdown. This result supports further paper observation, not a claim of alpha or guaranteed future profit. Do not keep optimizing the held-out period until it looks favorable.

The execution drawdown guard compares current equity to the highest equity observed by this local profile. Deposits and withdrawals can affect it, observations are not continuous, and gaps can cross 20% before a refresh. It halts new orders without liquidating positions. A cash buffer is not a hard bound on market-order slippage. A dedicated paper account is required; the app intentionally contains no live-money endpoint.

Reproduce with `python -m neonquant research`. The JSON report includes all curves, transactions, annual returns, validation metrics, source hashes and cost stress results. Tests independently reconcile cash, P&L, annual compounding, passive returns, causality, execution lag, duplicate-intent protection and account isolation.
