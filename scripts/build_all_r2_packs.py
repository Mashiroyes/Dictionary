"""Prepare and verify remaining dictionaries sequentially, without changing live assets."""
import sqlite3
import subprocess
import sys
from pathlib import Path

scripts=Path('/opt/mashiro-dict/app/scripts')
for ident in (sys.argv[1:] or ('nihon-kokugo','daijisen','kojien','lu-gusun','xinshiji','meikyo','ingo')):
    folder=Path('/opt/mashiro-dict/pack-staging')/ident
    subprocess.run(['python3',str(scripts/'build_r2_asset_pack.py'),ident,str(folder)],check=True)
    with sqlite3.connect(folder/'index.sqlite3') as db:
        count=db.execute('SELECT COUNT(*) FROM resources').fetchone()[0]
    if count:
        subprocess.run(['python3',str(scripts/'upload_r2_asset_pack.py'),str(folder)],check=True)
    else:
        print(ident,'no media assets selected; remains local',flush=True)
