# Scripts

Keyless helpers for public data. They read public pages only: no logins, no posting. Outputs (CSV/JSON) are git-ignored; keep raw data local.

| Script | Purpose | Dependencies | Tested |
|---|---|---|---|
| play_reviews.py | Public Google Play reviews for competitor apps to CSV (pt/br by default). Prints rating, ratings count and installs per app. Drops reviewer names unless --keep-names | google-play-scraper | Cloud box, 18 Dec 2026 |
| google_autocomplete.py | Google autocomplete expansions for seed phrases (pt-BR/br by default). Existence, not volume | standard library | Cloud box, 18 Dec 2026 |
| google_trends.py | Google Trends interest over time and related queries (1-5 keywords). Intended for gnome-castle | pytrends | Cloud box, 18 Dec 2026: worked once, then HTTP 429; exits 5 on 429 without bypassing |
| setup-gnome-castle.ps1 | Creates G:\ai\validator (.venv, pip-cache, out, tmp), installs requirements there | PowerShell 5, Python 3.10+ | Not run on gnome-castle yet |

## Usage

~~~bash
python scripts/play_reviews.py <app_id> [<app_id> ...] -o out/reviews.csv [--count 300] [--sort newest|relevant|lowest|highest] [--max-score 3] [--keywords "atualiza,caro"]
python scripts/google_autocomplete.py "<seed>" [...] [--alphabet] [--questions] [--format csv|json|text] [-o out/ac.csv]
python scripts/google_trends.py "<kw1>" ["<kw2>" ...] [--geo BR] [--timeframe "today 12-m"] [--related] [--out-dir out]
~~~

Finding a Play app id: open the app page; the id is the value of the "id" parameter in the Play Store URL (details?id=...).

## gnome-castle

~~~powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-gnome-castle.ps1 -SmokeTest
G:\ai\validator\.venv\Scripts\python.exe scripts\google_trends.py "precificar doces" --related --out-dir G:\ai\validator\out
~~~

Everything goes under G:\ai\validator, including the pip cache. No admin rights needed. PowerShell 5: chain with ";".

## Notes

- google-play-scraper is unofficial and can break if Google changes the Play pages. If it fails, read the Play page manually and mark the data source.
- Trends values are relative (0-100 within one request). Compare terms only within the same request.
- Cite every pull with the source URL and the pull date (the scripts write pulled_at).
