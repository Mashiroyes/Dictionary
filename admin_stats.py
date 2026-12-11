import glob
import gzip
import re
import time
import urllib.parse
from collections import Counter, defaultdict
from datetime import datetime

_DICT_RE = re.compile(
    r'dict\.mashiroyes\.xyz|"(?:GET|POST|HEAD) (?:/api/dict/|/dict-assets/|/dictionary\.(?:js|css))'
)
_LINE_RE = re.compile(
    r'^(\S+) \S+ \S+ \[([^\]]+)\] "([^"]+)" (\d{3}) (\S+) "([^"]*)" "([^"]*)"'
)
_QUERY_RE = re.compile(r'[?&]q=([^& ]+)')
_IGNORE_IPS = {'127.0.0.1', '::1', '47.90.241.54'}
_CACHE = {'ts': 0.0, 'data': None}
_CACHE_TTL = 15.0


def _parse_date(ts_str: str) -> str:
    # Example: 12/Dec/2026:00:21:16 +0800
    try:
        dt = datetime.strptime(ts_str.split(' ')[0], '%d/%b/%Y:%H:%M:%S')
        return dt.strftime('%Y-%m-%d')
    except ValueError:
        return 'unknown'


def _device_type(ua: str) -> str:
    low = ua.lower()
    if any(k in low for k in ('iphone', 'ipad', 'android', 'mobile')):
        return 'Mobile'
    if any(k in low for k in ('windows', 'macintosh', 'linux', 'x11')):
        return 'Desktop'
    return 'Other'


def collect_admin_stats(force: bool = False) -> dict:
    now = time.monotonic()
    if not force and _CACHE['data'] is not None and (now - _CACHE['ts']) < _CACHE_TTL:
        return _CACHE['data']

    # Read dedicated dict-access.log* first, plus historical access.log* for pre-split history.
    dict_logs = sorted(glob.glob('/var/log/nginx/dict-access.log*'))
    main_logs = sorted(glob.glob('/var/log/nginx/access.log*'))

    seen_lines = set()
    all_ips = set()
    all_lookup_ips = set()
    all_queries = Counter()
    total_requests = 0
    total_lookups = 0

    day_ips = defaultdict(set)
    day_lookup_ips = defaultdict(set)
    day_requests = Counter()
    day_lookups = Counter()
    day_queries = defaultdict(Counter)
    month_queries = defaultdict(Counter)
    ip_info = {}

    def process_file(path: str, is_dedicated: bool):
        nonlocal total_requests, total_lookups
        opener = gzip.open if path.endswith('.gz') else open
        try:
            fh = opener(path, 'rt', encoding='utf-8', errors='replace')
        except OSError:
            return
        with fh:
            for line in fh:
                if not is_dedicated and not _DICT_RE.search(line):
                    continue
                m = _LINE_RE.match(line)
                if not m:
                    continue
                ip, ts, req, status, _size, _ref, ua = m.groups()
                if ip in _IGNORE_IPS:
                    continue
                # Exclude admin page & admin API from visitor stats
                if ' /admin' in req or ' /api/dict/admin/' in req:
                    continue
                dedup_key = (ip, ts, req, status)
                if dedup_key in seen_lines:
                    continue
                seen_lines.add(dedup_key)

                day = _parse_date(ts)
                all_ips.add(ip)
                day_ips[day].add(ip)
                day_requests[day] += 1
                total_requests += 1

                rec = ip_info.get(ip)
                if rec is None:
                    rec = {'ip': ip, 'requests': 0, 'lookups': 0, 'last_seen': ts, 'device': _device_type(ua)}
                    ip_info[ip] = rec
                rec['requests'] += 1
                rec['last_seen'] = ts

                if '/api/dict/lookup' in req and status == '200':
                    all_lookup_ips.add(ip)
                    day_lookup_ips[day].add(ip)
                    day_lookups[day] += 1
                    total_lookups += 1
                    rec['lookups'] += 1
                    qm = _QUERY_RE.search(req)
                    if qm:
                        word = urllib.parse.unquote(qm.group(1)).strip()
                        if word:
                            all_queries[word] += 1
                            day_queries[day][word] += 1
                            month_queries[day[:7]][word] += 1

    for p in dict_logs:
        process_file(p, True)
    for p in main_logs:
        process_file(p, False)

    days_sorted = sorted(day_ips.keys(), reverse=True)
    daily = []
    for d in days_sorted:
        daily.append({
            'date': d,
            'unique_ips': len(day_ips[d]),
            'lookup_ips': len(day_lookup_ips[d]),
            'lookups': day_lookups[d],
            'requests': day_requests[d],
            'top_queries': [{'word': w, 'count': c} for w, c in day_queries[d].most_common(30)],
        })

    today_str = datetime.now().strftime('%Y-%m-%d')
    today_entry = next((x for x in daily if x['date'] == today_str), None)

    recent_visitors = sorted(
        ip_info.values(),
        key=lambda x: (x['lookups'], x['requests']),
        reverse=True,
    )[:25]

    data = {
        'generated_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'today': today_str,
        'summary': {
            'today_unique_ips': today_entry['unique_ips'] if today_entry else 0,
            'today_lookup_ips': today_entry['lookup_ips'] if today_entry else 0,
            'today_lookups': today_entry['lookups'] if today_entry else 0,
            'total_unique_ips': len(all_ips),
            'total_lookup_ips': len(all_lookup_ips),
            'total_lookups': total_lookups,
            'total_requests': total_requests,
            'days_tracked': len(daily),
        },
        'daily': daily,
        'monthly_top_queries': {m: [{'word': w, 'count': c} for w, c in cnt.most_common(30)] for m, cnt in month_queries.items()},
        'all_top_queries': [{'word': w, 'count': c} for w, c in all_queries.most_common(30)],
        'top_visitors': recent_visitors,
    }
    _CACHE['ts'] = now
    _CACHE['data'] = data
    return data