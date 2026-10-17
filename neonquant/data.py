import hashlib
import io
import json
from urllib.request import Request, urlopen
import numpy as np
import pandas as pd
from .config import ROOT

DATA = ROOT / 'data'
SOURCE_COMMIT = '3b9362c58409e89b8a184bf427410079c574b468'
SOURCE_URL = f'https://raw.githubusercontent.com/OStochastic/Daily-SPY-data-from-2000-2025/{SOURCE_COMMIT}/spy_data.csv'
SOURCE_SHA256 = '8624abd005c19c1ee57a68af9e1389d93cfc1df33fdd1c1d809ebcbb4c6429e4'
REFERENCE_URL = 'https://raw.githubusercontent.com/dcajasn/Riskfolio-Lib/7b1b26ac9760974c12ecefe290a9d3bd37b66b7a/tests/stock_prices.csv'
REFERENCE_SHA256 = '7f90cda49c733c2bdaf96abe6f4e94bfc0f4b1b301aef40761d0d7f73462e8c1'


def download(url):
    with urlopen(Request(url, headers={'User-Agent': 'NeonQuantResearch/1.0'}), timeout=45) as response:
        return response.read()


def validate_bars(bars):
    if not isinstance(bars.index, pd.DatetimeIndex) or bars.empty:
        raise ValueError('Expected nonempty daily bars with dated sessions')
    if bars.index.has_duplicates or not bars.index.is_monotonic_increasing:
        raise ValueError('Dates must be unique and increasing')
    if bars.index.isna().any() or bars.index.normalize().duplicated().any():
        raise ValueError('Invalid or duplicate sessions')
    values = bars[['open', 'high', 'low', 'close', 'volume']].to_numpy(dtype=float)
    if not np.isfinite(values).all() or (values[:, :4] <= 0).any() or (values[:, 4] < 0).any():
        raise ValueError('Invalid price or volume')
    if ((bars.high + 1e-7 < bars[['open', 'close', 'low']].max(axis=1)) |
            (bars.low - 1e-7 > bars[['open', 'close', 'high']].min(axis=1))).any():
        raise ValueError('Inconsistent OHLC bounds')
    return bars


def load_history():
    path = DATA / 'spy_source.csv'
    if not path.exists():
        raise FileNotFoundError('Run python -m neonquant research to download history.')
    raw = path.read_bytes()
    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:
        raise ValueError('Historical data checksum mismatch')
    bars = pd.read_csv(io.BytesIO(raw), skiprows=3,
                      names=['date', 'close', 'high', 'low', 'open', 'volume'], parse_dates=['date'])
    return validate_bars(bars.set_index('date'))


def prepare_data():
    DATA.mkdir(exist_ok=True)
    for name, url, expected in [('spy_source.csv', SOURCE_URL, SOURCE_SHA256),
                                ('reference_prices.csv', REFERENCE_URL, REFERENCE_SHA256)]:
        path = DATA / name
        raw = path.read_bytes() if path.exists() else download(url)
        if hashlib.sha256(raw).hexdigest() != expected:
            raise ValueError(f'Checksum verification failed: {name}')
        if not path.exists():
            path.write_bytes(raw)
    bars = load_history()
    ref = pd.read_csv(DATA / 'reference_prices.csv', index_col=0, parse_dates=True)['SPY']
    joined = pd.concat([bars.close.rename('source'), ref.rename('reference')], axis=1).dropna()
    diff = joined.pct_change().dropna().diff(axis=1).iloc[:, 1].abs()
    if len(joined) < 500 or diff.max() > .0001:
        raise ValueError('Independent overlapping return check failed')
    gaps = bars.index.to_series().diff().dt.days
    meta = {'symbol': 'SPY', 'source_url': SOURCE_URL, 'source_commit': SOURCE_COMMIT,
            'sha256': SOURCE_SHA256, 'rows': len(bars), 'start': str(bars.index[0].date()),
            'end': str(bars.index[-1].date()), 'reference_url': REFERENCE_URL,
            'reference_sha256': REFERENCE_SHA256, 'overlap_rows': len(joined),
            'overlap_start': str(joined.index[0].date()), 'overlap_end': str(joined.index[-1].date()),
            'max_daily_return_difference': float(diff.max()),
            'long_calendar_gaps': [str(d.date()) for d in gaps[gaps > 7].index],
            'max_absolute_daily_return': float(bars.close.pct_change().abs().max()),
            'adjustment': 'Adjusted OHLC inferred from structure and independently matching adjusted returns; vendor audit unavailable.',
            'limitations': 'Secondary public mirror ending August 2025. Not current data; never used for current orders.'}
    (DATA / 'provenance.json').write_text(json.dumps(meta, indent=2))
    return meta
