"""Alpaca adapter. The trading hostname is deliberately fixed to PAPER."""
import json
import os
from datetime import date, timedelta
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import pandas as pd
from .data import validate_bars

PAPER_URL = 'https://paper-api.alpaca.markets'
DATA_URL = 'https://data.alpaca.markets'


class BrokerError(RuntimeError):
    pass


class AlpacaPaper:
    def __init__(self, api_key=None, api_secret=None):
        if api_key is None and api_secret is None:
            api_key, api_secret = os.getenv('APCA_API_KEY_ID', ''), os.getenv('APCA_API_SECRET_KEY', '')
        self._key, self._secret = api_key or '', api_secret or ''
        self.account_id = None

    @property
    def configured(self):
        return bool(self._key and self._secret)

    def _request(self, path, *, data_api=False, query=None, payload=None):
        if not self.configured:
            raise BrokerError('Paper keys are not configured')
        url = (DATA_URL if data_api else PAPER_URL) + path
        if query:
            url += '?' + urlencode(query)
        req = Request(url, data=json.dumps(payload).encode() if payload is not None else None,
                      headers={'APCA-API-KEY-ID': self._key, 'APCA-API-SECRET-KEY': self._secret,
                               'Content-Type': 'application/json', 'User-Agent': 'NeonQuant/1.0'})
        try:
            with urlopen(req, timeout=15) as response:
                return json.load(response)
        except HTTPError as exc:
            raise BrokerError(f'Alpaca HTTP {exc.code} at {path}') from None
        except (URLError, TimeoutError, OSError, ValueError):
            raise BrokerError(f'Alpaca connection or response error at {path}') from None

    def account(self):
        value = self._request('/v2/account')
        if not value.get('id'):
            raise BrokerError('Missing Alpaca account identity')
        self.account_id = str(value['id'])
        fields = ('equity', 'cash', 'last_equity', 'status', 'trading_blocked', 'account_blocked')
        return {k: value.get(k) for k in fields}

    def positions(self):
        return self._request('/v2/positions')

    def orders(self, status='all'):
        return self._request('/v2/orders', query={'status': status, 'limit': 100, 'direction': 'desc'})

    def order_by_client_id(self, client_id):
        return self._request('/v2/orders:by_client_order_id', query={'client_order_id': client_id})

    def clock(self):
        return self._request('/v2/clock')

    def calendar(self, start, end):
        return self._request('/v2/calendar', query={'start': start, 'end': end})

    def daily_bars(self, end_session):
        end = date.fromisoformat(str(end_session))
        result = self._request('/v2/stocks/SPY/bars', data_api=True,
                               query={'timeframe': '1Day', 'adjustment': 'all', 'feed': 'iex',
                                      'start': (end - timedelta(days=600)).isoformat(),
                                      'end': (end + timedelta(days=1)).isoformat(), 'limit': 1000, 'sort': 'asc'})
        if result.get('next_page_token'):
            raise BrokerError('Daily history requires an unexpected additional page')
        rows = result.get('bars') or []
        if not rows:
            raise BrokerError('Alpaca returned no daily bars')
        frame = pd.DataFrame(rows).rename(columns={'o': 'open', 'h': 'high', 'l': 'low', 'c': 'close', 'v': 'volume'})
        frame.index = pd.to_datetime(frame.pop('t'), utc=True).dt.tz_convert('America/New_York').dt.tz_localize(None).dt.normalize()
        return validate_bars(frame.loc[frame.index <= pd.Timestamp(end)])

    def latest_trade(self):
        return self._request('/v2/stocks/SPY/trades/latest', data_api=True, query={'feed': 'iex'})['trade']

    def portfolio_history(self):
        return self._request('/v2/account/portfolio/history', query={'period': '1M', 'timeframe': '1D', 'extended_hours': 'false'})

    def submit_order(self, side, qty, client_id):
        if side not in ('buy', 'sell') or type(qty) is not int or qty <= 0:
            raise BrokerError('Only positive whole-share SPY orders are supported')
        return self._request('/v2/orders', payload={'symbol': 'SPY', 'side': side, 'qty': str(qty),
                             'type': 'market', 'time_in_force': 'day', 'extended_hours': False,
                             'client_order_id': client_id})
