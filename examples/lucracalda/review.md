# After-build review: LucraCalda (condensed from S1, 10 Dec 2026)

**Mode:** B · **Reviewed by S1:** live site https://lucracalda.com.br, repo TalesAugusto1/precifica-doces at main 9a6a6bb (read only).
This is a condensation. The full verdict tables are in S1.

## 0. Bottom line (S1)

**ADJUST, not GO (17/25 on rubric v1).** The money math and the "calculator is a commodity" point held up. Three corrections changed the plan:
1. The "WhatsApp quote link + Pix sinal" edge is **not empty**: at least four live products ship a client-facing quote/order link with Pix sinal (CakeSuite, ConfeitaFy, Compare, Pede.me); Doce Cálculo Pro ships the quote link without sinal.
2. The "price-impact preview" is **not unique**: Custello, Doce Cálculo, Develite, FichaTech, PediPedi and Custo por Prato ship the same idea or more.
3. A no-signup calculator is **table stakes**, useful for acquisition/SEO, not differentiation.

## 1. Persona

See [persona.md](persona.md).

## 2. Context audit (S1)

| Area | Finding | Evidence |
|---|---|---|
| Promises vs built | "Alerta" and "Histórico" advertised under Pro but not built; retorno.tsx says "Seu primeiro alerta já chegou" | repo main 9a6a6bb: no price-history table, email sender or scheduler (S1 row 3.1). Do before the first real charge |
| Margin math | price = cost x (1 + margin) labeled as profit; ring shows profit / price, so 30 displays as about 23% | calculator.ts:253; recipes/index.tsx:511-515 (S1 row 3.3) |
| Fees and waste | only delivery_app_commission exists | S1 row 3.4 |
| Free tier | 3 recipes, below rivals' 5-20 | S3 row 1 |
| SEO / analytics | robots.txt and sitemap.xml return app HTML; no analytics in repo | S1 row 3.9 |
| Money math | R$19,90 - 4,99% = R$18,91 net; R$1k net needs about 53 payers | S1 row 1.1 |

## 3. Competitor matrix

See [competitor-matrix.md](competitor-matrix.md).

## 4. Ranked recommendations (S1 section 5)

Order of work:
1. **Before any real charge:** build or hide "Alerta" and "Histórico", fix the retorno.tsx copy, add robots.txt, sitemap, per-page titles and free analytics.
2. **Trust fix:** real margin math (price = cost / (1 - margin)) or honest labels, plus card/Pix fee and waste.
3. **Activation:** starter templates, guided first price in 2 minutes, public no-signup calculator.
4. **Fake-door the wedge** inside Pro (R$0): "Enviar orçamento por link com Pix do sinal" button that logs clicks and offers a waitlist; directional only without real traffic.
5. **Pricing:** keep R$19,90/mês, add R$149/ano, raise the free cap to 5 once Pro is honest, founders price only for feedback, in-app no-card trial.

Top 3 features: (1) ingredient price-update loop, (2) honest margin + fees + waste, (3) first-price activation. Scorecard: [feature-scorecard.md](feature-scorecard.md).

Later money levers from S3 (10 Dec 2026): Kit Páscoa 2027 (20/25), educator coupon + referral (20/25), simulador de desconto (19/25), plano vitalício (18/25), plano Gestão (17/25).

## 5. Deeper-version self-critique (applied in hindsight on 18 Dec 2026)

S1 predates this step, so the answers below are written now from S1's own evidence.

1. **What would make this recommendation wrong?** If LucraCalda users are mostly established confeiteiras who take encomendas (not beginners from pricing videos), quote/order features could matter more than activation. S1 itself notes the comment sample is biased toward beginners.
2. **How would we verify each key claim?** Re-open CakeSuite, ConfeitaFy, Compare and Pede.me for Pix sinal (S1 and S3 differ). Read LucraCalda analytics after #29: activation, free-to-paid, churn. Ask early users what they use today.
3. **Cheapest test:** the R$0 fake door for the wedge, plus measuring activation before and after templates ship.
4. **What did I skip or not verify?** Google Trends, Reddit, Instagram, logged-in flows, independent paid-user counts, Brazil-specific churn (S1 section 6).

**Rewritten recommendation:** keep **ADJUST** and the order of work, with two changes: (a) treat the wedge status as "crowded, exact Pix-sinal coverage to re-verify", and (b) make the first analytics readout the trigger to re-rank activation vs order features by real persona mix.

## 6. Not verified (from S1 section 6)

Google Trends; Reddit; Instagram; independent paid-user counts or churn for competitors; vendor claims (Doce Cálculo "800+ confeitarias", Custo por Prato "2.500+ empreendedores"); some competitor prices; logged-in LucraCalda flows.
