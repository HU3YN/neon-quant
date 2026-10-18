"""Build an allowlisted Windows ZIP and a secret-free source recovery bundle."""
import base64
import hashlib
import io
import json
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]


def source_files():
    names = ['README.md', 'requirements.txt', 'requirements-dev.txt', '.gitignore', '.gitattributes',
             '.env.example', '.env.second.example', 'launch.bat', 'launch-second.bat', 'data/.gitkeep',
             'package.json', 'package-lock.json']
    for folder, patterns in {'neonquant':['*.py'], 'tests':['*.py'], 'scripts':['*.py','*.sh','*.mjs'],
                             'static':['*.js','*.css'], 'static/licenses':['*.txt'],
                             'frontend/city':['*.js'], 'templates':['*.html'], 'docs':['*.md'],
                             'docs/images':['*.png']}.items():
        for pattern in patterns:
            names.extend(p.relative_to(ROOT).as_posix() for p in (ROOT/folder).glob(pattern))
    return sorted(set(names))


def archive(names, *, distribution=False):
    output = io.BytesIO()
    with zipfile.ZipFile(output, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for name in names:
            path = ROOT/name
            if path.is_symlink(): raise ValueError('Package refuses symlinks')
            raw = path.read_bytes()
            if name.endswith('.bat'): raw = raw.replace(b'\r\n',b'\n').replace(b'\n',b'\r\n')
            z.writestr(('neon-quant/' if distribution else '')+name,raw)
        if distribution:
            # Never read the actual local .env. A distribution contains only blank template fields.
            z.writestr('neon-quant/.env',(ROOT/'.env.example').read_bytes())
    return output.getvalue()


def main():
    source = archive(source_files())
    recovery_sha = hashlib.sha256(source).hexdigest()
    (ROOT.parent/'neon-quant-source-recovery.zip').write_bytes(source)
    names = source_files()+['reports/research.json','reports/selection.json','reports/RESULTS.md',
                             'data/spy_source.csv','data/reference_prices.csv','data/provenance.json']
    windows = archive(names,distribution=True)
    out = ROOT.parent/'neon-quant-windows.zip'
    out.write_bytes(windows)
    with zipfile.ZipFile(io.BytesIO(windows)) as z:
        assert z.testzip() is None
        assert not any('.sqlite' in name or '/.git/' in name or '/.venv/' in name for name in z.namelist())
        assert z.read('neon-quant/.env') == (ROOT/'.env.example').read_bytes()
    # This code is embedded in a saved install script so an empty checkout can be restored.
    # Preflight every destination before writing. Differing user files must never be overwritten.
    restore = f'''import base64, hashlib, io, os, pathlib, zipfile
repo = pathlib.Path(os.environ.get("NEON_RECOVERY_ROOT", "/workspace/tradingbotv3")).resolve()
raw = base64.b64decode("{base64.b64encode(source).decode()}")
assert hashlib.sha256(raw).hexdigest() == "{recovery_sha}", "Recovery checksum mismatch"
if not (repo / "neonquant/web.py").is_file() or not (repo / "scripts/setup.sh").is_file():
    with zipfile.ZipFile(io.BytesIO(raw)) as bundle:
        for member in bundle.infolist():
            target = (repo / member.filename).resolve()
            if not target.is_relative_to(repo):
                raise RuntimeError("Unsafe recovery path")
            if target.exists() and (not target.is_file() or target.read_bytes() != bundle.read(member)):
                raise RuntimeError("Recovery stopped to preserve existing file: " + member.filename)
        for member in bundle.infolist():
            target = repo / member.filename
            if not target.exists():
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(bundle.read(member))
    print("Restored verified Neon Quant source into empty checkout")
else:
    print("Existing application preserved; recovery was not needed")
'''
    script = '#!/usr/bin/env bash\nset -euo pipefail\npython3 - <<\'NEON_SOURCE_RECOVERY\'\n'+restore+'NEON_SOURCE_RECOVERY\ncd "${NEON_RECOVERY_ROOT:-/workspace/tradingbotv3}"\nbash scripts/setup.sh\n'
    (ROOT.parent/'neon-recovery-install.sh').write_text(script)
    (ROOT.parent/'neon-recovery-restore.py').write_text(restore)
    manifest = {'windows_zip':str(out),'windows_bytes':len(windows),'windows_sha256':hashlib.sha256(windows).hexdigest(),
                'source_sha256':recovery_sha,'source_files':len(source_files()),'install_script_bytes':len(script)}
    (ROOT.parent/'neon-package-manifest.json').write_text(json.dumps(manifest,indent=2))
    print(json.dumps(manifest,indent=2))


if __name__=='__main__':main()
