#!/bin/sh
set -eu
base=/opt/mashiro-dict
archive="$base/requested-20261211.tar.gz"
expected_size=989369497
expected_sha=25092426a4fed0c2a367ad05a5ffa647bd79f0cec380f68bf7c5f4cd11852ddd
stage="$base/releases/requested-20261211"
for attempt in $(seq 1 1440); do
  actual=$(stat -c %s "$archive" 2>/dev/null || printf 0)
  if [ "$actual" = "$expected_size" ]; then break; fi
  if [ "$actual" -gt "$expected_size" ]; then echo 'Unexpected archive size'; exit 1; fi
  sleep 10
done
[ "$(stat -c %s "$archive")" = "$expected_size" ] || { echo 'Upload did not finish within four hours'; exit 1; }
printf '%s  %s\n' "$expected_sha" "$archive" | sha256sum -c -
test ! -e "$stage"
mkdir -p "$stage"
tar -xzf "$archive" -C "$stage"
python3 "$base/app/deploy/install-requested.py" "$stage"
ids='shinmeikai8 kadokawa-kogo gakken-kogo guhanyu shinjigen jitsu kanjipedia scientific-ja-en'
python3 "$base/app/scripts/build_all_r2_packs.py" $ids
python3 "$base/app/scripts/activate_r2_packs.py" $ids
echo 'All requested dictionaries imported and eligible media verified on R2'
