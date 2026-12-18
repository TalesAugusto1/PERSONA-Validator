# Feature / critique scorecard: <product>

**Date:** <YYYY-MM-DD> · **Mode:** B after build / C feature check · **Persona:** <link>
**Baseline (fill what is known; otherwise scenarios labeled judgment):**

| Baseline input | Value | Source tag |
|---|---|---|
| Monthly visitors | | analytics / not available |
| Signups per month | | |
| Activation rate (first core action) | | |
| Free-to-paid conversion | | |
| Paying users | | |
| Monthly churn | | |
| Price and net price | e.g. R$19,90; net R$18,91 after 4,99% fee | source, date |

## Summary table

| # | Item (feature or critique) | Type: feature / usability / trust / pricing / growth | Persona pain | Lever | Effort S/M/L | R$/month impact (base) | Confidence | Priority |
|---|---|---|---|---|---|---|---|---|
| 1 | | | P? | | | | | |
| 2 | | | | | | | | |

Priority = rank by impact per effort, adjusted for confidence; trust or usability problems the persona would notice first.

Product items only. Technical items (bugs, tests, env vars, analytics plumbing, rate limits, infra, security) are not scored here; list them in one line each under "Handed to Dev/QA".

**Handed to Dev/QA (optional):** <one line per technical item noticed in passing>

## Detail per item

### <#> <Item name>

- **What:** <one or two sentences>
- **Persona pain:** P? <pain>
- **Lever:** acquisition / activation / conversion to paid / retention / ARPU
- **Effort:** S / M / L (<reason; rough sizing only, Dev owns the technical estimate>)
- **Market check:** who ships it (matrix row), do users ask for it (evidence)
- **Impact math:**
  - Formula: <e.g. activated free users x lift in paid conversion x net price>
  - Low: <inputs> = R$<...>/month
  - Base: <inputs> = R$<...>/month
  - High: <inputs> = R$<...>/month
  - Assumptions: <each input tagged analytics / source / judgment>
- **Confidence:** high / medium / low
- **Risks:** <cannibalizing recurring revenue, cost per use, trust, ...>
- **Cheapest test:** <fake door, pricing test, ...> (draft only)
- **Evidence:** <URL, date>; <URL, date>
- **Prediction-log row:** <prediction + check date>
