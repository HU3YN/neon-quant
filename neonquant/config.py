"""A selected .env never borrows another bot's credentials."""
import os
import re
from dataclasses import dataclass, field
from pathlib import Path
from dotenv import dotenv_values

ROOT = Path(__file__).resolve().parents[1]


@dataclass(frozen=True)
class Settings:
    profile: str
    port: int
    database: Path
    config_source: str
    api_key: str = field(repr=False)
    api_secret: str = field(repr=False)


def load_settings(env_file=None, *, root=ROOT):
    path = Path(env_file) if env_file is not None else root / '.env'
    if not path.is_absolute():
        path = root / path
    if env_file is not None and not path.is_file():
        raise ValueError('Requested .env file does not exist; no other credentials were loaded.')
    if path.is_file():
        values = dotenv_values(path, interpolate=False, encoding='utf-8-sig')
        source = path.name
    else:
        values, source = os.environ, 'process environment'
    profile = (values.get('NEON_PROFILE') or 'default').strip()
    if not re.fullmatch(r'[a-z0-9][a-z0-9_-]{0,39}', profile):
        raise ValueError('NEON_PROFILE requires 1–40 lowercase letters, digits, underscores or hyphens.')
    try:
        port = int(values.get('NEON_PORT') or '8765')
    except (ValueError, TypeError):
        raise ValueError('NEON_PORT must be a number between 1024 and 65535.') from None
    if not 1024 <= port <= 65535:
        raise ValueError('NEON_PORT must be between 1024 and 65535.')
    key = (values.get('APCA_API_KEY_ID') or '').strip()
    secret = (values.get('APCA_API_SECRET_KEY') or '').strip()
    if bool(key) != bool(secret):
        raise ValueError('Set both paper keys in the selected file, or leave both blank.')
    if '${' in key or '${' in secret:
        raise ValueError('Credential interpolation is disabled; enter keys in this file.')
    database = root / 'data' / ('paper.sqlite' if profile == 'default' else f'accounts/{profile}.sqlite')
    return Settings(profile, port, database, source, key, secret)
