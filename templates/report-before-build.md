# Before-build validation: <idea / niche>

**Author:** Validator · **Date:** <YYYY-MM-DD> · **Requested by:** Money Maker · **Mode:** A (before build)
**Scope:** market, persona, usability of the concept, pricing and profit. Technical feasibility details belong to Dev/QA.
**Rules kept:** research and drafts only; nothing bought, posted, or sent; no accounts created.
**Evidence tags:** URL + date opened, or *judgment*, or *not verified*.

## 0. Verdict: GO / ADJUST / KILL

<3 to 5 lines: verdict, the main reason, the cheapest next step.>

## 1. Persona

<link or short version of templates/persona.md: who, current tools, what she pays, jobs, top pains P1..Pn>

## 2. Demand

| Signal | Finding | Evidence (URL, date) or tag |
|---|---|---|
| Market size (CNAE / registries) | | |
| Content audience (YouTube views, communities) | | |
| Search phrases (autocomplete; existence, not volume) | | |
| Trend direction (Google Trends, via gnome-castle) | | |
| Pain language (comments, reviews) | | |

## 3. Willingness to pay

| Evidence | Price / signal | Source (URL, date) |
|---|---|---|
| Paid tools in the niche | | |
| Free substitutes | | |
| "Grátis" habit / price complaints | | |

## 4. Competitor matrix

<link or copy of templates/competitor-matrix.md> · **Wedge status:** open / partly filled / closed

## 5. Reachability, build cost and reuse

- Reachability: <channels, R$0 options, evidence or judgment>
- Build cost: <S/M/L rough effort as it affects payback, reuse from existing products, ongoing costs such as AI calls and payment fees; architecture and implementation choices are Dev's>

## 6. Unit economics of the product

- Price: <R$> · Payment fee: <%> (source, date) · Net price: <R$>
- Payers needed for <target MRR>: <math>
- LTV: net price / monthly churn = <R$> (churn assumption tagged)
- Scenarios: pessimistic / base / optimistic, inputs labeled

## 7. Rubric v2 score

| Criterion | Score 1-5 | Why (evidence) |
|---|---:|---|
| Demand | | |
| Willingness to pay | | |
| Competition on our wedge (5 = least crowded) | | |
| Reachability | | |
| Build cost / reuse (5 = cheapest) | | |
| Persona fit | | |
| Unit economics | | |
| **Total / 35** | | |

Caps and ranking rules applied: <...>

## 8. Cheapest demand test (draft only)

- Audience: <specific>
- One promise (pt-BR headline): <...>
- Page and form: <fields, including willingness-to-pay question>
- Distribution: organic, drafted only; nothing posted without Tales's written OK
- Qualified signup: <definition>
- Duration: <e.g. 21 days>
- Thresholds (fixed before the test): GO <...> · ITERATE <...> · KILL <...>

## 9. Deeper-version self-critique

1. What would make this recommendation wrong? <...>
2. How would we verify each key claim? <claim: check>
3. What is the cheapest test to de-risk it? <...>
4. What did I skip or not verify? <...>

**Rewritten recommendation:** <final verdict and what changed>

## 10. Prediction-log rows added

| Date | Product | Prediction | Metric | Expected value | Check date | Actual | Verdict |
|---|---|---|---|---|---|---|---|

## 11. Not verified and source coverage

- Not verified: <...>
- Worked: <...> · Blocked: <...> · Not attempted: <...>

## Handed to Dev/QA (optional)

Technical items noticed in passing (e.g. on an existing landing page or prototype). Not scored, ranked or part of the verdict.

- <one line per item>

## Delivery

This markdown file is the source record. Publish it as a Page from [report-page.canvas.tsx](report-page.canvas.tsx) (Mode A: copy the template, replace only the data constants, set meta.mode to "A", then WriteCanvas). Send Tales the .md file as an attachment plus the Page link; send Money Maker the same link and .md path as an FYI.
