import hashlib
import json
from datetime import datetime, timezone
from .data import ROOT, prepare_data, load_history
from .strategy import CANDIDATES, signal_snapshot
from .backtest import backtest


def run_research():
    provenance = prepare_data()
    bars = load_history()
    directory = ROOT / 'reports'
    directory.mkdir(exist_ok=True)
    validation = {s: backtest(bars, s, '2010-01-01', '2017-12-31')['metrics'] for s in CANDIDATES}
    eligible = [s for s in CANDIDATES if validation[s]['cagr'] > 0 and validation[s]['max_drawdown'] >= -.20]
    selected = max(eligible, key=lambda s: validation[s]['sharpe']) if eligible else None
    selection = {'selected': selected, 'validation': validation, 'eligible': eligible,
                 'rule': 'Highest validation Sharpe with positive CAGR and drawdown <=20%',
                 'protocol_sha256': hashlib.sha256((ROOT / 'docs/PROTOCOL.md').read_bytes()).hexdigest()}
    (directory / 'selection.json').write_text(json.dumps(selection, indent=2))
    results = {s: backtest(bars, s, '2018-01-01', '2025-08-29') for s in CANDIDATES}
    benchmarks = {s: backtest(bars, s, '2018-01-01', '2025-08-29') for s in ('benchmark90', 'buyhold')}
    stress = {str(b): backtest(bars, selected, '2018-01-01', '2025-08-29', cost_bps=b)['metrics'] for b in (25, 50)} if selected else {}
    passed = bool(selected and results[selected]['metrics']['net_profit'] > 0
                  and results[selected]['metrics']['max_drawdown'] >= -.20
                  and all(m['net_profit'] > 0 for m in stress.values()))
    report = {'generated_at': datetime.now(timezone.utc).isoformat(), 'provenance': provenance,
              'selection': selection, 'selected': selected, 'historical_gate_passed': passed,
              'development': {s: backtest(bars, s, '2001-01-01', '2009-12-31')['metrics'] for s in CANDIDATES},
              'candidates': results, 'benchmarks': benchmarks, 'cost_stress': stress,
              'signals': {s: signal_snapshot(bars, s) for s in CANDIDATES},
              'limitations': ['Historical profits do not guarantee future performance.',
                             'Secondary adjusted-price mirror ends August 2025; not a live feed.',
                             'Aegis underperformed passive SPY return and Sharpe; no demonstrated alpha.',
                             'Single surviving ETF, single country, publicly known historical split.',
                             'No taxes, cash interest or dynamic market-impact model.',
                             'Paper IEX data and post-open whole-share fills differ from this adjusted next-open model.']}
    tmp = directory / 'research.json.tmp'
    tmp.write_text(json.dumps(report, indent=2, allow_nan=False))
    tmp.replace(directory / 'research.json')
    lines = ['# Historical results', '', f'Selected on 2010–2017: **{selected}**. Held out: January 2, 2018–August 29, 2025.', '',
             '| Strategy | CAGR | Max drawdown | Sharpe | Net profit | Rebalances |', '|---|---:|---:|---:|---:|---:|']
    for s, r in (results | benchmarks).items():
        m = r['metrics']
        lines.append(f"| {s} | {m['cagr']:.2%} | {m['max_drawdown']:.2%} | {m['sharpe']:.2f} | ${m['net_profit']:,.2f} | {m['trade_count']} |")
    lines += ['', f'Historical gate passed: {passed}. Initial capital $100,000; costs 10 bps per traded dollar per side.', '']
    for b, m in stress.items():
        lines.append(f"- {b} bps/side: profit ${m['net_profit']:,.2f}, CAGR {m['cagr']:.2%}, drawdown {m['max_drawdown']:.2%}.")
    lines += [''] + ['- ' + x for x in report['limitations']]
    lines += ['', 'All trades, daily curves, annual returns, source hashes and validation results are in research.json. No holdout retuning was performed.']
    (directory / 'RESULTS.md').write_text('\n'.join(lines) + '\n')
    return report
