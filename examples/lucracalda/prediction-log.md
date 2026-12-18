# Prediction log: LucraCalda (seed rows)

Seeded on 18 Dec 2026 from S1 (10 Dec 2026) and S3 (10 Dec 2026). Expected values are *judgment* unless tagged. LucraCalda issue #29 (page titles + free analytics with funnel events) was closed as completed on 12 Dec 2026, 03:19 (UTC-3). Checked on 18 Dec 2026 against prod Supabase (`public.analytics_events`): 1,349 rows / 1,067 sessions (QA/sweep traffic only; 0 real signups, 0 fake-door clicks; `subscription_cancelled` missing and `sessionStorage` breaks cross-session trial attribution). Check dates assume the data exists; if it does not, mark the row "not measurable".

| Date | Product | Prediction | Metric | Expected value | Check date | Actual | Verdict |
|---|---|---|---|---|---|---|---|
| 2026-12-18 | LucraCalda | Honest margin + price-update loop lifts conversion to paid | Free-to-paid conversion, 30-day window, before vs after both ship | Higher than the pre-change baseline (size not estimated) | 30 days after both changes are live, with #29 funnel data | | pending |
| 2026-12-18 | LucraCalda | Templates + guided first recipe raise activation | Share of signups that save a first priced recipe within 24 h | Higher than baseline | 30 days after the activation changes are live, with #29 funnel data | | pending |
| 2026-12-18 | LucraCalda | Price-update loop reduces churn among payers | Monthly payer churn | Lower than baseline | 60 days after the loop is live, with #29 funnel data | | pending |
| 2026-12-18 | LucraCalda | The quote link + Pix sinal wedge gets weak interest from current users | Fake-door clicks on "Enviar orçamento por link com Pix do sinal" / users who see it | Low (S1: <1% of comments mention quote/sinal) | Fake-door issue #50 was closed as completed on 12 Dec 2026; read its click data at the next review | | pending |
| 2026-12-18 | LucraCalda | LucraCalda needs about 53 payers for R$1k net MRR at R$19,90 | Payers and net MRR | 53 payers at about R$1k net (S1 row 1.1) | When MRR passes R$500 net, or 31 Mar 2027 | | pending |
| 2026-12-18 | LucraCalda | Simulador de desconto helps conversion and retention | Free-to-paid and churn after it ships | Direction positive (S3 lever 3) | 30 days after it is live, with #29 funnel data | | pending |
| 2026-12-18 | LucraCalda | Advertising the 7-day Pro trial on / and /planos + restoring Free cap from 2 to 5 recipes lifts landing-to-signup rate vs 2-recipe-only copy | signup_complete / landing_view on real (non-QA) traffic | >= 10% landing-to-signup (vs <5% feared with unadvertised trial + 2-recipe cap, judgment) | 30 days after first organic traffic push (>= 200 real visitors) | | pending |
| 2026-12-18 | LucraCalda | Adding subscription_cancelled + persistent cohort/user stitching enables full Day-1 to Day-8 trial-to-paid and churn measurement | Share of paid and cancelled users traceable from signup_complete in analytics | 100% of trial-to-paid and cancel events measurable | 14 days after analytics patch ships + first real signups | | pending |
| 2026-12-18 | LucraCalda | First R$ 0 organic cohort (50+ real signups via /calculadora + referrals) reaches >= 40% first-price activation thanks to Wave 3c templates/onboarding | first_price_reached / signup_complete within 24 h | >= 40% (judgment) | 21 days after traffic push begins | | pending |
| 2026-12-18 | LucraCalda | At R$ 19,90/mês (R$ 149/ano) with Pix pass available, first 50-100 real signups convert >= 3% to paid; if <2% with >=40% activation, price/free-tier anchor (Receitório/Doce Lucro) is the blocker | (subscription_active + pix_paid) / signup_complete (30-day cohort) | >= 3% (judgment; ChartMogul B2B ref 3-5%) | 30 days after first 50 real signups | | pending |

## Review notes (after checks)

| Check date | Row | What happened | Lesson for future reviews |
|---|---|---|---|
| | | | |
