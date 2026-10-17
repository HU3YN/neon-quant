"""Cash-and-adjusted-units accounting: completed close -> next session open."""
import numpy as np
import pandas as pd
from .strategy import REBALANCE_BAND, targets


def metrics(equity, initial, trades):
    daily = equity.pct_change().fillna(equity.iloc[0] / initial - 1)
    dd = equity / equity.cummax().clip(lower=initial) - 1
    annual, previous = {}, initial
    for year, group in equity.groupby(equity.index.year):
        annual[str(year)] = float(group.iloc[-1] / previous - 1)
        previous = float(group.iloc[-1])
    std = daily.std(ddof=1)
    return {'start': str(equity.index[0].date()), 'end': str(equity.index[-1].date()),
            'sessions': len(equity), 'initial': initial, 'final_equity': float(equity.iloc[-1]),
            'net_profit': float(equity.iloc[-1] - initial), 'total_return': float(equity.iloc[-1] / initial - 1),
            'cagr': float((equity.iloc[-1] / initial) ** (252 / len(equity)) - 1),
            'sharpe': float(daily.mean() / std * np.sqrt(252)) if std > 0 else 0.,
            'annual_volatility': float(std * np.sqrt(252)), 'max_drawdown': float(dd.min()),
            'worst_day': float(daily.min()), 'best_day': float(daily.max()),
            'trade_count': len(trades), 'total_costs': float(sum(t['cost'] for t in trades)),
            'realized_pnl': float(sum(t['realized_pnl'] for t in trades)), 'annual_returns': annual}


def backtest(bars, strategy, start, end, initial=100_000, cost_bps=10):
    if not np.isfinite(initial) or initial <= 0 or not np.isfinite(cost_bps) or not 0 <= cost_bps <= 1000:
        raise ValueError('Invalid capital or costs')
    weights = targets(bars, strategy).shift(1)
    sample = bars.loc[(bars.index >= start) & (bars.index <= end) & weights.notna()]
    if sample.empty:
        raise ValueError('No sessions after warmup')
    cash, units, basis = float(initial), 0., 0.
    rate, entered = cost_bps / 10000, False
    trades, curve = [], []
    previous = {bars.index[i]: bars.index[i - 1] for i in range(1, len(bars))}
    for date, row in sample.iterrows():
        opening = cash + units * row.open
        target = float(weights.loc[date])
        current = units * row.open / opening
        rebalance = abs(target - current) >= REBALANCE_BAND or (target == 0 and units > 0)
        if strategy == 'buyhold':
            rebalance = not entered
        if rebalance:
            delta = target * opening / row.open - units
            delta = min(delta, cash / (row.open * (1 + rate))) if delta > 0 else max(delta, -units)
            if abs(delta) > 1e-10:
                notional = abs(delta) * row.open
                cost, realized = notional * rate, 0.
                if delta > 0:
                    basis = (units * basis + notional + cost) / (units + delta)
                else:
                    realized = -delta * (row.open - basis) - cost
                cash -= delta * row.open + cost
                units += delta
                if units < 1e-9:
                    units, basis = 0., 0.
                if cash < -1e-6 or units < 0:
                    raise AssertionError('Ledger would borrow or short')
                trades.append({'date': str(date.date()), 'signal_date': str(previous[date].date()),
                               'symbol': 'SPY', 'side': 'buy' if delta > 0 else 'sell', 'units': float(abs(delta)),
                               'price': float(row.open), 'notional': float(notional), 'cost': float(cost),
                               'realized_pnl': float(realized), 'target_weight': target})
                entered = True
        curve.append({'date': str(date.date()), 'equity': float(cash + units * row.close),
                      'cash': float(cash), 'units': float(units), 'price': float(row.close),
                      'unrealized_pnl': float(units * (row.close - basis)), 'target_weight': target})
    equity = pd.Series([x['equity'] for x in curve], index=sample.index)
    stats = metrics(equity, initial, trades)
    stats['unrealized_pnl'] = curve[-1]['unrealized_pnl']
    stats['exposure'] = float(np.mean([(x['equity'] - x['cash']) / x['equity'] for x in curve]))
    return {'strategy': strategy, 'cost_bps': cost_bps, 'metrics': stats, 'curve': curve, 'trades': trades}
