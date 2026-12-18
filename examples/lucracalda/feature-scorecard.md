# Feature / critique scorecard: LucraCalda (condensed from S1 and S3)

**Evidence date:** 10 Dec 2026 · **Mode:** B after build
**Baseline:** LucraCalda analytics did not exist on 10 Dec 2026 (S1 row 3.9: no analytics package or snippet in the repo). Paying-user counts were not available. So impacts below are **scenarios**, not forecasts.

**Fixed inputs from S1:**
- Net price R$18,91 = R$19,90 x (1 - 0,0499), Mercado Pago fee worst case (https://www.mercadopago.com.br/ferramentas-para-vender/assinaturas, 10 Dec 2026).
- Signup-to-paid benchmarks: freemium median 8%, 25% of freemium products under 2,5%, 3-5% "good" (https://chartmogul.com/reports/saas-conversion-report/, report dated 4 Feb 2026 in S1). These are B2B benchmarks, not LucraCalda data.

## Summary

| # | Item | Type | Persona pain | Lever | Effort | Impact | Confidence | Source |
|---|---|---|---|---|---|---|---|---|
| 0 | Build or hide the advertised "Alerta" and "Histórico"; fix retorno.tsx copy | trust | P3 | retention (trust) | S/M | not estimated; risk reduction before first real charge | high (repo evidence) | S1 row 3.1 |
| 1 | Ingredient price-update loop (the real "alerta") | feature | P3 | retention | M | scenario below | medium | S1 top 3, row 3.5 |
| 2 | Honest margin + card/Pix fee + waste | fix | P2 | conversion (trust) | S | scenario below | medium | S1 top 3, rows 3.3-3.4 |
| 3 | First-price activation: templates + guided first recipe + no-signup calculator | feature | P1 | activation / acquisition | M | scenario below | medium | S1 top 3, row 3.2 |
| 4 | Simulador "cliente pediu desconto" + WhatsApp replies | feature | P4 | conversion / retention | S | not estimated | low-medium | S3 lever 3 (19/25) |
| 5 | Kit Páscoa 2027 + "reajuste" | feature / campaign | J2, P3 | acquisition / reactivation | S/M | not estimated | low-medium | S3 lever 1 (20/25) |
| 6 | Client quote link + Pix sinal | feature | P6 | ARPU | L | not estimated; fake-door first | low | S1 sections 0 and 5 |

Effort for items 1-3 and 6 is *judgment* by this condensation; S1 did not give S/M/L for them. S3 efforts are as written in S3.

## Scenario math (illustrative; all funnel inputs are judgment)

The method from SKILL.md section 5, applied with an **example baseline** because real analytics are missing. The baseline numbers in brackets are placeholders, not data.

**Item 1: price-update loop (retention)**
- Formula: payers x reduction in monthly churn x net price = MRR kept per month.
- Example: [100 payers] x [1 percentage point less monthly churn] x R$18,91 = R$18,91/month kept, growing as saved payers accumulate.
- Why plausible: P3 is the sharpest retention pain in S1, and competitors sell this loop. Size of the churn reduction: *judgment*.

**Item 2: honest margin (conversion / trust)**
- Formula: activated free users x lift in paid conversion x net price.
- Example: [200 activated free users/month] x [+0,5 pp conversion] x R$18,91 = R$18,91/month.
- Why plausible: the public conversation is literally about this error (P2). Lift size: *judgment*.

**Item 3: activation (templates + guided first price)**
- Formula: signups x lift in activation x paid conversion x net price.
- Example: [300 signups/month] x [+10 pp activation] x [3% paid conversion] x R$18,91 = about R$17,02/month.
- Why plausible: P1 evidence (16% could not use the app). Inputs: *judgment*; 3% is inside the benchmark range, not LucraCalda data.

Replace every bracketed value with real analytics (issue #29, free analytics with funnel events, closed as completed on 12 Dec 2026; data not checked here), then recompute and log the result.

## Deliberately not prioritized (S1)

- Client quote link / Pix sinal: crowded, demand not validated for this audience; fake-door it first.
- Instagram price cards: no demand evidence (S1 row 3.6).
- Orders/calendar: real WTP driver per Lucro na Confeitaria reviews, but large effort; revisit after 20 payers.
