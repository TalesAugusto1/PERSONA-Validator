#!/usr/bin/env python3
"""Pull public Google Play reviews for competitor apps into a CSV (keyless).

Uses the unofficial google-play-scraper library (public store pages only).
No login, no account, no posting. Reviewer names are dropped by default.

Examples:
  python scripts/play_reviews.py com.mayrinck.receitas -o reviews-lucro.csv
  python scripts/play_reviews.py com.mayrinck.receitas com.receitacerta --count 500 --sort lowest
  python scripts/play_reviews.py br.com.renankanu.my_price --max-score 3 --keywords "atualiza,preco,caro"

Exit codes: 0 ok, 2 bad arguments, 3 dependency missing, 4 fetch failed.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import sys
import time
import unicodedata

try:
    from google_play_scraper import Sort, app as gp_app, reviews as gp_reviews
except ImportError:  # pragma: no cover
    print("Missing dependency: pip install -r requirements.txt", file=sys.stderr)
    sys.exit(3)

FIELDS = [
    "app_id", "app_title", "pulled_at", "review_id", "review_date", "score",
    "thumbs_up", "app_version", "content", "developer_reply", "reply_date",
]


def fold(text: str) -> str:
    """Lowercase and strip accents so 'preço' matches 'preco'."""
    text = unicodedata.normalize("NFKD", text or "")
    return "".join(c for c in text if not unicodedata.combining(c)).lower()


def iso(value) -> str:
    if isinstance(value, dt.datetime):
        return value.isoformat(sep=" ", timespec="seconds")
    return "" if value is None else str(value)


def parse_args(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("app_ids", nargs="+", help="Play package ids, e.g. com.mayrinck.receitas")
    p.add_argument("-o", "--out", default="play_reviews.csv", help="output CSV (default: play_reviews.csv)")
    p.add_argument("--lang", default="pt", help="language (default: pt)")
    p.add_argument("--country", default="br", help="country (default: br)")
    p.add_argument("--count", type=int, default=300, help="max reviews per app (default: 300)")
    p.add_argument("--sort", choices=["newest", "relevant", "lowest", "highest"], default="newest",
                   help="newest or relevant = Play order; lowest/highest = sorted locally from the sample")
    p.add_argument("--max-score", type=int, choices=[1, 2, 3, 4, 5], help="keep only reviews with score <= N (complaints)")
    p.add_argument("--min-score", type=int, choices=[1, 2, 3, 4, 5], help="keep only reviews with score >= N (praise)")
    p.add_argument("--keywords", help="comma-separated words; keep reviews containing any of them (accent-insensitive)")
    p.add_argument("--keep-names", action="store_true", help="keep reviewer display names (off by default)")
    p.add_argument("--sleep", type=float, default=1.0, help="seconds between apps (default: 1)")
    return p.parse_args(argv)


def main(argv=None) -> int:
    a = parse_args(argv)
    # google-play-scraper has no "lowest rated" sort; lowest/highest are sorted locally
    # from the fetched sample, so raise --count to cover more of the app's history.
    sort_map = {"newest": Sort.NEWEST, "relevant": Sort.MOST_RELEVANT,
                "lowest": Sort.NEWEST, "highest": Sort.NEWEST}
    keywords = [fold(k.strip()) for k in a.keywords.split(",")] if a.keywords else []
    fields = list(FIELDS)
    if a.keep_names:
        fields.insert(4, "reviewer")
    pulled_at = dt.datetime.now().astimezone().isoformat(timespec="seconds")
    rows, failures = [], 0

    for i, app_id in enumerate(a.app_ids):
        if i:
            time.sleep(a.sleep)
        try:
            meta = gp_app(app_id, lang=a.lang, country=a.country)
        except Exception as exc:  # noqa: BLE001
            print(f"[{app_id}] app not found or details failed: {exc}", file=sys.stderr)
            failures += 1
            continue
        try:
            fetched, _ = gp_reviews(app_id, lang=a.lang, country=a.country,
                                    sort=sort_map[a.sort], count=a.count)
        except Exception as exc:  # noqa: BLE001
            print(f"[{app_id}] reviews failed: {exc}", file=sys.stderr)
            failures += 1
            continue

        kept = []
        for r in fetched:
            score = r.get("score") or 0
            if a.max_score and score > a.max_score:
                continue
            if a.min_score and score < a.min_score:
                continue
            if keywords and not any(k in fold(r.get("content", "")) for k in keywords):
                continue
            row = {
                "app_id": app_id,
                "app_title": meta.get("title", ""),
                "pulled_at": pulled_at,
                "review_id": r.get("reviewId", ""),
                "review_date": iso(r.get("at")),
                "score": score,
                "thumbs_up": r.get("thumbsUpCount", 0),
                "app_version": r.get("reviewCreatedVersion") or r.get("appVersion") or "",
                "content": (r.get("content") or "").replace("\r", " ").strip(),
                "developer_reply": (r.get("replyContent") or "").replace("\r", " ").strip(),
                "reply_date": iso(r.get("repliedAt")),
            }
            if a.keep_names:
                row["reviewer"] = r.get("userName", "")
            kept.append(row)
        if a.sort == "lowest":
            kept.sort(key=lambda x: x["score"])
        elif a.sort == "highest":
            kept.sort(key=lambda x: -x["score"])
        rows.extend(kept)

        rating = meta.get("score")
        print(f"[{app_id}] {meta.get('title', '?')} | rating "
              f"{round(rating, 2) if isinstance(rating, float) else rating} | "
              f"ratings {meta.get('ratings')} | installs {meta.get('installs')} | "
              f"fetched {len(fetched)} | kept {len(kept)} | "
              f"https://play.google.com/store/apps/details?id={app_id}&hl={a.lang}_{a.country.upper()}&gl={a.country.upper()}")

    with open(a.out, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)
    print(f"wrote {len(rows)} rows to {a.out} (pulled {pulled_at})")
    if failures:
        print(f"{failures} of {len(a.app_ids)} app(s) failed", file=sys.stderr)
        return 4
    return 0


if __name__ == "__main__":
    sys.exit(main())
