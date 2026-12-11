#!/usr/bin/env python3
"""Build an immutable dictionary release. Paths in config are relative to the config."""
import argparse
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import sqlite3
import subprocess
import sys
import unicodedata
import zlib

from mdict_utils.base.readmdict import MDD, MDX


def norm(text):
    return unicodedata.normalize('NFKC', text).strip().casefold()


def pack_content(content):
    raw = content.encode('utf-8')
    if len(raw) >= 256:
        packed = b'Z1' + zlib.compress(raw, 5)
        if len(packed) + 32 < len(raw):
            return packed
    return content


def safe_path(raw):
    raw = raw.replace('\\', '/').lstrip('/')
    parts = PurePosixPath(raw).parts
    if not parts or any(p in ('..', '.') or ':' in p or '\x00' in p for p in parts):
        raise ValueError(f'unsafe resource path: {raw!r}')
    return Path(*parts)


def transcode(path):
    dest = path.with_suffix('.mp3')
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', str(path), '-ac', '1', '-b:a', '32k', str(dest)], check=True)
    path.unlink()


def build(config_path, output):
    config_path = Path(config_path).resolve()
    root = config_path.parent
    output = Path(output).resolve()
    if output.exists() and any(output.iterdir()):
        raise ValueError('output directory must be empty; build into a new release directory')
    output.mkdir(parents=True, exist_ok=True)
    assets = output / 'assets'
    assets.mkdir()
    config = json.loads(config_path.read_text(encoding='utf-8'))
    db = sqlite3.connect(output / 'dictionary.sqlite3')
    db.executescript('''PRAGMA journal_mode=DELETE;
       CREATE TABLE dictionaries(id TEXT PRIMARY KEY, name TEXT NOT NULL, lang TEXT NOT NULL, priority INTEGER NOT NULL, css TEXT NOT NULL);
       CREATE TABLE entries(id INTEGER PRIMARY KEY, dict_id TEXT NOT NULL, key TEXT NOT NULL, key_norm TEXT NOT NULL, content TEXT NOT NULL);
       CREATE INDEX entries_exact ON entries(dict_id,key);
       CREATE INDEX entries_normalized ON entries(dict_id,key_norm);
       CREATE INDEX entries_suggest ON entries(key_norm);
    ''')
    seen = set()
    for item in config:
        ident = item['id']
        if not re.fullmatch(r'[a-z0-9][a-z0-9_-]{0,63}', ident) or ident in seen:
            raise ValueError(f'invalid or duplicate dictionary id: {ident!r}')
        seen.add(ident)
        if item['lang'] not in ('en', 'ja'):
            raise ValueError('dictionary lang must be en or ja')
        target = assets / ident
        target.mkdir()
        resource_dir = root / item.get('resources', '__missing__')
        if resource_dir.is_dir():
            for source in resource_dir.rglob('*'):
                if source.is_file() and source.suffix.lower() not in ('.mdx', '.mdd', '.rar', '.zip'):
                    dest = target / safe_path(source.relative_to(resource_dir).as_posix())
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(source, dest)
        mdds = item.get('mdd', [])
        for mdd in mdds:
            for name, content in MDD(str(root / mdd)).items():
                dest = target / safe_path(name.decode('utf-8', errors='strict'))
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(content)
        for spx in target.rglob('*'):
            if spx.is_file() and spx.suffix.lower() == '.spx':
                transcode(spx)
        css = [p.relative_to(target).as_posix() for p in target.rglob('*') if p.is_file() and p.suffix.lower() == '.css']
        db.execute('INSERT INTO dictionaries VALUES(?,?,?,?,?)', (ident,item['name'],item['lang'],int(item.get('priority',100)),json.dumps(css,ensure_ascii=False)))
        mdx = MDX(str(root / item['mdx']), substyle=True)
        batch = []
        for key, content in mdx.items():
            key = key.decode('utf-8', errors='strict').strip('\x00')
            content = content.decode('utf-8', errors='strict').strip('\x00')
            batch.append((ident, key, norm(key), pack_content(content)))
            if len(batch) >= 5000:
                db.executemany('INSERT INTO entries(dict_id,key,key_norm,content) VALUES(?,?,?,?)', batch)
                batch.clear()
        db.executemany('INSERT INTO entries(dict_id,key,key_norm,content) VALUES(?,?,?,?)', batch)
        db.commit()
        print(f'{ident}: {len(mdx)} entries', flush=True)
    db.execute('ANALYZE')
    db.close()
    (output / 'READY').write_text('ok\n', encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--config', required=True)
    parser.add_argument('--output', required=True)
    args = parser.parse_args()
    try:
        build(args.config, args.output)
    except Exception as exc:
        print(f'Build failed: {exc}', file=sys.stderr)
        raise
