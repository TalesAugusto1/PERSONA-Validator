#!/usr/bin/env python3
"""Fetch Google Trends interest over time and related queries for up to 5 keywords (pytrends).

Intended to run on Tales's Windows PC gnome-castle (home IP), because Google
Trends returned HTTP 429 / the "sorry" page to the cloud box on past runs.
If Google rate-limits, this script stops, says so, and exits 5. It never tries
to bypass the block (no proxies, no cookie tricks).

Interest values are relative (0-100 within the request), not absolute volume.
Compare terms only inside one request; add a shared anchor term across requests.

Examples (PowerShell on gnome-castle, venv at G:\\ai\\validator\\.venv):
  G:\\ai\\validator\\.venv\\Scripts\\python.exe scripts\\google_trends.py "precificar doces" "planilha de precificacao" --out-dir G:\\ai\\validator\\out
  python scripts/google_trends.py "app confeitaria" --geo BR --timeframe "today 5-y" --related
"""
from __future__ import annotations

import argparse
import datetime as dt
import sys
import time
from pathlib import Path

try:
    from pytrends.request import TrendReq
    from pytrends import exceptions as pt_exc
except ImportError:  # pragma: no cover
    print("Missing dependency: pip install -r requirements.txt", file=sys.stderr)
    sys.exit(3)


def parse_args(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("keywords", nargs="+", help="1 to 5 keywords")
    p.add_argument("--geo", default="BR", help="region code (default: BR)")
    p.add_argument("--timeframe", default="today 12-m",
                   help="e.g. 'today 12-m', 'today 5-y', '2025-01-01 2026-12-01' (default: today 12-m)")
    p.add_argument("--hl", default="pt-BR")
    p.add_argument("--tz", type=int, default=180, help="timezone offset in minutes (default: 180 = UTC-3)")
    p.add_argument("--related", action="store_true", help="also fetch related queries (top + rising)")
    p.add_argument("--retries", type=int, default=2, help="retries on 429 with backoff (default: 2)")
    p.add_argument("--out-dir", default="trends_out", help="output folder (on gnome-castle use G:\\ai\\validator\\out)")
    return p.parse_args(argv)


def is_rate_limited(exc: Exception) -> bool:
    return isinstance(exc, getattr(pt_exc, "TooManyRequestsError", ())) or "429" in str(exc)


def with_backoff(fn, retries: int):
    delay = 20
    for attempt in range(retries + 1):
        try:
            return fn()
        except Exception as exc:  # noqa: BLE001
            if not is_rate_limited(exc) or attempt == retries:
                raise
            print(f"[warn] Google returned 429; waiting {delay}s before retry {attempt + 1}/{retries}", file=sys.stderr)
            time.sleep(delay)
            delay *= 2


def main(argv=None) -> int:
    a = parse_args(argv)
    if not 1 <= len(a.keywords) <= 5:
        print("Give 1 to 5 keywords (Google Trends compares at most 5).", file=sys.stderr)
        return 2
    out = Path(a.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M")
    pulled_at = dt.datetime.now().astimezone().isoformat(timespec="seconds")

    try:
        pt = TrendReq(hl=a.hl, tz=a.tz, timeout=(10, 30))
        with_backoff(lambda: pt.build_payload(a.keywords, timeframe=a.timeframe, geo=a.geo), a.retries)
        iot = with_backoff(pt.interest_over_time, a.retries)
    except Exception as exc:  # noqa: BLE001
        if is_rate_limited(exc):
            print("Google Trends rate-limited this IP (HTTP 429). Not bypassing. "
                  "If you are on the cloud box, run this on gnome-castle (home IP) instead, "
                  "or retry later. Mark Trends as 'not verified' in the report.", file=sys.stderr)
            return 5
        print(f"Trends request failed: {exc}", file=sys.stderr)
        return 4

    if iot is None or iot.empty:
        print("No data returned (terms may be too rare for this geo/timeframe). Record as 'no Trends data'.")
        return 0
    if "isPartial" in iot.columns:
        iot = iot.drop(columns=["isPartial"])
    f1 = out / f"trends_interest_{stamp}.csv"
    iot.to_csv(f1, encoding="utf-8")
    means = iot.mean(numeric_only=True).round(1).to_dict()
    print(f"interest over time -> {f1}")
    print("mean relative interest: " + ", ".join(f"{k}={v}" for k, v in means.items()))
    first, last = iot.index.min().date(), iot.index.max().date()
    print(f"window {first} .. {last}; geo {a.geo}; pulled {pulled_at}")

    if a.related:
        try:
            time.sleep(3)
            rel = with_backoff(pt.related_queries, a.retries)
            import pandas as pd  # pytrends dependency
            frames = []
            for kw, d in (rel or {}).items():
                for kind in ("top", "rising"):
                    df = d.get(kind)
                    if df is not None and not df.empty:
                        df = df.copy()
                        df.insert(0, "kind", kind)
                        df.insert(0, "keyword", kw)
                        frames.append(df)
            if frames:
                f2 = out / f"trends_related_{stamp}.csv"
                pd.concat(frames, ignore_index=True).to_csv(f2, index=False, encoding="utf-8")
                print(f"related queries -> {f2}")
            else:
                print("related queries: none returned")
        except Exception as exc:  # noqa: BLE001
            msg = "rate-limited (429)" if is_rate_limited(exc) else str(exc)
            print(f"[warn] related queries failed: {msg}. Interest data was saved.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
