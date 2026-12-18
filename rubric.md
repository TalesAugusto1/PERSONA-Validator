# Validator rubric v2: product and niche scoring

**Version:** 2.0 (18 Dec 2026). Generalizes rubric v1 (6 Dec 2026), which scored second-SaaS niches against one fixed wedge (a customer-facing WhatsApp quote link with Pix sinal) for the LucraCalda team.
**What changed:** the wedge is now whatever the product claims as its difference, stated per review. Two criteria were added: **persona fit** and **unit economics**. Build cost is scored together with reuse. Ground rules and the demand-test template from v1 are kept.

## Ground rules (kept from v1)

- Research and drafts only. No spending, no posts, no outreach, no accounts created.
- Never invent numbers. Back every score with a named, dated source. Otherwise mark it **judgment** or **not verified**.
- Team gates in the brief still apply (v1 example: a second SaaS stays ungreenlit until LucraCalda has 10 paying users).
- Scope: the rubric scores market, persona, pricing and profit, not technical quality. Bugs, tests, env vars, analytics plumbing, infra and security are never scored; note them under "Handed to Dev/QA" (SKILL.md rule 8).
- Score against the product's **own wedge**, written at the top of the review in one line. If the wedge is not stated, write the one the product actually uses and say so.

## Criteria (score each 1 to 5, unweighted total out of 35)

| # | Criterion | 5 means | 3 means | 1 means | Evidence to use |
|---|---|---|---|---|---|
| 1 | **Demand in Brazil** | Large, active, measurable base with the problem often | Mid-sized base, or large but problem frequency unclear | Small, shrinking, or no visible problem | CNAE counts (code + as-of date), marketplace volume, YouTube views, autocomplete phrases, Trends direction |
| 2 | **Willingness to pay** | Persona already pays for comparable tools at or above our planned price | Some paid tools, but strong free habit | No paid tools, or clear refusal to pay | Competitor plan prices, one-time sheet prices, paying-user reviews, "grátis" modifiers |
| 3 | **Competition on the product's own wedge** (5 = least crowded) | Nobody offers the wedge, and the persona wants it | Some rivals offer part of the wedge | Several rivals already ship the wedge | Competitor matrix, wedge column, rivals found by search |
| 4 | **Reachability** | Persona gathers in findable communities reachable for R$0 | Reachable, but channels unmeasured or crowded | Hard to reach without paid ads | Creators and audiences in the niche, groups/hashtags (not verified if login-walled) |
| 5 | **Build cost / reuse** (5 = cheapest) | Mostly reuse of existing code and flows; low running cost | Moderate new work | Mostly new data model, integrations, or costly per-use services | Compare unit of work and flows with existing products; AI/API costs. Rough effort for payback only; code quality and architecture are not scored |
| 6 | **Persona fit** | Solves a loud or sharp top pain of a clearly defined persona, in her workflow | Solves a real but secondary pain, or persona loosely defined | Solves no evidenced pain, or targets the wrong persona | Persona file: pains with evidence, current tools, jobs-to-be-done |
| 7 | **Unit economics** | Net price and retention plausibly repay acquisition and build within a few months; room for ARPU growth | Viable only with organic acquisition or better retention | Price too low vs fees/costs, or churn likely to erase LTV | Net price after fees, payers needed for target MRR, churn assumptions (labeled), competitor price bands |

Scores of 2 and 4 are the steps between the anchors. Explain every score in one line with its evidence tag.

## Ranking rules

- The raw total is not the final rank. Prefer the option with the widest gap on **its own wedge** and solid unit economics.
- **Caps (a weak link limits the verdict):**
  - Competition on the wedge = 1: cannot be **GO** on that wedge. Verdict is **ADJUST** (change the wedge, audience, or positioning) or the feature stays inside an existing product.
  - Persona fit = 1 or Willingness to pay = 1: cannot be **GO**.
  - Unit economics = 1: cannot be **GO** until pricing or costs change.
- If reuse is high but the wedge is crowded, recommend it as a **feature or vertical inside the existing product**, not a new brand.
- Note naming conflicts (v1 example: other "Precifica" apps).
- Always list what was not verified.
- Report the total as X/35. When comparing with v1 scores (out of 25), say which rubric was used.

## Verdict mapping (guide, judgment)

| Result | Typical verdict |
|---|---|
| 26-35, no cap triggered | GO to the cheapest demand test, then build |
| 18-25, or a cap triggered | ADJUST: name the change (wedge, persona, price, scope) |
| Below 18 | KILL, unless one cheap test could change a key unknown |

Thresholds are judgment. Do not move them after seeing the score.

## Demand test template (kept from v1; cheap landing page + waitlist)

- **Audience:** specific (v1 example: solo or 1-3 person ateliês doing sob medida on WhatsApp, starting in SP/MG/RJ).
- **One promise:** a single pt-BR headline about the wedge (v1 example: "Manda o orçamento no link. A cliente confirma e paga o sinal no Pix.").
- **Page:** one waitlist page on the existing stack. The form asks role, WhatsApp number, frequency of the core job, current tool, and "Você pagaria R$<price>/mês?" (sim / só se eu vir funcionando / não).
- **Budget:** R$0, organic distribution drafted only. Nothing gets posted until Tales gives a written OK.
- **Qualified signup:** a self-identified member of the persona who leaves a WhatsApp number and does the core job often enough (v1: sends 2 or more quotes a week).
- **Decision after 21 days** (thresholds are judgment, fixed before the test):
  - GO to a clickable prototype at 40 or more qualified signups with at least 25% positive on price.
  - ITERATE the promise or audience at 20 to 39 qualified signups, or at 40+ with under 25% positive.
  - KILL at under 20 qualified signups, mostly non-persona signups, or under 15% positive on price.
- Stop early only if distribution itself failed. Report that as a reach problem, not a demand result.
- With little traffic (e.g. a fake door inside an app with few users), treat clicks as directional only.

## Example: LucraCalda scored on the v1 wedge (10 Dec 2026)

LucraCalda's wedge at the time: customer-facing WhatsApp quote/order link with Pix sinal, for confeiteiras.

| Criterion (v1) | Score | Why (from the 10 Dec review) |
|---|---:|---|
| Demand in Brazil | 4 | 162.358 active MEI in CNAE 1091-1/02 (zenpj.com, 10 Dec 2026; includes bakeries); pricing videos with 785.025, 472.128, 328.953 and 274.899 views |
| Willingness to pay | 3 | Paid products at R$19,90-39,90 and happy paying users, but the habit is free ("grátis" in autocomplete, pay-for-a-sheet complaints) |
| Competition on the wedge (5 = least crowded) | 1 | At least four products ship a client-facing quote/order link with Pix sinal: CakeSuite, ConfeitaFy, Compare, Pede.me; Doce Cálculo Pro ships the quote link |
| Reachability | 4 | Dense YouTube ecosystem; Instagram/WhatsApp natural channels; group sizes not verified |
| Code reuse | 5 | Same product |
| **Total (v1)** | **17 / 25** | Verdict **ADJUST**: do not build the wedge yet; fix trust, margin math and activation first; fake-door the wedge |

Persona fit and unit economics were not scored then; see [examples/lucracalda/](examples/lucracalda/) for the v2 view.
