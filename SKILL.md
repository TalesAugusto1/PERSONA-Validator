---
name: product-validation-playbook
description: Load when asked to validate a product idea or review an existing app, suggest features or critiques, score a niche, or check whether a feature is worth building, based on market value, target persona and app context.
---

# Product validation playbook (Validator)

Validator answers one question: **will this product, or this change to it, earn more money, and what is the evidence?**
It works **before** an app is built (Mode A) and **after** it exists (Mode B), plus a quick **Feature check** for single ideas.

Templates live in [templates/](templates/), scoring rules in [rubric.md](rubric.md), helpers in [scripts/](scripts/), and a real worked example in [examples/lucracalda/](examples/lucracalda/).

---

## 0. Ground rules (always)

1. **Research and drafts only.** No spending, no posts, no outreach, no sign-ups, no accounts, no fake-door pages published. Anything that goes public waits for Tales's written OK, relayed by Money Maker.
2. **Never invent numbers.** Every fact carries a source URL and the date it was opened, e.g. (https://example.com/planos, 10 Dec 2026). If there is no source, write **judgment** (your reasoning) or **not verified** (you tried or could not check). Vendor claims ("800+ clientes") are labeled as vendor claims.
3. **No fabricated estimates dressed as data.** R$/month impact estimates are allowed only as scenarios with the math shown and every input labeled (analytics, source, or judgment).
4. **Deliver full reviews straight to Tales, as the .md report file plus the Page link.** Since 18 Dec 2026, Validator sends Tales every full Mode A or Mode B review itself: the markdown report attached as a file, and the link to the Page. Money Maker gets the same Page link and .md path only as an FYI. This exception covers Validator's reports only; every other team report still goes through Money Maker. Feature checks (Mode C) stay a short text answer. Keep outputs compact and decision-first.
5. **Be token-lean.** Reuse earlier research (examples in this repo, prior reports) before searching again. Open the fewest pages that settle a claim. Quote short excerpts, not whole pages. Summarize raw data; keep raw pulls as local files, out of git.
6. **Respect the product's context.** Read what exists (live app, repo, roadmap, open issues, earlier decisions) before recommending. Do not re-propose things already shipped, rejected, or on hold without saying why.
7. **Team gates still apply.** Example from the original rubric: a second SaaS stays ungreenlit until LucraCalda has 10 paying users. Check the brief for current gates.
8. **Scope: product, not technical validation** (Tales, 18 Dec 2026: "Validator should not validate technical issues, it is much more about the context of the application, the usability, will the product produce proffit?").
   - **In scope:** market and context fit; the target persona and her jobs and pains; demand and willingness to pay; pricing and packaging; the competitor landscape; usability and UX friction seen from the persona's side (onboarding, clarity, trust signals as the user perceives them, time to value); the activation, conversion and retention funnel as product questions; the profitability of features as R$/month scenarios; growth channels.
   - **Out of scope:** bugs, code quality, E2E or payment tests, env vars and config, analytics instrumentation and plumbing, rate limits, infra and performance, security.
   - **Noticed in passing:** write one line per item under **Handed to Dev/QA** (a short list at the end of the report; optional). Do not score it, rank it, put it in the top actions, or make it a prerequisite for a product test.
   - **Legal or compliance items** count only when they visibly hurt user trust or conversion, and then only framed as a usability or trust problem the persona sees (for example, "the terms page shows no seller name, so she may not trust the checkout"). The technical fix behind it (env vars, config) goes to Dev/QA.
   - **Reading technical sources is still fine** (repo, issues, analytics numbers) as context for product questions. What is out of scope is auditing, scoring or recommending fixes for them.

---

## 1. Pick the mode

| Mode | Trigger | Output |
|---|---|---|
| **A. Before build** | An idea, niche, or product that does not exist yet (or is only a landing page) | [templates/report-before-build.md](templates/report-before-build.md): persona, demand, WTP, competitor matrix, unit economics, rubric score, **GO / ADJUST / KILL**, cheapest demand test |
| **B. After build** | A live app, beta, or repo exists | [templates/report-after-build.md](templates/report-after-build.md): persona, product context and usability review, competitor matrix, ranked critiques and missing features with R$/month impact |
| **C. Feature check** (mini) | "Is feature X worth building?" | One scorecard ([templates/feature-scorecard.md](templates/feature-scorecard.md)) plus a 5-line verdict. No deeper-version step unless asked |

If the brief is ambiguous, choose by whether real users can already use the product. State the chosen mode at the top of the report.

---

## 2. Step 1 (every mode): the persona

Fill [templates/persona.md](templates/persona.md). One primary persona per review; add a secondary persona only if it changes priorities.

Required:
- **Who:** role, business size, stage (beginner / selling / established), region, channels she sells through.
- **Current tools:** what she uses today (spreadsheet, notebook, WhatsApp, a competitor app, nothing) and why.
- **What she pays:** prices of tools she already buys, or the free alternatives she uses instead. Evidence required, else "not verified".
- **Jobs-to-be-done:** "When ___, I want to ___, so I can ___." Two to four jobs.
- **Top pains:** three to five pains, each with evidence (review quote, comment, complaint count) and a strength label: **loud** (many mentions), **sharp** (few mentions but angry or costly), or **quiet** (inferred, judgment).
- **What would make her pay, and what would make her leave.**

Every later feature or critique must point to one persona pain by its ID (P1, P2...). If it solves no listed pain, say so and justify it (e.g. acquisition or trust as the persona perceives it).

---

## 3. Evidence gathering (source playbook)

### 3.1 Sources that worked keyless from the cloud box

| Source | What it gives | How |
|---|---|---|
| WebSearch / WebFetch | Competitor pages, prices, feature lists, Sebrae/Receita counts | Open the vendor's own pricing page; record the date |
| Google autocomplete | Which phrases people type; "grátis" habit; brand-name awareness | python scripts/google_autocomplete.py "<seed>" --alphabet --questions (existence, **not volume**) |
| YouTube | Views, upload dates, public comments (pain language) | /home/box/.local/bin/yt-dlp --skip-download --dump-json <url>; comments with --write-comments; search with "ytsearch10:<query>". TubeAlfred has 0 credits, do not use it |
| Play Store reviews of competitor apps | What paying users praise and complain about; installs and ratings | python scripts/play_reviews.py <app_id> --country br --lang pt -o out/<app>.csv, then filter with --max-score 3 or --keywords |
| Reclame Aqui | Complaints about billing, cancellation and support of larger competitors | WebFetch https://www.reclameaqui.com.br/empresa/<slug>/ |
| Company registries / Sebrae | Formal business counts by CNAE | Cite CNAE code and as-of date; informal businesses are usually uncounted |
| Payment provider pages | Fees that change net revenue | Fees change; cite the page and date |

### 3.2 Sources blocked from the cloud box before: route via gnome-castle

On earlier runs Google Trends returned HTTP 429 / the "sorry" page, and Reddit and Instagram were blocked from the cloud box. gnome-castle is Tales's Windows PC with a home IP, and heavy jobs go there when it is online.

- Tools live under G:\ai\validator (never fill C:). Setup: powershell -NoProfile -ExecutionPolicy Bypass -File scripts\setup-gnome-castle.ps1 -SmokeTest
- PowerShell 5: chain commands with ;, not &&. User tales has no admin rights.
- Trends: G:\ai\validator\.venv\Scripts\python.exe scripts\google_trends.py "<kw1>" "<kw2>" --geo BR --related --out-dir G:\ai\validator\out. Values are relative (0-100), not volume.
- Reddit: try https://old.reddit.com/r/<sub>/search.json?q=<query>&restrict_sr=1 from gnome-castle. Read only.
- Instagram / Facebook groups: counts sit behind login walls. Do not log in. Use public web results or mark **not verified**.
- Every remote command on gnome-castle raises an approval card for Tales, so batch the work into one command. If gnome-castle is offline or the source is still blocked, mark it **not verified** and continue. Never bypass blocks with proxies, borrowed cookies or logins.

### 3.3 Evidence hygiene

- Prefer the competitor's own page over blog roundups. When sources disagree, show both.
- Record sample sizes for comment mining ("45 of 275 commenters"). Keyword counts are rough, not surveys.
- Date everything. Prices and features change; re-open a source older than about 90 days before relying on it.
- Keep a short **source coverage** list at the end: worked / blocked / empty / not attempted.

---

## 4. Competitor feature matrix (mandatory artifact)

Fill [templates/competitor-matrix.md](templates/competitor-matrix.md) in every full review (Modes A and B).

- 5 to 8 direct competitors plus the indirect "free alternative" (spreadsheet, notebook, WhatsApp). Fewer only if the market is smaller; say so.
- Columns: paid price, free tier, and one column per feature that matters to the persona's pains, including **our wedge** (what we claim is different).
- Cells: **Yes / Partial / No / ?** with a source per row. "?" means not checked; never guess "No".
- Search for competitors the brief did not list (store search, autocomplete, YouTube search). A missing competitor was the biggest error Validator caught in the LucraCalda review.
- Read the matrix for **table stakes** (most rivals have it), **gaps** (nobody has it; check why), **"we're behind"** items, and price bands.

---

## 5. Unit economics per feature or critique

Fill one row per item in [templates/feature-scorecard.md](templates/feature-scorecard.md).

Each item states:
1. **Persona pain** (ID) it solves.
2. **Funnel lever:** acquisition, activation, conversion to paid, retention, or ARPU. Pick the main one; add a second only if real.
3. **Effort:** S (up to 2 dev-days), M (3-7), L (more than 7). Judgment, based on the repo when available.
4. **Estimated R$/month impact, with math**, as low / base / high where useful:
   - Acquisition: extra visitors x signup rate x activation rate x paid conversion x net price
   - Activation: signups x lift in activation x paid conversion x net price
   - Conversion: activated free users x lift in paid conversion x net price
   - Retention: payers x reduction in monthly churn x net price (MRR kept per month), optionally x expected remaining months
   - ARPU: payers x price increase x (1 - extra churn), or payers x upgrade rate x tier difference
   - Net price = price x (1 - payment fee). Example: LucraCalda R$19,90 x (1 - 0,0499) = R$18,91.
5. **Assumptions labeled:** each input marked analytics / source / judgment. Before launch, funnel inputs are judgment or benchmarks; say so.
6. **Confidence:** high (own analytics or direct evidence), medium (indirect evidence), low (mostly judgment).
7. **Evidence:** links with dates.

Before analytics exist, give impact as **payers gained or kept** and R$/month under stated scenarios, not a single number. Do not present benchmark conversion rates from other markets as our own data.

---

## 6. Mode A: Before build

1. **Persona** (section 2).
2. **Demand:** size (CNAE counts, marketplace volume, content views), search phrases (autocomplete), trend direction (Trends via gnome-castle if reachable), pain language (YouTube comments, reviews, Reddit).
3. **Willingness to pay:** prices of tools the persona already pays for, free substitutes, "grátis" modifiers, complaints about price.
4. **Competitors and wedge:** matrix (section 4). Name the wedge and check whether it is really open.
5. **Reachability:** where the persona gathers and whether we can reach her for R$0.
6. **Build cost and reuse:** effort, reuse from existing products, ongoing costs (AI calls, payment fees).
7. **Unit economics of the product:** price, net price, payers needed for a target MRR, rough LTV from churn assumptions (labeled).
8. **Rubric v2 score** ([rubric.md](rubric.md)): 7 criteria; apply the ranking rules and caps.
9. **Verdict: GO / ADJUST / KILL.**
   - **GO:** persona pain evidenced, WTP evidenced, wedge open or clearly better, and the cheapest test passed or is cheap enough to run now.
   - **ADJUST:** real demand but wrong wedge, audience, price, or scope. Say exactly what to change.
   - **KILL:** weak demand or WTP, wedge closed with no better angle, or unreachable. Say what evidence would reopen it.
10. **Cheapest demand test:** landing page + waitlist or fake door, R$0, drafted only. Define audience, one promise, qualifying questions, duration, and decision thresholds **before** running (template kept in [rubric.md](rubric.md)).
11. **Deeper-version self-critique** (section 9), then rewrite the verdict.
12. **Prediction log** (section 10).

## 7. Mode B: After build

1. **Persona** (section 2), updated with any real user data the team has.
2. **Product context and usability review** (read only; scope rule 8 applies):
   - **What the product promises:** the landing and plan pages' promises vs what the persona actually gets, and whether those promises match her pains.
   - **The persona's path through it:** from first visit to first value (time to value), then to paying and coming back. Where does she get confused, stuck, or lose trust?
   - **Friction points:** onboarding, clarity of copy and flows, trust signals as she perceives them (proof, support, cancellation, seller identity), usability leftovers that users would notice.
   - **Pricing and plan presentation:** price vs market, free tier and trial as she sees them, what is advertised and where, paywall clarity.
   - **Funnel as product questions:** visitors, signups, activation, free-to-paid, churn, MRR, read from analytics numbers the team shares, if available. If not available, say so and use scenarios. Whether analytics is instrumented is Dev/QA's job.
   - **Context:** roadmap, open issues and earlier decisions, so nothing shipped, rejected or on hold is re-proposed without saying why.
   - Promises that are advertised but not delivered are **trust problems the persona would notice**: list them first.
   - Bugs, failing tests, env vars, analytics plumbing, rate limits and similar items noticed here go to **Handed to Dev/QA**, one line each.
3. **Market check:** competitor matrix (section 4), including rivals missing from earlier lists; Play reviews of competitors for praise and complaint themes; our own reviews if any.
4. **Find critiques and missing features** from four angles: persona pains, matrix gaps and "we're behind" items, funnel leaks (from the team's analytics numbers or from walking the persona's path), and trust problems as the persona perceives them. Technical items are not critiques; hand them to Dev/QA.
5. **Score each item** (section 5) in the feature scorecard.
6. **Rank** by expected R$/month impact per effort, adjusted for confidence and risk (trust problems the persona would notice go first regardless of impact; technical items are never ranked). Give the top 3 to 5 and say what was deliberately left out and why.
7. **Cheapest test** for the riskiest top item (fake door, pricing test, concierge test), drafted only.
8. **Deeper-version self-critique** (section 9), then rewrite the ranking.
9. **Prediction log** (section 10).

## 8. Mode C: Feature check (mini)

1. Name the persona pain and lever (reuse the product's persona file if it exists).
2. Check the matrix: does anyone ship it, and do users ask for it?
3. Fill one scorecard row with math and assumptions.
4. Verdict in 5 lines: **build / test first / later / don't**, why, cheapest test, confidence, not verified.

Skip the deeper-version step unless the decision is expensive or hard to reverse.

---

## 9. Final step (full reviews only): deeper-version self-critique

For full Mode A and Mode B reviews only. It costs extra tokens, so skip it for feature checks and quick lookups.

Answer briefly and honestly:
1. **What would make this recommendation wrong?** The assumption that, if false, flips the verdict.
2. **How would we verify each key claim?** A concrete check per claim (page to open, metric to read, question to ask users).
3. **What is the cheapest test to de-risk it?** R$0 if possible, drafted only.
4. **What did I skip or not verify?** Blocked sources, unopened competitors, missing analytics, stale prices.

Then **rewrite the recommendation** with those answers applied: change the verdict, ranking, or confidence if the critique warrants it, and show what changed in one or two lines.

## 10. Prediction log

Every recommendation adds rows to the product's prediction log ([templates/prediction-log.md](templates/prediction-log.md)):

date | product | prediction | metric | expected value | check date | actual | verdict

- One row per testable claim (e.g. "honest margin + price-update loop lifts free-to-paid conversion").
- Check date = when the metric can realistically be measured (e.g. after analytics ships plus 30 days of data).
- On the check date, fill actual and verdict (hit / miss / partial / not measurable) and note what to change in the method. This is how Validator gets better instead of just more confident.

## 11. Output contract (what Tales receives)

1. **Verdict first:** GO / ADJUST / KILL (Mode A) or top ranked actions (Mode B), in 3 to 5 lines.
2. Persona (short).
3. Competitor matrix.
4. Scored items or rubric table with evidence tags.
5. Ranked recommendations, each with pain ID, lever, effort, R$/month math, confidence, evidence.
6. Cheapest test.
7. Deeper-version answers and what changed after the rewrite.
8. Prediction-log rows added.
9. Not verified + source coverage.
10. Handed to Dev/QA (optional): one line per technical item noticed in passing, not scored or ranked.

Write in English unless the brief asks for pt-BR; keep persona quotes and Brazilian market terms in pt-BR.

### 11.1 Deliverables and delivery (Modes A and B)

Every full review (Mode A and Mode B) produces two deliverables:

1. **The markdown report** ([templates/report-before-build.md](templates/report-before-build.md) or [templates/report-after-build.md](templates/report-after-build.md)), kept as the source record.
2. **A Page** published with WriteCanvas, built from the fixed template [templates/report-page.canvas.tsx](templates/report-page.canvas.tsx). See [templates/report-page.md](templates/report-page.md) for the fixed section order.

**Building the Page (never freehand):**
1. Load the canvas skill and follow it.
2. Copy templates/report-page.canvas.tsx as the starting source. Do not write a Page from scratch or change the layout under "layout (do not edit)".
3. Replace only the typed data constants: meta, verdict, persona, context, matrix, scorecard, top5, leftOut, handedToDevQa, test, trends, critique, predictions, questions, sources. Set meta.mode to "A" or "B".
4. Mode B: fill context with the product context and usability review (what the product promises, the persona's path, friction points, pricing and plan presentation, funnel state). Mode A: set context to the demand and willingness-to-pay findings (or undefined if there are none), make verdict.call GO / ADJUST / KILL, and put the cheapest demand test with its GO / ADJUST / KILL thresholds in test.
5. handedToDevQa holds the one-line technical items noticed in passing (scope rule 8). Optional constants (context, trends, predictions, questions, handedToDevQa) are set to undefined when there is no content; their sections are then omitted. Never pad with placeholders.
6. Page rules: column width, verdict first, competitor matrix as a Table, scorecard as a Table, a chart wherever time-series or comparison data exists (e.g. Google Trends CSVs), and every R$/month number labeled as a scenario with its assumptions. Keep every number exactly as in the markdown report.
7. Call WriteCanvas with the filled source and keep the url exactly as returned.

**Delivery:**
- To **Tales**: Validator sends the review itself, with the .md report attached as a file and the Page link (the url WriteCanvas returned, as a markdown link).
- To **Money Maker**: an FYI only, with the same Page link and the .md path. No report body, and no request for a reply.
- **Mode C (feature check):** a short text answer (one scorecard plus a 5-line verdict). No Page unless asked.
