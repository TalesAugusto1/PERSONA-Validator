#!/usr/bin/env python3
"""Expand seed keywords with Google autocomplete suggestions (keyless, pt-BR by default).

Autocomplete shows which phrases people type. It does NOT give search volume.
Use the modifiers that appear (gratis, planilha, app, preco...) as demand and
price-habit signals, and note the date you pulled them.

Standard library only.

Examples:
  python scripts/google_autocomplete.py "como precificar doces"
  python scripts/google_autocomplete.py "app de precificacao confeitaria" --alphabet --questions -o ac.csv
  python scripts/google_autocomplete.py --seeds-file seeds.txt --format json

Exit codes: 0 ok, 2 bad arguments, 4 all requests failed.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import string
import sys
import time
import urllib.parse
import urllib.request

ENDPOINT = "https://suggestqueries.google.com/complete/search"
UA = "Mozilla/5.0 (compatible; persona-validator-research/1.0)"
QUESTION_PREFIXES = ["como", "quanto", "qual", "onde", "melhor", "vale a pena"]


def fetch(query: str, hl: str, gl: str, timeout: float = 15.0) -> list[str]:
    params = urllib.parse.urlencode({"client": "firefox", "hl": hl, "gl": gl, "q": query})
    req = urllib.request.Request(f"{ENDPOINT}?{params}", headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        text = raw.decode("latin-1")
    data = json.loads(text)
    return [s for s in data[1] if isinstance(s, str)]


def parse_args(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("seeds", nargs="*", help="seed phrases")
    p.add_argument("--seeds-file", help="file with one seed per line (# comments allowed)")
    p.add_argument("--hl", default="pt-BR", help="interface language (default: pt-BR)")
    p.add_argument("--gl", default="br", help="country (default: br)")
    p.add_argument("--alphabet", action="store_true", help="also query '<seed> a' ... '<seed> z'")
    p.add_argument("--questions", action="store_true",
                   help="also query 'como <seed>', 'quanto <seed>', 'qual <seed>', 'onde <seed>', 'melhor <seed>', 'vale a pena <seed>'")
    p.add_argument("--sleep", type=float, default=0.4, help="seconds between requests (default: 0.4)")
    p.add_argument("--format", choices=["csv", "json", "text"], default="csv")
    p.add_argument("-o", "--out", help="output file (default: stdout)")
    return p.parse_args(argv)


def main(argv=None) -> int:
    a = parse_args(argv)
    seeds = list(a.seeds)
    if a.seeds_file:
        with open(a.seeds_file, encoding="utf-8") as fh:
            seeds += [l.strip() for l in fh if l.strip() and not l.lstrip().startswith("#")]
    if not seeds:
        print("No seeds given.", file=sys.stderr)
        return 2

    pulled_at = dt.datetime.now().astimezone().isoformat(timespec="seconds")
    rows, seen, requests, failures = [], set(), 0, 0
    for seed in seeds:
        queries = [seed]
        if a.questions:
            queries += [f"{q} {seed}" for q in QUESTION_PREFIXES if not seed.lower().startswith(q)]
        if a.alphabet:
            queries += [f"{seed} {c}" for c in string.ascii_lowercase]
        for q in queries:
            if requests:
                time.sleep(a.sleep)
            requests += 1
            try:
                suggestions = fetch(q, a.hl, a.gl)
            except Exception as exc:  # noqa: BLE001
                failures += 1
                print(f"[warn] '{q}': {exc}", file=sys.stderr)
                continue
            for pos, s in enumerate(suggestions, 1):
                key = (seed.lower(), s.lower())
                if key in seen:
                    continue
                seen.add(key)
                rows.append({"seed": seed, "query": q, "position": pos, "suggestion": s,
                             "hl": a.hl, "gl": a.gl, "pulled_at": pulled_at})

    out = open(a.out, "w", newline="", encoding="utf-8") if a.out else sys.stdout
    try:
        if a.format == "csv":
            w = csv.DictWriter(out, fieldnames=["seed", "query", "position", "suggestion", "hl", "gl", "pulled_at"])
            w.writeheader()
            w.writerows(rows)
        elif a.format == "json":
            json.dump(rows, out, ensure_ascii=False, indent=1)
            out.write("\n")
        else:
            current = None
            for r in rows:
                if r["seed"] != current:
                    current = r["seed"]
                    out.write(f"\n## {current}\n")
                out.write(f"- {r['suggestion']}\n")
    finally:
        if a.out:
            out.close()
    print(f"{len(rows)} unique suggestions from {requests} requests ({failures} failed), pulled {pulled_at}. "
          "Autocomplete shows existence, not volume.", file=sys.stderr)
    return 4 if requests and failures == requests else 0


if __name__ == "__main__":
    sys.exit(main())
