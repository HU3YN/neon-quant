# Fixed research protocol, originally established October 16, 2026

Universe: SPY, long only, unleveraged. $100,000 simulated capital, zero cash
interest, 10 bps friction per side. Synthetic adjusted-price units include
distributions implicitly. No taxes, dynamic impact or broker fill guarantees.

Three fixed candidates: Sentinel (200-day SMA filter, 90% exposure), Vector
(positive 252-session return, 90%), and Aegis (average of both binary signals,
scaled by 10% / trailing 63-session annualized volatility, capped at 90%).
Use completed closes, fill next session open, rebalance outside a 5 percentage
point allocation band or on a zero target. Warm up 252 sessions.

Development: 2001–2009. Select on 2010–2017: highest zero-cash-rate Sharpe among
positive CAGR candidates with max drawdown no worse than 20%. Persist that
selection before evaluating the 2018–August 2025 holdout. Evaluate the chosen
candidate at 25 and 50 bps without retuning. Keep passive SPY benchmarks and
every losing year. Each period starts with fresh $100,000. Include initial
entry costs and final mark-to-market, not an artificial liquidation.

The historical gate requires positive holdout profit, drawdown within 20%, and
positive profit at both higher-cost stresses. This target is not a loss cap.
This is pseudo-out-of-sample historical research, not a prospective experiment.
Do not select a different candidate using holdout results. Reconstruction must
retain these original rules and verify the previously recorded numeric results.
