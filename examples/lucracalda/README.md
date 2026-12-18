# Worked example: LucraCalda (condensed, real data)

LucraCalda (repo TalesAugusto1/precifica-doces, live at https://lucracalda.com.br) is a pricing app for Brazilian home confectioners (confeiteiras). This folder condenses Validator's real reviews into the v2 templates. It is a **Mode B (after build)** review, with a niche-scoring part that uses Mode A logic.

**Sources (all on the team's workspace; facts below cite the original URLs and dates):**
- S1: Validator, "LucraCalda strategy review: fact-check against the market", 10 Dec 2026 (/workspace/validator/lucracalda-review-check.md). Verdict: **ADJUST, 17/25** on rubric v1.
- S2: Validator, "Niche scoring: second-SaaS candidates", 6 Dec 2026 (/workspace/validator/niche-scoring.md).
- S3: Opportunity Scout, "LucraCalda: top 5 money levers", 10 Dec 2026 (/workspace/opportunity-scout/money-levers-2026-12-10.md).
- S4: Validator niche-scoring rubric v1, 6 Dec 2026 (/workspace/team/validator-rubric.md).

Unless noted, sources were opened on **10 Dec 2026**. Nothing here was re-checked on 18 Dec 2026, so prices and features may have changed.

## Files

| File | Content |
|---|---|
| [persona.md](persona.md) | Confeiteira persona reconstructed from S1/S3 evidence |
| [competitor-matrix.md](competitor-matrix.md) | Matrix from S1 section 3, plus later notes from S3 |
| [feature-scorecard.md](feature-scorecard.md) | Top features from S1/S3 with lever, effort and scenario math (scenarios are labeled judgment) |
| [review.md](review.md) | Condensed Mode B report, including the deeper-version self-critique applied in hindsight |
| [prediction-log.md](prediction-log.md) | Seed rows for the prediction log |

## What this example teaches

1. **Check the wedge against the market, not against the brief.** The team's thesis was that the WhatsApp quote link + Pix sinal was open space. S1 found at least four live products shipping it (CakeSuite, ConfeitaFy, Compare, Pede.me).
2. **Look for competitors the brief missed.** S1 added Gestly, CakeSuite, ConfeitaFy, Compare, Pede.me and smaller apps to the competitor list.
3. **Advertised but unbuilt features are trust risks.** "Alerta" and "Histórico" were listed under Pro but did not exist in the repo (main 9a6a6bb).
4. **Activation can matter more than features.** 16% (45/275) of commenters on the biggest free-app tutorial said they could not use or understand the app.
5. **Blocked sources stay "not verified".** Google Trends (HTTP 429), Reddit (302/403) and Instagram were not checked.
