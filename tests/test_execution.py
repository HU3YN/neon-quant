from datetime import datetime, timezone, timedelta
import threading
import numpy as np
import pandas as pd
import pytest
from neonquant import execution
from neonquant.broker import BrokerError
from neonquant.execution import PaperEngine, Store, order_plan

ACCOUNT = {'equity': '100000', 'cash': '100000', 'last_equity': '100000', 'status': 'ACTIVE',
           'trading_blocked': False, 'account_blocked': False}


class FrozenTime(datetime):
    current = datetime(2025, 8, 29, 13, 40, tzinfo=timezone.utc)

    @classmethod
    def now(cls, tz=None):
        return cls.current.astimezone(tz) if tz else cls.current.replace(tzinfo=None)


class FakeBroker:
    configured = True
    account_id = 'paper-account-one'

    def __init__(self):
        self.sent, self.lookups, self.open_orders = [], [], []
        self.balance = dict(ACCOUNT)
        self.quote_age, self.fail_submit, self.on_bars, self.on_portfolio = 0, False, None, None

    def clock(self): return {'timestamp': FrozenTime.now(timezone.utc).isoformat(), 'is_open': True}
    def calendar(self, start, end): return [{'date': '2025-08-28'}, {'date': '2025-08-29'}]
    def daily_bars(self, end_session):
        if self.on_bars: self.on_bars()
        prices = np.linspace(300, 600, 400)
        return pd.DataFrame({'open': prices, 'high': prices, 'low': prices, 'close': prices, 'volume': 100},
                            index=pd.bdate_range(end='2025-08-28', periods=400))
    def account(self): return dict(self.balance)
    def positions(self): return []
    def latest_trade(self): return {'p': 600, 't': (FrozenTime.now(timezone.utc) - timedelta(seconds=self.quote_age)).isoformat()}
    def orders(self, status='all'): return self.open_orders if status == 'open' else []
    def portfolio_history(self):
        if self.on_portfolio: self.on_portfolio()
        return {'timestamp': [], 'equity': []}
    def submit_order(self, side, qty, client_id):
        self.sent.append((side, qty, client_id))
        if self.fail_submit: raise TimeoutError('secret response must not leak')
        return {'id': 'order-one'}
    def order_by_client_id(self, value): self.lookups.append(value); return {'id': 'order-one'}


@pytest.fixture
def engine(tmp_path, monkeypatch):
    FrozenTime.current = datetime(2025, 8, 29, 13, 40, tzinfo=timezone.utc)
    monkeypatch.setattr(execution, 'datetime', FrozenTime)
    return PaperEngine(broker=FakeBroker(), store=Store(tmp_path / 'paper.sqlite'), eligible=True)


def test_whole_shares_cash_cap_and_no_short():
    p = order_plan(ACCOUNT, [], 600, .9)
    assert p['qty'] == 150 and p['side'] == 'buy'
    low_cash = dict(ACCOUNT, cash='1200')
    assert order_plan(low_cash, [], 600, .9)['qty'] == 1
    pos = [{'symbol': 'SPY', 'side': 'long', 'qty': '5.5'}]
    assert order_plan(ACCOUNT, pos, 600, 0)['qty'] == 5
    assert order_plan(ACCOUNT, [], 600, 0) is None
    big = dict(ACCOUNT, equity='200000', cash='200000')
    assert order_plan(big, [], 600, .9)['qty'] == 150


@pytest.mark.parametrize('field,value', [('equity','nan'),('equity','0'),('cash','-1'),('status','BLOCKED'),('trading_blocked',True)])
def test_invalid_account_rejected(field, value):
    with pytest.raises(BrokerError): order_plan(dict(ACCOUNT, **{field: value}), [], 600, .9)


@pytest.mark.parametrize('position', [{'symbol':'QQQ','side':'long','qty':'1'}, {'symbol':'SPY','side':'short','qty':'-1'}, {'symbol':'SPY','side':'long','qty':'nan'}])
def test_foreign_or_invalid_positions_rejected(position):
    with pytest.raises(BrokerError): order_plan(ACCOUNT, [position], 600, .9)


def test_no_order_until_armed_and_one_decision_after_restart(engine):
    engine.tick(); assert not engine.broker.sent
    engine.arm(); engine.tick(); engine.tick()
    assert engine.broker.sent == [('buy',150,'neon-aegis-2025-08-29')]
    restarted = PaperEngine(broker=engine.broker, store=engine.store, eligible=True)
    assert not restarted.armed
    restarted.tick(); restarted.arm(); restarted.tick()
    assert len(engine.broker.sent) == 1


def test_uncertain_submission_is_never_retried(engine):
    engine.tick(); engine.arm(); engine.broker.fail_submit=True; engine.tick()
    assert len(engine.broker.sent) == 1 and not engine.armed
    assert engine.store.intent('2025-08-29')['status'] == 'uncertain'
    engine.tick(); engine.arm(); engine.tick()
    assert len(engine.broker.sent) == 1
    assert engine.broker.lookups == ['neon-aegis-2025-08-29']
    assert 'secret response' not in str(engine.snapshot())


def test_stale_trade_pauses_without_order(engine):
    engine.tick(); engine.arm(); engine.broker.quote_age=301; engine.tick()
    assert not engine.broker.sent and not engine.armed


def test_open_order_blocks_new_submission(engine):
    engine.tick(); engine.arm(); engine.broker.open_orders=[{'id':'other'}]; engine.tick()
    assert not engine.broker.sent and not engine.store.intent('2025-08-29')


def test_drawdown_halts_and_persists(engine):
    engine.tick(); engine.arm(); engine.broker.balance.update(equity='79000',cash='79000'); engine.tick()
    assert not engine.armed and not engine.broker.sent
    assert 'drawdown' in engine.snapshot()['status']
    assert engine.store.high_water(79000) == 100000


def test_pause_during_refresh_is_respected(engine):
    engine.tick(); engine.arm()
    engine.broker.on_bars=engine.pause
    engine.tick()
    assert not engine.armed and not engine.broker.sent


def test_slow_refresh_crossing_end_of_window_does_not_submit(engine):
    engine.tick(); engine.arm()
    def delay(): FrozenTime.current += timedelta(minutes=21)
    engine.broker.on_portfolio=delay
    engine.tick()
    assert not engine.broker.sent
    assert 'waiting' in engine.snapshot()['status']


def test_atomic_intent_reservation(tmp_path):
    store=Store(tmp_path/'ledger.sqlite')
    answers=[]
    threads=[threading.Thread(target=lambda: answers.append(store.reserve('2025-08-29','neon-unique',{}))) for _ in range(8)]
    for t in threads:t.start()
    for t in threads:t.join()
    assert sum(answers)==1


def test_wrong_account_identity_cannot_reuse_profile(engine):
    engine.tick(); engine.broker.account_id='other-account'; engine.tick()
    assert not engine.snapshot()['checks_passed']
    assert 'another account' in engine.snapshot()['status']
