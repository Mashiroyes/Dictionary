from pathlib import Path
import shutil
import subprocess
import sys

config = Path('/etc/nginx/conf.d/plan-https.conf')
snippet = Path('/etc/nginx/mashiro-dictionary.inc')
original = config.read_text()
marker = ' include /etc/nginx/mashiro-dictionary.inc;\n'
if marker in original:
    print('already active')
    sys.exit(0)
needle = ' location / {\n'
if original.count(needle) != 1:
    raise SystemExit('unexpected nginx configuration; no change made')
backup = Path('/etc/nginx/conf.d/plan-https.conf.before-dictionary')
if not backup.exists():
    shutil.copy2(config, backup)
shutil.copy2('/opt/mashiro-dict/app/deploy/nginx-dict.conf', snippet)
config.write_text(original.replace(needle, marker + needle, 1))
test = subprocess.run(['nginx','-t'])
if test.returncode:
    config.write_text(original)
    raise SystemExit('nginx test failed; restored previous configuration')
subprocess.run(['systemctl','reload','nginx'], check=True)
print('main site dictionary navigation activated')
