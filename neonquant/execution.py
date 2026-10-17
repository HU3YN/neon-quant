"""One durable decision per session; restart paused; never retry an uncertain POST."""
import json
import math
import sqlite3
import threading
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone, time
from pathlib import Path
from zoneinfo import ZoneInfo
import pandas as pd
from .broker import AlpacaPaper, BrokerError
from .config import ROOT
from .strategy import signal_snapshot, REBALANCE_BAND

NY = ZoneInfo('America/New_York')


class Store:
    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.connect() as db:
            db.executescript('''CREATE TABLE IF NOT EXISTS intents
              (session TEXT PRIMARY KEY, client_id TEXT UNIQUE, payload TEXT, status TEXT, updated TEXT);
              CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, time TEXT, message TEXT);
              CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT);
              CREATE TABLE IF NOT EXISTS snapshots (id INTEGER PRIMARY KEY, time TEXT, equity REAL);''')

    @contextmanager
    def connect(self):
        db = sqlite3.connect(self.path, timeout=10)
        db.row_factory = sqlite3.Row
        try:
            with db:
                yield db
        finally:
            db.close()

    def event(self, message):
        with self.connect() as db:
            db.execute('INSERT INTO events(time,message) VALUES (?,?)', (datetime.now(timezone.utc).isoformat(), message))

    def recent_events(self):
        with self.connect() as db:
            return [dict(r) for r in db.execute('SELECT time,message FROM events ORDER BY id DESC LIMIT 40')]

    def bind_account(self, account_id):
        with self.connect() as db:
            db.execute('INSERT OR IGNORE INTO settings VALUES (?,?)', ('account_id', account_id))
            if db.execute("SELECT value FROM settings WHERE key='account_id'").fetchone()[0] != account_id:
                raise BrokerError('This profile belongs to another account. Use a new profile name and port.')

    def high_water(self, equity):
        with self.connect() as db:
            db.execute('BEGIN IMMEDIATE')
            row = db.execute("SELECT value FROM settings WHERE key='high_water'").fetchone()
            high = max(equity, float(row[0]) if row else equity)
            db.execute('INSERT OR REPLACE INTO settings VALUES (?,?)', ('high_water', str(high)))
            db.execute('INSERT INTO snapshots(time,equity) VALUES (?,?)', (datetime.now(timezone.utc).isoformat(), equity))
            return high

    def reserve(self, session, client_id, payload):
        with self.connect() as db:
            return db.execute('INSERT OR IGNORE INTO intents VALUES (?,?,?,?,?)',
                              (session, client_id, json.dumps(payload), 'reserved', datetime.now(timezone.utc).isoformat())).rowcount == 1

    def intent(self, session):
        with self.connect() as db:
            row = db.execute('SELECT * FROM intents WHERE session=?', (session,)).fetchone()
            return dict(row) if row else None

    def update_intent(self, session, status):
        with self.connect() as db:
            db.execute('UPDATE intents SET status=?,updated=? WHERE session=?',
                       (status, datetime.now(timezone.utc).isoformat(), session))


def order_plan(account, positions, price, target_weight):
    try:
        equity, cash = float(account['equity']), float(account['cash'])
        price, target_weight = float(price), float(target_weight)
    except (ValueError, TypeError, KeyError):
        raise BrokerError('Invalid account or price values') from None
    if not all(math.isfinite(v) for v in (equity, cash, price, target_weight)) or equity <= 0 or cash < 0 or price <= 0:
        raise BrokerError('Account must have positive equity, nonnegative cash and a valid price')
    if account.get('status') != 'ACTIVE' or account.get('trading_blocked') or account.get('account_blocked'):
        raise BrokerError('Account is not available for trading')
    if not 0 <= target_weight <= .90:
        raise BrokerError('Target exceeds the unleveraged allocation cap')
    held = 0.
    for position in positions:
        try:
            qty = float(position['qty'])
        except (ValueError, TypeError, KeyError):
            raise BrokerError('Invalid position') from None
        if position.get('symbol') != 'SPY' or position.get('side') != 'long' or not math.isfinite(qty) or qty < 0:
            raise BrokerError('Use a dedicated account with only long SPY positions')
        held += qty
    budget = min(equity, 100_000.)
    desired_weight = target_weight * budget / equity
    current_weight = held * price / equity
    if abs(desired_weight - current_weight) < REBALANCE_BAND and not (target_weight == 0 and held >= 1):
        return None
    delta = math.floor(target_weight * budget / price) - math.floor(held)
    if delta > 0:
        qty = min(delta, math.floor(cash * .995 / price))
        side = 'buy'
    else:
        qty, side = min(-delta, math.floor(held)), 'sell'
    if qty <= 0:
        return None
    if qty * price > 100_000:
        raise BrokerError('Order exceeds the $100,000 notional guard')
    return {'side': side, 'qty': qty, 'symbol': 'SPY', 'estimated_notional': qty * price,
            'target_weight': target_weight}


