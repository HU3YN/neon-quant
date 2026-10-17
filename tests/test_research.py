import json
import numpy as np
import pandas as pd
import pytest
from neonquant.backtest import backtest
from neonquant.config import ROOT
from neonquant.data import load_history, validate_bars
from neonquant.strategy import targets, signal_snapshot


def bars(close):
    close = np.asarray(close, dtype=float)
    return pd.DataFrame({'open': close, 'high': close, 'low': close, 'close': close, 'volume': 1000},
                        index=pd.bdate_range('2000-01-03', periods=len(close)))


@pytest.mark.parametrize('strategy', ['aegis', 'sentinel', 'vector'])
def test_future_prices_do_not_change_past_signals(strategy):
    first = bars(np.linspace(100, 200, 600))
    changed = first.copy()
    changed.iloc[400:, :4] *= 2
    pd.testing.assert_series_equal(targets(first, strategy).iloc[:400], targets(changed, strategy).iloc[:400])


def test_completed_close_executes_next_open():
    frame = bars(np.linspace(100, 200, 400))
    r = backtest(frame, 'sentinel', '2000-01-01', '2005-01-01')
    assert r['trades'][0]['date'] == str(frame.index[253].date())
    assert r['trades'][0]['signal_date'] == str(frame.index[252].date())
    assert r['trades'][0]['price'] == frame.open.iloc[253]


def test_buyhold_accounting_and_initial_drawdown():
    frame = bars(np.full(400, 100.))
    r = backtest(frame, 'buyhold', '2000-01-01', '2005-01-01', cost_bps=100)
    assert r['metrics']['final_equity'] == pytest.approx(100_000 / 1.01)
    assert r['metrics']['max_drawdown'] == pytest.approx(1 / 1.01 - 1)
    assert len(r['trades']) == 1
    assert min(p['cash'] for p in r['curve']) >= -1e-8


def test_exit_loss_reconciles_cash_and_realized_profit():
    frame = bars(np.r_[np.linspace(100, 200, 300), np.full(100, 70)])
    r = backtest(frame, 'sentinel', '2000-01-01', '2005-01-01')
    assert any(t['side'] == 'sell' and t['realized_pnl'] < 0 for t in r['trades'])
    assert r['metrics']['net_profit'] == pytest.approx(r['metrics']['realized_pnl'] + r['metrics']['unrealized_pnl'])
    assert r['curve'][-1]['units'] == 0


@pytest.mark.parametrize('bad', ['duplicate', 'negative', 'infinity', 'bounds', 'unsorted'])
def test_invalid_daily_prices_fail(bad):
    f = bars(np.arange(1, 301))
    if bad == 'duplicate': f.index = pd.DatetimeIndex([f.index[0]] * len(f))
    if bad == 'negative': f.loc[f.index[0], 'close'] = -1
    if bad == 'infinity': f.loc[f.index[0], 'close'] = np.inf
    if bad == 'bounds': f.loc[f.index[0], 'high'] = .5
    if bad == 'unsorted': f = f.iloc[::-1]
    with pytest.raises(ValueError): validate_bars(f)


def test_warmup_cap_and_signal_length():
    f = bars(np.linspace(100, 200, 400))
    for strategy in ('aegis', 'sentinel', 'vector'):
        w = targets(f, strategy)
        assert w.iloc[:252].isna().all()
        assert w.dropna().between(0, .9).all()
    with pytest.raises(ValueError): signal_snapshot(f.iloc[:252], 'aegis')


def test_full_research_reconciles_and_reproduces_recorded_result():
    report = json.loads((ROOT / 'reports/research.json').read_text())
    validation = report['selection']['validation']
    eligible = [s for s, m in validation.items() if m['cagr'] > 0 and m['max_drawdown'] >= -.2]
    assert report['selected'] == max(eligible, key=lambda s: validation[s]['sharpe']) == 'aegis'
    assert report['historical_gate_passed']
    assert report['candidates']['aegis']['metrics']['final_equity'] == pytest.approx(150433.563646, abs=.01)
    assert report['candidates']['aegis']['metrics']['trade_count'] == 152
    for r in (report['candidates'] | report['benchmarks']).values():
        m = r['metrics']
        assert m['realized_pnl'] + m['unrealized_pnl'] == pytest.approx(m['net_profit'], abs=1e-6)
        assert np.prod([1 + v for v in m['annual_returns'].values()]) == pytest.approx(m['final_equity'] / 100_000)
        assert min(p['cash'] for p in r['curve']) >= -1e-6
        assert all(p['units'] >= 0 for p in r['curve'])
        assert all(t['cost'] == pytest.approx(t['notional'] * .001) for t in r['trades'])
        assert all(t['signal_date'] < t['date'] for t in r['trades'])
    assert report['cost_stress']['50']['net_profit'] < report['cost_stress']['25']['net_profit'] < report['candidates']['aegis']['metrics']['net_profit']
    source = load_history()
    test = source.loc['2018-01-01':'2025-08-29']
    passive = 100000 / (test.open.iloc[0] * 1.001) * test.close.iloc[-1]
    assert passive == pytest.approx(report['benchmarks']['buyhold']['metrics']['final_equity'])
