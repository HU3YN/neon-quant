import numpy as np
import pandas as pd

CANDIDATES = {
    'sentinel': {'name': 'Sentinel', 'description': '200-session trend filter', 'color': '#65f8df'},
    'vector': {'name': 'Vector', 'description': '12-month absolute momentum', 'color': '#b295ff'},
    'aegis': {'name': 'Aegis', 'description': 'Trend consensus · volatility scaled', 'color': '#ffbb76'},
}
MAX_WEIGHT, VOL_TARGET, REBALANCE_BAND, WARMUP = .90, .10, .05, 252


def indicators(bars):
    close = bars.close
    out = pd.DataFrame(index=bars.index)
    out['close'] = close
    out['sma200'] = close.rolling(200, min_periods=200).mean()
    out['momentum252'] = close.pct_change(252, fill_method=None)
    out['volatility63'] = close.pct_change(fill_method=None).rolling(63, min_periods=63).std(ddof=1) * np.sqrt(252)
    out['trend'] = (close > out.sma200).astype(float)
    out['momentum'] = (out.momentum252 > 0).astype(float)
    return out


def targets(bars, strategy):
    f = indicators(bars)
    if strategy == 'sentinel':
        w = MAX_WEIGHT * f.trend
    elif strategy == 'vector':
        w = MAX_WEIGHT * f.momentum
    elif strategy == 'aegis':
        scale = (VOL_TARGET / f.volatility63.clip(lower=.01)).clip(upper=MAX_WEIGHT)
        w = (f.trend + f.momentum) / 2 * scale
    elif strategy in ('benchmark90', 'buyhold'):
        w = pd.Series(.90 if strategy == 'benchmark90' else 1., index=bars.index)
    else:
        raise ValueError('Unknown strategy')
    w = w.copy()
    w.iloc[:WARMUP] = np.nan
    return w


def signal_snapshot(bars, strategy):
    if len(bars) <= WARMUP:
        raise ValueError('At least 253 completed daily bars are required')
    row = indicators(bars).iloc[-1]
    return {'strategy': strategy, 'symbol': 'SPY', 'as_of': str(bars.index[-1].date()),
            'close': float(row.close), 'sma200': float(row.sma200),
            'momentum252': float(row.momentum252), 'volatility63': float(row.volatility63),
            'trend_pass': bool(row.trend), 'momentum_pass': bool(row.momentum),
            'target_weight': float(targets(bars, strategy).iloc[-1])}
