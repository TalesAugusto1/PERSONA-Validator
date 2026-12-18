# After-build review: <product>

**Author:** Validator · **Date:** <YYYY-MM-DD> · **Requested by:** Money Maker · **Mode:** B (after build)
**Reviewed:** live app <URL>, repo <owner/repo @ commit>, analytics <available / not available>
**Scope:** product context, persona, usability, pricing, competition and profit (R$/month scenarios). Technical issues are listed under Handed to Dev/QA, not scored.
**Rules kept:** read only; research and drafts only; nothing bought, posted, or sent; no accounts created.
**Evidence tags:** URL + date opened, or *judgment*, or *not verified*.

## 0. Bottom line

<3 to 5 lines: the most important finding, the top 3 actions in order, and the cheapest test.>

## 1. Persona

<link or short version: who, current tools, what she pays, jobs, pains P1..Pn with strength labels>

## 2. Product context and usability

| Area | Finding (from the persona's side) | Evidence |
|---|---|---|
| What the product promises | <landing and plan promises vs what she gets; advertised but not delivered = trust problem she notices> | |
| The persona's path | <first visit to first value to paying to returning; where she gets stuck or loses trust> | |
| Onboarding and time to value | <steps, clarity, how long until the first useful result> | |
| Clarity and trust signals | <copy, proof, support, cancellation, seller identity as she perceives them> | |
| Pricing and plan presentation | <price vs market, free tier and trial as shown, paywall clarity> | |
| Roadmap, open issues, earlier decisions | <context only: what is shipped, rejected or on hold> | |

Technical items noticed in passing (bugs, tests, env vars, analytics plumbing, rate limits) go under "Handed to Dev/QA" below, one line each.

### Funnel snapshot (product view)

| Step | Value | Source (team analytics or scenario) |
|---|---|---|
| Visitors | | |
| Signups | | |
| Activated | | |
| Paid | | |
| Churn | | |

If funnel numbers are not available, say so and use labeled scenarios. Whether analytics is instrumented is Dev/QA's job.

## 3. Competitor matrix

<link or copy> · Table stakes: <...> · We're behind: <...> · Gaps: <...>

## 4. What users of competitors say (Play reviews, complaints)

| Theme | Praise or complaint | Count / sample | Source (app, date) |
|---|---|---|---|

## 5. Ranked critiques and missing features

| Rank | Item | Type | Persona pain | Lever | Effort | R$/month impact (low / base / high) | Confidence | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |

Math and assumptions per item: <link to feature scorecard>

**Deliberately not in the top list:** <item: reason>

## 6. Recommended order of work

1. <trust or usability problems the persona would notice first>
2. <...>
3. <...>

## 7. Cheapest test for the riskiest top item (draft only)

<...>

## 8. Deeper-version self-critique

1. What would make this recommendation wrong? <...>
2. How would we verify each key claim? <...>
3. What is the cheapest test to de-risk it? <...>
4. What did I skip or not verify? <...>

**Rewritten recommendation:** <final ranking and what changed>

## 9. Prediction-log rows added

| Date | Product | Prediction | Metric | Expected value | Check date | Actual | Verdict |
|---|---|---|---|---|---|---|---|

## 10. Not verified and source coverage

- Not verified: <...>
- Worked: <...> · Blocked: <...> · Not attempted: <...>

## Handed to Dev/QA (optional)

Technical items noticed in passing. Not scored, ranked or recommended by Validator.

- <one line per item, e.g. payment E2E test still open (#27)>

## Delivery

This markdown file is the source record. Publish it as a Page from [report-page.canvas.tsx](report-page.canvas.tsx) (Mode B: copy the template, replace only the data constants, set meta.mode to "B", then WriteCanvas). Send Tales the .md file as an attachment plus the Page link; send Money Maker the same link and .md path as an FYI.
