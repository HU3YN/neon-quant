import os
import pytest
from neonquant.config import load_settings
from neonquant.execution import Store
from neonquant.broker import BrokerError


def test_file_is_exclusive_and_does_not_mutate_environment(tmp_path, monkeypatch):
    monkeypatch.setenv('APCA_API_KEY_ID', 'global-key')
    monkeypatch.setenv('APCA_API_SECRET_KEY', 'global-secret')
    path = tmp_path / '.env'
    path.write_text('APCA_API_KEY_ID=local-key\nAPCA_API_SECRET_KEY=local-secret\n')
    settings = load_settings(root=tmp_path)
    assert settings.api_key == 'local-key' and settings.api_secret == 'local-secret'
    assert os.environ['APCA_API_KEY_ID'] == 'global-key'
    assert 'local-key' not in repr(settings)
    path.write_text('APCA_API_KEY_ID=\nAPCA_API_SECRET_KEY=\n')
    assert not load_settings(root=tmp_path).api_key


def test_process_fallback_only_without_a_file(tmp_path, monkeypatch):
    monkeypatch.setenv('APCA_API_KEY_ID', 'global-key')
    monkeypatch.setenv('APCA_API_SECRET_KEY', 'global-secret')
    assert load_settings(root=tmp_path).api_key == 'global-key'
    with pytest.raises(ValueError): load_settings('.missing', root=tmp_path)


@pytest.mark.parametrize('content', ['APCA_API_KEY_ID=only', 'NEON_PROFILE=../escape', 'NEON_PROFILE=Upper',
                                      'NEON_PORT=80', 'NEON_PORT=65536', 'NEON_PORT=word',
                                      'APCA_API_KEY_ID=${KEY}\nAPCA_API_SECRET_KEY=secret'])
def test_bad_configuration_fails_closed(tmp_path, content):
    (tmp_path / '.env').write_text(content)
    with pytest.raises(ValueError): load_settings(root=tmp_path)


def test_separate_profile_databases_and_windows_bom(tmp_path):
    for profile in ('first', 'second'):
        (tmp_path / f'.env.{profile}').write_text(f'APCA_API_KEY_ID={profile}\nAPCA_API_SECRET_KEY=secret\nNEON_PROFILE={profile}\nNEON_PORT={8765 if profile == "first" else 8766}', encoding='utf-8-sig')
    first, second = [load_settings(f'.env.{p}', root=tmp_path) for p in ('first', 'second')]
    assert first.api_key == 'first' and second.api_key == 'second'
    assert first.database != second.database and first.port != second.port
    a, b = Store(first.database), Store(second.database)
    a.bind_account('one'); b.bind_account('two')
    assert a.high_water(100000) == 100000
    with pytest.raises(BrokerError): a.bind_account('two')
    assert a.high_water(90000) == 100000
    assert b.high_water(50000) == 50000
    a.event('first only')
    assert not b.recent_events()