class PaperEngine:
    def __init__(self, strategy='aegis', *, broker=None, store=None, eligible=False):
        if strategy != 'aegis':
            raise ValueError('Only Aegis is enabled for paper execution')
        self.strategy, self.broker = strategy, broker or AlpacaPaper()
        self.store, self.eligible = store or Store(ROOT / 'data/paper.sqlite'), eligible
        self.lock, self.tick_lock = threading.RLock(), threading.Lock()
        self.stop_event = threading.Event()
        self.armed = False
        self.state = {'connected': False, 'checks_passed': False, 'account': None, 'positions': [],
                      'orders': [], 'signal': None, 'price': None, 'price_history': [], 'portfolio': None,
                      'status': 'Paper keys not configured' if not self.broker.configured else 'Waiting for first refresh'}

    def snapshot(self):
        with self.lock:
            state = dict(self.state, armed=self.armed, configured=self.broker.configured,
                         strategy=self.strategy, mode='paper', eligible=self.eligible)
        state['events'] = self.store.recent_events()
        return state

    def arm(self):
        with self.lock:
            if not self.eligible or not self.broker.configured or not self.state['connected'] or not self.state['checks_passed']:
                raise BrokerError('Refresh a valid paper account and pass research checks before arming')
            self.armed = True
            self.store.event('User armed Aegis paper execution')

    def pause(self):
        with self.lock:
            self.armed = False
            self.state['status'] = 'Paused. Existing broker orders and positions remain active.'
            self.store.event('User paused new submissions')

    def tick(self):
        if not self.broker.configured or not self.tick_lock.acquire(blocking=False):
            return
        try:
            self._refresh()
        except Exception as exc:
            # Do not expose arbitrary exception messages containing broker data or credentials.
            message = str(exc) if isinstance(exc, BrokerError) else 'Paper refresh failed validation or connection checks'
            with self.lock:
                self.armed = False
                self.state.update(connected=False, checks_passed=False, status=message)
            self.store.event(message)
        finally:
            self.tick_lock.release()

    def _refresh(self):
        now = datetime.now(NY)
        clock = self.broker.clock()
        clock_time = pd.Timestamp(clock['timestamp']).to_pydatetime()
        if abs((now - clock_time).total_seconds()) > 120:
            raise BrokerError('Local clock disagrees with Alpaca by more than two minutes')
        calendars = self.broker.calendar((now.date() - timedelta(days=14)).isoformat(), now.date().isoformat())
        previous = max(c['date'] for c in calendars if c['date'] < now.date().isoformat())
        bars = self.broker.daily_bars(previous)
        if str(bars.index[-1].date()) != previous:
            raise BrokerError('Daily signal data is stale')
        signal = signal_snapshot(bars, self.strategy)
        account, positions = self.broker.account(), self.broker.positions()
        if not self.broker.account_id:
            raise BrokerError('Missing Alpaca account identity')
        self.store.bind_account(self.broker.account_id)
        trade = self.broker.latest_trade()
        price = float(trade['p'])
        plan = order_plan(account, positions, price, signal['target_weight'])
        equity = float(account['equity'])
        drawdown = equity / self.store.high_water(equity) - 1
        orders, open_orders = self.broker.orders(), self.broker.orders('open')
        portfolio = self.broker.portfolio_history()
        now = datetime.now(NY)  # All slow I/O must complete before the execution-window check.
        quote_age = (now - pd.Timestamp(trade['t']).to_pydatetime()).total_seconds()
        position_fields = ('symbol', 'side', 'qty', 'market_value', 'avg_entry_price', 'unrealized_pl', 'current_price')
        order_fields = ('id', 'client_order_id', 'symbol', 'side', 'qty', 'filled_qty', 'filled_avg_price', 'status', 'submitted_at', 'filled_at')
        with self.lock:
            self.state.update(connected=True, checks_passed=True, account=account,
                              positions=[{k: p.get(k) for k in position_fields} for p in positions],
                              orders=[{k: o.get(k) for k in order_fields} for o in orders], signal=signal,
                              price=price, price_time=trade['t'], quote_age=quote_age, updated=now.isoformat(),
                              portfolio=portfolio, drawdown=drawdown, market_open=bool(clock['is_open']),
                              plan=plan, price_history=[{'date': str(d.date()), 'price': float(r.close)} for d, r in bars.tail(120).iterrows()])
            if drawdown <= -.20:
                raise BrokerError('Observed account drawdown reached 20%; new orders halted. Positions are not liquidated.')
            if not self.armed:
                self.state['status'] = 'Connected · paused'
                return
            if now.date() != clock_time.astimezone(NY).date() or not clock['is_open'] or not time(9, 35) <= now.time().replace(tzinfo=None) < time(10):
                self.state['status'] = 'Armed · waiting for 09:35–10:00 New York time'
                return
            if not -30 <= quote_age <= 300:
                raise BrokerError('Latest IEX trade is stale; new orders paused')
            self._decide(now.date().isoformat(), plan, open_orders)

    def _decide(self, session, plan, open_orders):
        prior = self.store.intent(session)
        if prior:
            if prior['status'] in ('reserved', 'uncertain'):
                self.broker.order_by_client_id(prior['client_id'])
                self.store.update_intent(session, 'reconciled')
            self.state['status'] = 'Today’s decision is already recorded'
            return
        if open_orders:
            self.state['status'] = 'Waiting for existing broker orders'
            return
        client_id = f'neon-{self.strategy}-{session}'
        if not self.store.reserve(session, client_id, plan):
            return
        if not plan:
            self.store.update_intent(session, 'hold')
            self.store.event('Daily decision: hold current allocation')
            self.state['status'] = 'Today’s decision: hold'
            return
        try:
            self.broker.submit_order(plan['side'], plan['qty'], client_id)
        except Exception:
            self.store.update_intent(session, 'uncertain')
            raise BrokerError('Submission outcome uncertain. Inspect Alpaca orders; this app will not resubmit today.') from None
        self.store.update_intent(session, 'submitted')
        self.store.event(f"Paper order submitted: {plan['side']} {plan['qty']} SPY")
        self.state['status'] = 'Paper order submitted; awaiting broker fill'

    def start(self):
        def loop():
            while not self.stop_event.is_set():
                self.tick()
                self.stop_event.wait(60)
        thread = threading.Thread(target=loop, daemon=True, name='neon-paper')
        thread.start()
        return thread
