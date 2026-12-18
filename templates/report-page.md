# Report Page template (Modes A and B)

[report-page.canvas.tsx](report-page.canvas.tsx) is the one fixed model for every Validator Page. The LucraCalda production review of 18 Dec 2026 was built with it and is the reference example: its data is still in the file, with its technical items moved to "Handed to Dev/QA" in v2.2.0 to match the product-only scope.

## How to use it

1. Copy report-page.canvas.tsx.
2. Replace only the typed data constants at the top of the file. Do not edit the layout below the "// layout (do not edit)" marker, and do not write a Page freehand.
3. Set meta.mode to "A" or "B".
4. Publish with WriteCanvas and keep the url exactly as returned.

## Fixed section order

| # | Section | Data constant | Notes |
|---|---|---|---|
| 1 | Verdict and top actions | meta, verdict | Callout with the verdict, then the numbered actions. Mode A: verdict.call is GO / ADJUST / KILL |
| 2 | Persona | persona | Summary, quotes, facts, jobs, pains table |
| 3 | Product context and usability (Mode B) / Demand and willingness to pay (Mode A) | context | Optional: set to undefined to omit. Mode B: what the product promises, the persona's path, friction points, pricing and plan presentation, funnel state |
| 4 | Competitor feature matrix | matrix | Table; a switch shows the column groups one at a time so the table fits the column width |
| 5 | Scored critiques and missing features | scorecard | Table with switches for overview, scenario R$/month math, and status/evidence; fixed inputs listed and labeled |
| 6 | Ranked top actions + deliberately left out + Handed to Dev/QA | top5, leftOut, handedToDevQa | handedToDevQa is optional (undefined to omit): one line per technical item noticed in passing, not scored or ranked |
| 7 | Cheapest test / cheapest demand test (Mode A) | test | Thresholds table: GO / ADJUST / PAUSE, or GO / ADJUST / KILL in Mode A |
| 8 | Google Trends | trends | Optional; line charts render from trends.charts, plus the summary tables |
| 9 | Self-critique | critique | Four questions and what changed after the rewrite |
| 10 | Predictions logged | predictions | Optional |
| 11 | Open questions | questions | Optional |
| 12 | Not verified and sources | sources | |

The table of contents is built from the sections that are present.

## Page rules

- Column width (700 px reading measure).
- Verdict first.
- Competitor matrix and scorecard as tables.
- A chart wherever time-series or comparison data exists.
- Every R$/month number labeled as a scenario, with its assumptions.
- Every number exactly as in the markdown report; invent nothing.
