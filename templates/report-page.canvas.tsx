import { Page, Section, TableOfContents, Text, Callout, Quote, BulletList, NumberedList, Steps, Rows, Table, LineChart, Properties, Segmented, useState } from "grok/canvas";
import type { ReactNode } from "grok/canvas";

// ============================================================================
// Validator report Page — fixed template.
// Only the typed data constants below change between reviews. The layout under
// "Layout (do not edit per review)" renders them in a fixed section order.
// Every string is plain text; a web address written in copy becomes a link.
// ============================================================================

type Mode = "A" | "B";
type Cell = string | { text: string; tone?: "success" | "warning" | "danger" };
type Row = Cell[];

type Meta = { title: string; summary: string; mode: Mode; product: string; date: string; author: string; inputs: string[] };

type Verdict = {
  call: string;          // Mode A: GO / ADJUST / KILL. Mode B: e.g. ADJUST BEFORE TRAFFIC PUSH
  statement: string;
  actions: { title: string; detail: string }[];
};

type Persona = {
  summary: string;
  quotes: { text: string; cite: string }[];
  facts: { label: string; value: string }[];
  jobs: { id: string; text: string }[];
  painsColumns: string[];
  pains: Row[];
};

// Optional. Mode B context audit; Mode A demand + willingness to pay. Omit (undefined) to hide the section.
type Audit = {
  heading: string;
  intro: string;
  groups: { heading: string; intro?: string; columns?: string[]; rows?: Row[]; bullets?: string[] }[];
};

type Matrix = { intro: string; groups: { label: string; columns: string[]; rows: Row[] }[]; notes: string[]; takeaways: string[] };

type Scorecard = {
  intro: string;
  inputs: string[];
  items: { id: string; item: string; type: string; pain: string; lever: string; effort: string; confidence: string; impact: string; status: string }[];
  note?: string;
};

type Top5 = { columns: string[]; rows: Row[] };
type LeftOut = { item: string; reason: string }[];

type Test = {
  name: string;
  lines: { label: string; value: string }[];
  promise?: string;
  thresholds: { label: string; tone?: "success" | "warning" | "danger"; rule: string }[];
};

// Optional. Charts render only when series data exists.
type Trends = {
  intro: string;
  charts: { caption: string; ceiling: number; labels: string[]; seriesLabels: string[]; series: number[][] }[];
  columns: string[];
  rows: Row[];
  relatedColumns?: string[];
  related?: Row[];
  notes: string[];
  changesHeading: string;
  changes: string[];
};

type Critique = { questions: { q: string; points: string[] }[]; rewrite: string[] };
type Predictions = { columns: string[]; rows: Row[]; note?: string };
type Questions = { intro?: string; items: { title: string; detail: string }[] };
type Sources = { notVerified: string; columns: string[]; rows: Row[] };

// ---------------------------------------------------------------- data ----

const meta: Meta = {
  title: "LucraCalda: production review (18 Dec 2026)",
  summary: "Validator's Mode B review of the live lucracalda.com.br: adjust before pushing traffic. The product improved sharply since 10 Dec, but it has zero real users and payment, legal, free-tier and analytics fixes sit in front of revenue.",
  mode: "B",
  product: "LucraCalda",
  date: "18 Dec 2026",
  author: "Validator",
  inputs: [
    "Live prod https://lucracalda.com.br (checked 18 Dec 2026)",
    "Repo TalesAugusto1/precifica-doces, read-only (main 278ad1dc, prod 5ce36a05, open and closed issues)",
    "Supabase ycwapvdoazggjbmlshcy, read-only aggregate SQL on public.analytics_events",
    "Money Maker prod baseline, 18 Dec; prior Validator report and Opportunity Scout brief, 10 Dec 2026",
    "210 Play Store reviews pulled 18 Dec 2026; Google Trends pulled on gnome-castle 18 Dec 2026",
  ],
};

const verdict: Verdict = {
  call: "ADJUST BEFORE TRAFFIC PUSH",
  statement: "Product quality jumped sharply since Dec 10, but zero real users exist and 3 launch blockers plus 1 pricing/cap error sit in front of revenue.",
  actions: [
    {
      title: "Unblock trust and legal before any traffic (P0)",
      detail: "Run the real R$ 19,90 Mercado Pago end-to-end test (https://github.com/TalesAugusto1/precifica-doces/issues/27, still open) plus a real Pix prepaid pass end-to-end test (/assinatura/pix), and set VITE_LEGAL_ENTITY_NAME, VITE_LEGAL_DOCUMENT and VITE_LEGAL_ADDRESS in prod so /termos and /privacidade comply with Decreto nº 7.962/2013 and LGPD.",
    },
    {
      title: "Reverse the 2-recipe free cap to 5 recipes and advertise the 7-day Pro trial on / and /planos (P1, effort S)",
      detail: "Cutting Free from 5 to 2 on Dec 17 puts LucraCalda 2.5×–10× below rivals (5–20 recipes, or unlimited free on newly surfaced Receitório), while the already-built 7-day Pro trial is hidden inside /termos.",
    },
    {
      title: "Patch analytics before traffic arrives (P1, effort S)",
      detail: "Add subscription_cancelled (and trial_started / coupon_redeemed) to ANALYTICS_EVENTS, fix cross-session funnel stitching (sessionStorage currently breaks Day-1 signup to Day-8 post-trial payment attribution), and build a minimal SQL funnel readout.",
    },
    {
      title: "Shift focus from building more features to R$ 0 acquisition (P1)",
      detail: "Almost the entire Dec 10 backlog (https://github.com/TalesAugusto1/precifica-doces/issues/25 to https://github.com/TalesAugusto1/precifica-doces/issues/85) is already shipped, yet auth.users = 0 (Money Maker, 18 Dec). No new feature beats getting the first 50–100 real confeiteiras through /calculadora and /signup. Trends addendum: search demand is weak and spiky, and people search \"planilha … grátis\", not \"app\", so lead with creators, educators and content and \"planilha grátis\" positioning; SEO is slow.",
    },
  ],
};

const persona: Persona = {
  summary: "Confeiteira caseira selling doces, bolos and brigadeiros by encomenda via WhatsApp and Instagram (judgment), learning pricing from YouTube tutorials and free spreadsheets. She expects free tools, is price-sensitive, and often wants desktop/web access for typing ingredients, a real advantage for LucraCalda's web app.",
  quotes: [
    { text: "app de precificação confeitaria grátis", cite: "Google autocomplete, 18 Dec 2026: she expects free tools" },
    { text: "salgado o valor do pro", cite: "Lucro na Confeitaria Play review on R$ 20,90/mês, 18 Dec 2026: price-sensitive" },
    { text: "muito ruim só usar no celular, não tem versão para computador", cite: "Doce Lucro and Lucro na Confeitaria Play reviews, 18 Dec 2026: wants desktop access" },
  ],
  facts: [
    { label: "Current tools", value: "Free spreadsheets and notebooks; paid spreadsheets R$ 14,90–R$ 37 once" },
    { label: "Calculator apps", value: "R$ 12,90–R$ 24,90/mês" },
    { label: "Receitório", value: "R$ 12,90/mês or R$ 99,90/ano or R$ 189 vitalício" },
    { label: "Lucro na Confeitaria", value: "R$ 20,90/mês" },
    { label: "PediPedi", value: "R$ 24,90/mês" },
  ],
  jobs: [
    { id: "J1", text: "When I create or change a recipe, know its real cost and fair price so I stop selling at a loss." },
    { id: "J2", text: "When ingredient prices rise, update recipes and selling prices so I keep my margin." },
    { id: "J3", text: "When a client asks for a discount, know my floor price and how to answer without losing the sale or profit." },
    { id: "J4", text: "When I take encomendas, share clean prices and menus on WhatsApp and look professional." },
  ],
  painsColumns: ["ID", "Pain", "Strength", "Lever"],
  pains: [
    ["P1", "Cannot use or understand pricing apps / setup friction. Evidence: 16% (45/275) and 9% (9/98) YouTube tutorial commenters stuck (10 Dec 2026); Missô pitches drag-and-drop .xlsx/.csv import (https://misso.app/, 18 Dec 2026)", "loud", "Activation"],
    ["P2", "Markup vs margin math errors (\"30% markup ≠ 30% margin\"). Evidence: top YouTube comments correcting formula (10 Dec 2026); 1★ Lucro na Confeitaria review: \"a fórmula da porcentagem tá errada, dinheiro jogado fora\" (18 Dec 2026)", "sharp", "Conversion (trust)"],
    ["P3", "Recipes do not update when ingredient prices rise. Evidence: PediPedi review: \"falta a atualização das receitas conforme eu altere o valor dos ingredientes\" (18 Dec 2026); Doce Lucro and Lucro na Confeitaria complaints (10 and 18 Dec 2026)", "sharp", "Retention"],
    ["P4", "Price sensitivity and paywall anger (\"grátis\" feels like a trap). Evidence: autocomplete \"grátis\" (18 Dec 2026); Lucro na Confeitaria reviews: \"salgado o valor do pro\" (2★), \"Gratuito nada\" (2★), \"Cheio de anúncios\" (1★) (18 Dec 2026)", "loud", "Conversion / Acquisition"],
    ["P5", "Paying and not getting Pro unlocked, unreachable support, hard cancel. Evidence: Lucro na Confeitaria 1★ \"Paguei pelo cardapio digital e nada mudou. Nao tenho acesso\" and 5★ \"contratei uma assinatura Premium e ainda não recebi a liberação\"; PediPedi 1★ \"paguei e não consigo usar, nem entrar em contato\"; Doce Lucro 2★ \"como cancelar a cobrança mensal?\" (18 Dec 2026)", "sharp", "Trust / Retention"],
  ],
};

const context: Audit | undefined = {
  heading: "Context audit",
  intro: "Production, repo and analytics as of 18 Dec 2026. Trust and compliance risks come first.",
  groups: [
    {
      heading: "Trust, compliance and launch risks",
      columns: ["ID", "Risk", "Severity", "Backlog"],
      rows: [
        ["T1", "No verified real-money payment end-to-end, card or Pix. Neither Mercado Pago recurring card (R$ 19,90/mês, R$ 149/ano) nor the new Pix prepaid pass (/assinatura/pix, PRs #83–#85) has completed a verified real-money cycle in prod. pix_payments = 0 and payment_events = 0 in prod DB (18 Dec 2026). Payment-without-unlock is the #1 1★ trust killer (P5).", { text: "P0 blocker", tone: "danger" }, "Card covered by #27 (open); Pix E2E test not tracked (#49 is stale)"],
        ["T2", "Missing seller legal identity on live /termos and /privacidade. Pages show only \"LucraCalda\" and contato@lucracalda.com.br, with no corporate name, CPF/CNPJ or address. VITE_LEGAL_ENTITY_NAME, VITE_LEGAL_DOCUMENT and VITE_LEGAL_ADDRESS are all unset in prod. Decreto nº 7.962/2013 (art. 2º, I) and LGPD (arts. 9º, 41) require identifying the seller. Inbox deliverability not verified.", { text: "P0/P1 compliance", tone: "danger" }, "New, not in backlog"],
        ["T3", "Hidden 7-day Pro trial. /termos section 3 promises \"Teste Pro: contas novas ganham 7 dias de teste do Pro no app, sem cartão e sem cobrança.\" and code implements trial_ends_at, yet neither / nor /planos mentions it, only \"2 receitas grátis, sem cartão\".", { text: "P1 conversion and trust", tone: "warning" }, "New, not in backlog"],
        ["T4", "Dec 10 trust risk (\"Alerta\" and \"Histórico\" advertised but unbuilt) is resolved. Wave 3b shipped price history, monthly reminders and 1-tap updates. Honest margin math verified live on /calculadora (Custo R$ 1,17, Margem 30%, Venda R$ 1,67, Lucro R$ 0,50 = 29.94% true margin).", { text: "Resolved", tone: "success" }, "Closed (#36–#39, #77–#78)"],
      ],
    },
    {
      heading: "What shipped since Dec 10 and the backlog",
      intro: "Between Dec 10 and Dec 18 (main 278ad1dc, prod 5ce36a05, Money Maker 18 Dec), the team shipped almost the entire Dec 10–12 roadmap.",
      bullets: [
        "Design and legal: Landing v4 Gumroad + GSAP motion (#66–#70, #85, #119), new \"Preço circulado\" logo (07e66af), public /planos (#105), /termos and /privacidade (#85), SEO/LLM discoverability (robots.txt, sitemap.xml, llms.txt, JSON-LD, #90, verified HTTP 200 on 18 Dec 2026).",
        "Core product and activation: Wave 3a honest margin + fees + waste (#77), Wave 3b price-update loop + history (#36–#39, #78), Wave 3c templates + guided onboarding + public /calculadora + WhatsApp footer + Páscoa kit + educator coupon field (#41–#43, #60–#62, #79), discount simulator (#59), coupon Pro grants + FELIZNATAL2026 (#116, #120).",
        "Conversion and retention: all Pro CTAs to /dashboard/planos (#54), hydration gate on subscribe button (#55), paywall sheet (#56), cancel confirmation (#57), Reativar Pro banner (#58), CI fail on skipped deploy (#65).",
        "Billing and fake doors: annual plan R$ 149/ano (#45), 7-day trial (#46), Pix prepaid pass at /assinatura/pix (#83–#85), quote-link fake door (#50), lifetime fake door R$ 97 | R$ 197 (#63).",
        "Regression on Dec 17: the Free recipe cap was raised to 5 (#47, closed Dec 12), then cut to 2 recipes on Dec 17 (#124, enforced by DB trigger, Money Maker 18 Dec).",
        "Open issues (9 total as of 18 Dec 2026): #25 (Epic: Trust/launch), #27 (P0 real R$ 19,90 E2E test), #44 (Epic: Plans), #49 (Pix implementation, stale, superseded by #83–#85), #91–#94 (P2 polish/cleanup), #145 (usability sweep leftovers: hours validation, 90% margin cap notice, /api/referral/validate rate limit, flaky test, crossfade overlap).",
      ],
    },
    {
      heading: "Analytics and funnel instrumentation (#29)",
      bullets: [
        "Baseline (Money Maker, 18 Dec): 0 paying users, 0 real signups (auth.users = 0, pix_payments = 0, DB wiped Dec 17 and Dec 18; no Mercado Pago revenue). This is a pre-traction review; all funnel rates in the scorecard are judgment or source benchmarks.",
        "Read-only aggregate query on public.analytics_events (18 Dec 2026): 1,349 rows across 1,067 anonymous sessions (Dec 12: 51; Dec 14: 5; Dec 16: 418; Dec 17: 494; Dec 18: 379; last event 2026-12-18 07:54 UTC, 04:54 BRT). QA and usability-sweep traffic, not real demand (Money Maker, 18 Dec).",
        "Events observed (9 of 19 defined): landing_view (565 / 447 sessions), signup_start (413 / 375), price_viewed (186 / 154), paywall_viewed (98 / 98), first_price_reached (31 / 31), first_recipe_created (29 / 29), calculator_view (9 / 9), calculator_priced (8 / 8), signup_complete (8 / 8).",
        "Events with 0 rows (10 of 19): checkout_start, pix_start, pix_copied, pix_paid, subscription_active, calculator_save_click, quote_link_fakedoor_click, quote_link_fakedoor_interest, lifetime_fakedoor_click, lifetime_fakedoor_interest.",
        "Signup, first price, paywall, checkout, paid: defined, and top-of-funnel events fire cleanly in QA. Checkout and paid events are untested in prod (0 rows).",
        "Cancel / churn: missing. There is no subscription_cancelled event, and settings.tsx does not call track() on cancel. Churn can only be approximated from users.subscription_status snapshots.",
        "Cross-session stitching: broken for trial cohorts. track.ts stores lc_analytics_session in sessionStorage with no user_id, so a Day-1 signup and a Day-8 payment after the 7-day trial produce two unlinked session IDs.",
        "Missing retention/growth events and dashboard: no trial_started, coupon_redeemed, price_updated or discount_simulator_used events, and no dashboard (Money Maker, 18 Dec).",
      ],
    },
  ],
};

const matrix: Matrix = {
  intro: "Updated 18 Dec 2026. New rivals surfaced on 18 Dec: Receitório (unlimited free calculator + NF-e QR scanner + R$ 12,90/mês), Missô (5 free products + spreadsheet .xlsx/.csv import + web/mobile) and Doce Lucro (4.85★ across 1,038 Play ratings, 50k+ installs). Prior Dec 10 entries retained where under 90 days old.",
  groups: [
    {
      label: "Price and free tier",
      columns: ["Product", "Paid price", "Free tier", "Platform, Play rating"],
      rows: [
        ["LucraCalda", "R$ 19,90/mês · R$ 149/ano (card/MP + Pix prepaid pass)", { text: "2 recipes + 7-day Pro trial (unadvertised on /, /planos)", tone: "warning" }, "Web (mobile + desktop) · n/a"],
        ["Receitório (new)", "R$ 12,90/mês · R$ 99,90/ano · R$ 189 Vitalício (card 7-day trial, Pix/boleto pass; prices rise 1 Jan)", "Unlimited recipes, insumos, packaging and calculator", "Android, iOS, Windows, Mac · Play rating ?"],
        ["Missô (new)", "R$ 24,92/mês (annual −16.7%; monthly ~R$ 29,90 inferred)", "5 products, 5 fichas técnicas, 1 form, ∞ sales", "Web + iOS + Android beta · Play rating ?"],
        ["Doce Lucro (new in table)", "IAP / \"sem mensalidade\" web pitch (price in app)", "Free tier (with ads)", "Android (mobile-only) · 4.85★, 1,038 ratings, 50k+ installs"],
        ["Lucro na Confeitaria", "R$ 20,90/mês · R$ 199,90/ano", "20 recipes, 15 products (with ads)", "Android · 3.8★, 255 ratings, 50k+ installs"],
        ["Doce Cálculo", "R$ 19,99 / R$ 29,99/mês · 7-day trial", "5 recipes", "Web · ?"],
        ["PediPedi Precifica", "R$ 24,90/mês", "5 recipes, 10 ingredients, 15 menu items (ads)", "Android · 4.55★, 21 ratings, 5k+ installs"],
        ["Custello", "IAP R$ 6,99–19,90", "Unlimited recipes, 1 quote ever", "Android · 4.35★, 26 ratings, 1k+ installs"],
        ["Custo por Prato", "R$ 19 / R$ 49/mês (inferred)", "5 recipes + home-page calculator", "Web · ?"],
        ["Free alternative", "R$ 0 (free sheets) to R$ 14,90–37 once", "Unlimited", "Excel / Google Sheets / notebook"],
      ],
    },
    {
      label: "Features",
      columns: ["Product", "Honest margin / costing", "Price alerts / history", "Quote / menu / WhatsApp"],
      rows: [
        ["LucraCalda", "Yes (margin, iFood/99 fees, waste)", "Yes (monthly reminder, 1-tap update, history)", "Text menu for WhatsApp (with footer on Free); quote-link fake door"],
        ["Receitório (new)", "Yes (cost, labor, packaging, margin)", "NF-e QR code scanner imports ingredient prices", "Sales/order tracking (paid)"],
        ["Missô (new)", "Yes (transparent costs + labor + packaging)", "Auto-updates fichas when insumo changes; .xls/.xlsx/.csv import", "Public vitrine + order form"],
        ["Doce Lucro (new in table)", "Markup and costing", "Complaint: does not update recipes or unit changes", "No"],
        ["Lucro na Confeitaria", "Yes (1★ review complains formula bug)", "Not found", "PDF quotes, agenda, pedidos"],
        ["Doce Cálculo", "Yes", "Yes (\"Avisos antes do prejuízo\", history)", "Public quote link (Pro) + Pix QR at counter"],
        ["PediPedi Precifica", "Yes", "\"Radar de preços\" (Pro); review notes missing auto-update", "Digital menu link/QR + WhatsApp orders"],
        ["Custello", "Yes", "Impact preview", "WhatsApp quote"],
        ["Custo por Prato", "Yes", "History (Basic) + margin alerts (Pro)", "No"],
        ["Free alternative", "Error-prone (#REF!, markup confusion)", "Manual", "Manual WhatsApp typing"],
      ],
    },
    {
      label: "Sources",
      columns: ["Product", "Source"],
      rows: [
        ["LucraCalda", "lucracalda.com.br, repo 278ad1dc (18 Dec 2026)"],
        ["Receitório (new)", "https://receitorio.app/ (18 Dec 2026)"],
        ["Missô (new)", "https://misso.app/ (18 Dec 2026)"],
        ["Doce Lucro (new in table)", "Play Store com.jsl.profit (18 Dec 2026)"],
        ["Lucro na Confeitaria", "lucronaconfeitaria.com/planos (10 Dec); Play com.mayrinck.receitas (18 Dec 2026)"],
        ["Doce Cálculo", "https://docecalculo.com.br/ (10 Dec 2026)"],
        ["PediPedi Precifica", "pedipedi.com.br/precifica and Play br.com.renankanu.my_price (18 Dec 2026)"],
        ["Custello", "custello.com.br (10 Dec 2026)"],
        ["Custo por Prato", "custoporprato.com.br (10 Dec 2026)"],
        ["Free alternative", "Hotmart R$ 14,90; FicaPronto R$ 37 (10 Dec 2026)"],
      ],
    },
  ],
  notes: ["Quote-link + Pix sinal rivals (10 Dec 2026): CakeSuite, ConfeitaFy, Compare and Pede.me (free) already ship client-facing order/quote links with Pix. That wedge remains crowded."],
  takeaways: [
    "LucraCalda's biggest competitive liability right now is the 2-recipe free cap. Every direct rival offers 5 to 20 free recipes, and Receitório gives the entire pricing calculator free forever and charges R$ 12,90/mês for operations.",
    "Under-marketed advantages: works on desktop and mobile web (3★/2★ complaints on Doce Lucro and Lucro na Confeitaria ask for computer access); zero ads; honest margin math + iFood/99 fee + price-update loop (P2, P3); one-click cancel with confirmation (P5).",
    "We're behind on spreadsheet import (.xls/.xlsx/.csv on Missô), NF-e QR ingredient import (Receitório), and PDF quotes / order agenda (Lucro na Confeitaria, Doce Cálculo, PediPedi, deliberately parked as Gestão tier).",
    "210 Play Store reviews mined 18 Dec 2026.",
  ],
};

const scorecard: Scorecard = {
  intro: "All R$/month numbers are scenarios at 1,000 monthly landing visitors (or 30 active payers for retention), not forecasts. Switch views to see the scenario math and the status of each item.",
  inputs: [
    "Net monthly price: R$ 19,90 × (1 − 0,0499) = R$ 18,91/mês (source: Mercado Pago worst-case fee, 10 Dec 2026). Annual net: R$ 149 × (1 − 0,0499) = R$ 141,57/yr (R$ 11,80/mês net equivalent).",
    "Baseline traffic / funnel (pre-traction scenario, judgment): because auth.users = 0, a First-Traction Cohort of 1,000 monthly landing visitors, 15% signup rate (150 signups/mo, judgment), 40% activation to first priced recipe (60 activated/mo, judgment), and 4% free-to-paid conversion on activated users (about 2.4 new payers/mo, judgment; B2B freemium reference 3–5% \"good\", ChartMogul 4 Feb 2026, source, not LucraCalda data).",
  ],
  items: [
    {
      id: "1", item: "Real-money E2E billing test: MP Card (#27) + Pix pass (/assinatura/pix)", type: "Trust blocker", pain: "P5", lever: "Conversion and retention (trust)", effort: "S (0.5d)", confidence: "High",
      impact: "Protects 100% of revenue (prevents broken-unlock churn like Lucro na Confeitaria 1★ reviews). At 20 payers, avoids R$ 378/mo lost or refunded (judgment).",
      status: "Card covered by #27 (open); Pix E2E new (#49 stale). Money Maker, 18 Dec; Play reviews (18 Dec 2026).",
    },
    {
      id: "2", item: "Populate legal entity env vars (VITE_LEGAL_*) and verify contato@ inbox", type: "Compliance / trust", pain: "P5 (trust)", lever: "Conversion (trust)", effort: "S (0.5d)", confidence: "High",
      impact: "Risk reduction (Decreto 7.962/2013 and LGPD compliance before charging). Not modeled as direct MRR lift.",
      status: "New. src/lib/legal/legal-info.ts and live /termos (18 Dec 2026).",
    },
    {
      id: "3", item: "Restore Free cap from 2 to 5 recipes + advertise 7-day Pro trial and annual R$ 149 on / and /planos", type: "Critique / pricing", pain: "P4, P1", lever: "Acquisition, signup and conversion", effort: "S (1d)", confidence: "Medium",
      impact: "Low: +2 pp signup (15% to 17%, +20 signups) × 40% act × 4% paid × R$ 18,91 = +R$ 6/mo (new MRR/mo; +R$ 36/mo after 6 mo). Base: +5 pp signup (15% to 20%, +50 signups) + +1.5 pp paid conv (4% to 5.5%) on 80 act = +2.0 payers/mo = +R$ 38/mo new MRR (about R$ 227/mo steady-state at 6-mo avg life, judgment). High: +8 pp signup + +3 pp conv = +3.7 payers/mo = +R$ 70/mo new MRR (about R$ 420/mo at 6 mo).",
      status: "New critique (reverses Dec 17 #124 cut; #47 was closed Dec 12). Matrix (18 Dec 2026); /, /planos, /termos (18 Dec 2026).",
    },
    {
      id: "4", item: "Fix analytics taxonomy and attribution: add subscription_cancelled, trial_started, coupon_redeemed, cross-session stitching + SQL funnel view", type: "Measurement", pain: "n/a (enabler)", lever: "All levers (visibility)", effort: "S (1–2d)", confidence: "High",
      impact: "Indirect: without this, trial-to-paid conversion and churn cannot be measured, risking wasted dev weeks (judgment).",
      status: "New. src/lib/analytics/events.ts, track.ts, Supabase analytics_events (18 Dec 2026).",
    },
    {
      id: "5", item: "R$ 0 organic acquisition push: /calculadora SEO/share loop + educator coupon (FELIZNATAL2026 / creator codes) + desktop-web positioning", type: "Growth / distribution", pain: "P1, P4", lever: "Acquisition", effort: "S/M (2–4d)", confidence: "Medium",
      impact: "Low: +300 visitors/mo × 15% × 40% × 4% × R$ 18,91 = +R$ 14/mo new MRR (+R$ 82/mo at 6 mo). Base: +1,000 visitors/mo × 18% × 45% × 4.5% × R$ 18,91 = +3.6 payers/mo = +R$ 69/mo new MRR (about R$ 414/mo at 6 mo, judgment). High: 1 educator video (5k visits) × 20% × 50% × 5% × R$ 18,91 = +25 payers = +R$ 473/mo (one-time spike).",
      status: "Coupon field covered by #62/#120 (shipped); /calculadora covered by #43 (shipped). Gap: zero active distribution yet (Money Maker, 18 Dec).",
    },
    {
      id: "6", item: "Spreadsheet (.xlsx/.csv) ingredient import (Missô-style)", type: "Missing feature", pain: "P1", lever: "Activation", effort: "M (4–5d)", confidence: "Low-Medium",
      impact: "Low: 150 signups × +5 pp act × 4% × R$ 18,91 = +R$ 6/mo new MRR. Base: 150 × +12 pp act × 4% × R$ 18,91 = +R$ 14/mo new MRR (about R$ 82/mo at 6 mo, judgment). High: 150 × +20 pp act × 5% × R$ 18,91 = +R$ 28/mo new MRR.",
      status: "New. Missô landing (18 Dec 2026); YouTube spreadsheet habit (785k views, 10 Dec 2026). Wait until more than 100 signups confirm setup drop-off.",
    },
    {
      id: "7", item: "Close stale #49 + finish #145 rate limit on /api/referral/validate", type: "Hygiene / security", pain: "n/a", lever: "Risk reduction", effort: "S (0.5d)", confidence: "High",
      impact: "Prevents coupon brute-forcing (FELIZNATAL2026 grants free Pro without card, #116/#120).",
      status: "Covered by #145 (open) and stale #49 (close).",
    },
  ],
  note: "Already covered or shipped, not re-proposed: honest margin + fees + waste (#77), price-update loop + history (#36–#39), templates/onboarding//calculadora (#41–#43), WhatsApp footer (#60), Páscoa kit (#61), educator coupon field (#62, #120), discount simulator (#59), cancel confirm and Reativar Pro (#57–#58), Pro CTA routing and hydration gate (#54–#55), quote-link and lifetime fake doors (#50, #63), Pix prepaid pass (#83–#85).",
};

const top5: Top5 = {
  columns: ["Rank", "Action", "Effort", "Base impact (scenario)", "Confidence", "Why this rank"],
  rows: [
    ["1", "Run real-money E2E tests: MP Card (#27) + Pix pass (/assinatura/pix)", "S", "Protects 100% of billing", "High", "P0 trust gate; Play reviews prove failed unlock kills apps instantly."],
    ["2", "Set VITE_LEGAL_* entity/CNPJ/address env vars + verify contato@ inbox", "S", "Legal compliance", "High", "P0/P1 legal gate before taking real Brazilian consumer payments."],
    ["3", "Restore Free cap to 5 recipes + advertise 7-day Pro trial and R$ 149/ano on / and /planos", "S", "+R$ 38/mo new MRR (about R$ 227/mo at 6 mo)", "Medium", "Fixes biggest competitive handicap (2 vs 5–20/unlimited) and /termos mismatch in 1 day."],
    ["4", "Patch analytics (subscription_cancelled, cross-session stitching, SQL funnel view) + #145 rate limit", "S", "Enables all future decisions + stops coupon abuse", "High", "Must land before the first real traffic cohort so Day-1 to Day-8 trial conversion is readable."],
    ["5", "Launch R$ 0 organic acquisition test (first 50–100 real confeiteiras via /calculadora + WhatsApp/YouTube comments/educators, with Tales's OK)", "S/M", "+R$ 69/mo new MRR (about R$ 414/mo at 6 mo)", "Medium", "With 0 real users, distribution is now the binding constraint, not features. Lead with creators, educators and content and \"planilha grátis\" framing of /calculadora; SEO is slow. Rank unchanged."],
  ],
};

const leftOut: LeftOut = [
  { item: "Spreadsheet (.xlsx/.csv) import (item 6)", reason: "M effort, low-medium confidence. Wait until real signup_complete to first_recipe_created analytics show whether onboarding templates (#41/#42) already solved P1." },
  { item: "Gestão tier (about R$ 29,90/mês, agenda/PDF quotes)", reason: "Crowded (Lucro na Confeitaria R$ 20,90, Doce Cálculo R$ 29,99, PediPedi R$ 24,90), L effort. Keep parked (#64)." },
  { item: "Quote link + Pix sinal build", reason: "Crowded wedge; wait for real click data on already-shipped fake door #50 (currently 0 clicks)." },
  { item: "Lifetime plan build", reason: "Wait for real click data on already-shipped fake door #63 (R$ 97 vs R$ 197, currently 0 clicks), especially now that Receitório anchors Vitalício at R$ 189." },
  { item: "NF-e QR code scanner (Receitório's feature)", reason: "L effort, unverified demand among beginner home bakers." },
  { item: "Second SaaS", reason: "Blocked by team gate (fewer than 10 paying LucraCalda users)." },
];

const test: Test = {
  name: "First-Cohort Acquisition and Cap/Trial Test (14 days, R$ 0)",
  lines: [
    { label: "Status", value: "Drafted only, R$ 0, needs Tales's OK" },
    { label: "Prerequisite", value: "Items 1, 2, 3 (5 recipes + visible 7-day trial) and 4 (analytics stitching + cancel event) live in prod" },
    { label: "Audience and channel", value: "Confeiteiras caseiras via (a) 3–5 helpful comments/posts linking https://lucracalda.com.br/calculadora?utm_source=... on pricing-pain threads/groups (where allowed) or (b) 10 direct DMs/invites to confeiteiras or small YouTube creators using a tracked referral code. Nothing posted." },
  ],
  promise: "Descubra o preço certo dos seus doces no celular ou computador — sem anúncios, sem planilha, 7 dias de Pro grátis sem cartão.",
  thresholds: [
    { label: "GO (scale distribution)", tone: "success", rule: "At least 50 real signup_complete, at least 40% reach first_price_reached within 24h, and at least 3 paying users (or at least 5% trial-to-paid) within 21 days." },
    { label: "ADJUST (fix onboarding or price)", tone: "warning", rule: "At least 50 signups but under 25% first_price_reached: build spreadsheet import or simplify onboarding. Or at least 40% activation but 0 payers: test R$ 12,90/mês or a lifetime price (using #63 fake-door clicks)." },
    { label: "PAUSE/RETHINK", tone: "danger", rule: "Fewer than 15 signups after 14 days of R$ 0 outreach: the channel or message is not pulling; test the Páscoa 2027 angle in Jan/Feb." },
  ],
};

const trends: Trends | undefined = {
  intro: "Geo BR; timeframes today 12-m and today 5-y. Pulled on gnome-castle 18 Dec 2026, 12:19–12:22 BRT, and re-computed by Validator from the CSVs. Trends values are relative interest (0–100 within each pull), not search volume. Most weeks are 0 for these niche terms, so treat everything as directional.",
  charts: [
    {
      caption: "Group 1, weekly relative interest over 12 months (week starting). \"app precificação confeitaria\" and \"calcular preço doces\" are 0 in all 53 weeks and are not drawn.",
      ceiling: 100,
      labels: ["14 Dec", "", "", "", "", "", "", "", "", "", "22 Feb", "", "", "", "", "", "", "", "", "", "", "10 May", "", "", "", "", "", "", "", "", "", "", "26 Jul", "", "", "", "", "", "", "", "", "", "4 Oct", "", "", "", "", "", "", "", "", "", "13 Dec"],
      seriesLabels: ["precificação confeitaria", "planilha precificação confeitaria", "quanto cobrar brigadeiro"],
      series: [
        [0, 0, 0, 0, 0, 0, 0, 0, 53, 0, 0, 53, 0, 55, 61, 0, 57, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 6],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 18, 11],
      ],
    },
  ],
  columns: ["Grp", "Term", "12-m mean", "5-y mean", "Non-zero weeks (12-m / 5-y)", "Notes from CSVs"],
  rows: [
    ["1", "precificação confeitaria", "8.58", "6.47", "9/53 / 30/262", "Leads group 1. Peak week 2026-09-06 (100)."],
    ["1", "planilha precificação confeitaria", "1.32", "0.96", "2/53 / 5/262", "Small."],
    ["1", "app precificação confeitaria", "0.00", "0.00", "0/53 / 0/262", "No signal."],
    ["1", "calcular preço doces", "0.00", "0.17", "0/53 / 1/262", "One week in Aug 2022."],
    ["1", "quanto cobrar brigadeiro", "0.62", "0.13", "3/53 / 3/262", "Only appears Nov–Dec 2026 (Dec monthly mean 14). Too few weeks to call a trend."],
    ["2", "Doce Lucro", "5.57", "5.02", "5/53 / 21/262", { text: "Contaminated: only related query is \"lucro da vale do rio doce\" (100). Not brand demand.", tone: "warning" }],
    ["2", "Doce Cálculo", "0.36", "0.39", "2/53 / 3/262", "Two weeks in Dec 2026 (10, 9) plus one in Aug 2025. Negligible."],
    ["2", "Lucro na Confeitaria", "0.00", "0.45", "0/53 / 2/262", "Two weeks in Mar–Apr 2022 only."],
    ["2", "Receitório / Missô confeitaria", "0.00", "0.00", "0 / 0", "No signal."],
    ["3", "preço ovo de páscoa caseiro", "no 12-m file", "2.65", "– / 11/262", "Signal only in Feb–Apr 2022 and Mar–Apr 2023; nothing in 2024–2026. Related: \"…2022\" (100), \"tabela de preço de ovo de páscoa caseiro 2022\" (62), \"…2023\" (14), \"…2021\" (8). Searches about Easter egg prices, not a pricing-tool query."],
    ["3", "precificar ovo de páscoa / planilha páscoa confeitaria", "no 12-m file", "0.00", "– / 0", "No signal."],
  ],
  relatedColumns: ["Related query (group 1)", "12-m", "5-y", "Trend"],
  related: [
    ["planilha de precificação para confeitaria", "100", "100", "Top in both timeframes"],
    ["tabela de precificação confeitaria", "65", "41", "Rising +70% on 5-y"],
    ["planilha de precificação para confeitaria grátis", "16", "35", "Rising +50% on 5-y"],
  ],
  notes: [
    "No related query contains \"app\".",
    "One correction to the pull summary: \"peaking in Feb–Apr (Páscoa)\" holds for 2026 only. Share of each year's \"precificação confeitaria\" signal in Feb–Apr: 2022 = 57%, 2023 = 33%, 2024 = 29%, 2025 = no signal at all, 2026 = 74%. Other top weeks fall in Jul–Sep (2022-07-31, 2023-07-30, 2024-08-18, 2024-09-01, 2026-09-06) and Dec (2024-12-15). The category is spiky, with a recurring but not exclusive Feb–Apr bump.",
  ],
  changesHeading: "What the Trends data changes",
  changes: [
    "Search demand is weak, spiky and partly seasonal, so organic search is a slow channel. The leading category term is non-zero in only 9 of 53 weeks over 12 months. SEO on /calculadora can help over months, but it will not bring the first 50–100 real users quickly (judgment).",
    "People search for \"planilha\" (and \"planilha … grátis\", rising), not \"app\". This supports positioning the public /calculadora (and a free downloadable or printable planilha version) as a \"planilha de precificação para confeitaria grátis\" lead magnet that saves into an account. Positioning and copy on an already-shipped page (#43), not a new build.",
    "Páscoa window: Feb–Apr carried 74% of the 2026 category signal, which fits the #61 Páscoa kit deadline of 1 Feb 2027, but earlier years show only 29–33%, so treat it as one seasonal push, not the whole acquisition plan.",
    "No competitor has measurable brand search (the only signal, Doce Lucro, is contaminated by Vale do Rio Doce). Distribution in this niche comes from creators, educators and content, not brand searches.",
    "Caveat: Trends cannot show absolute volume, and zero can mean \"below Google's reporting threshold\". Low Trends values do not prove zero demand.",
    "Effect on verdict and ranking: none. The verdict stays ADJUST BEFORE TRAFFIC PUSH and ranks 1–5 are unchanged. Rank 5 is reframed toward creators, educators and content and \"planilha grátis\" positioning; its confidence stays medium for the channel mix, but the SEO-only part of its base scenario (+1,000 visitors/mo) is now less likely in the first months (judgment).",
  ],
};

const critique: Critique = {
  questions: [
    {
      q: "What would make this recommendation wrong?",
      points: [
        "Assumption A: cutting Free from 5 to 2 recipes hurts conversion. Counter-case: every new account silently gets a 7-day unlimited Pro trial, so a 2-recipe post-trial cap might force higher Day-8 paid conversion among users who entered 4–6 recipes during the trial, if the trial is prominently advertised on / and /planos so she still signs up.",
        "Assumption B: LucraCalda can win at R$ 19,90/mês when Receitório offers an unlimited free calculator + R$ 12,90/mês (rising 1 Jan 2027) and Doce Lucro has 4.85★ / 50k+ installs. If R$ 19,90 meets strong price resistance in the first 50 real users, raising the free cap alone won't fix conversion.",
      ],
    },
    {
      q: "How would we verify each key claim?",
      points: [
        "Check analytics_events after 50 real signups: landing_view to signup_start (landing cap perception), signup_complete to first_price_reached (P1 activation), paywall_viewed to checkout_start to subscription_active|pix_paid (R$ 19,90 / R$ 149 willingness to pay), and lifetime_fakedoor_interest by variant 97 vs 197 (price sensitivity).",
        "Re-open https://receitorio.app/ after 1 Jan 2027 to see its new prices.",
      ],
    },
    {
      q: "What is the cheapest test to de-risk it?",
      points: ["Before touching the DB trigger for the 2-recipe cap, advertise the 7-day Pro trial prominently on / and /planos first (30-minute copy change), or A/B test 2 vs 5 recipes once real traffic exists."],
    },
    {
      q: "What did I skip or not verify?",
      points: [
        "Did not sign up or test the authenticated dashboard, onboarding or checkout UI live (research-only rule).",
        "Google Trends was later run on gnome-castle and folded into the Trends section. Reddit and Instagram were not run.",
        "Did not verify whether /planos matches Designer's exact benefits spec, whether contato@lucracalda.com.br receives mail, or Receitório's Play Store rating/installs.",
      ],
    },
  ],
  rewrite: [
    "Item 3 refined: because new users already get a 7-day unlimited Pro trial, the most urgent S-effort fix is advertising the 7-day Pro trial + R$ 149/ano prominently on / and /planos (resolves the /termos mismatch and softens the \"2 receitas\" shock immediately). Restoring the post-trial free cap from 2 to 5 recipes remains recommended (to match 5–20 on rivals and avoid \"Gratuito nada\" 2★ backlash), or keep 2 recipes only if framed explicitly as \"7 dias de Pro grátis (receitas ilimitadas); depois 2 receitas no plano Grátis\" and validated on the first 50 signups.",
    "Price watch added: flag R$ 19,90/mês vs Receitório (R$ 12,90/mês, rising Jan 1) as an explicit Day-30 check item. Do not cut price blindly before 50 real signups, but watch paywall_viewed to checkout_start and #63 fake-door clicks closely.",
  ],
};

const predictions: Predictions | undefined = {
  columns: ["Prediction", "Metric", "Expected", "Check"],
  rows: [
    ["Advertising the 7-day Pro trial on / and /planos + restoring Free cap to 5 recipes lifts landing-to-signup rate vs 2-recipe-only copy", "signup_complete / landing_view on real (non-QA) traffic", "At least 10% landing-to-signup (vs under 5% feared with unadvertised trial + 2-recipe cap, judgment)", "30 days after first organic traffic push (at least 200 real visitors)"],
    ["Adding subscription_cancelled + persistent user/cohort stitching enables full Day-1 to Day-8 trial-to-paid and churn measurement", "% of paid/cancelled users traceable from signup_complete in analytics", "100% of trial-to-paid and cancel events measurable", "14 days after analytics patch ships + first real signups"],
    ["First R$ 0 organic cohort (50+ real signups via /calculadora + referrals) reaches at least 40% first-price activation thanks to Wave 3c templates/onboarding", "first_price_reached / signup_complete within 24h", "At least 40% (judgment)", "21 days after traffic push begins"],
    ["At R$ 19,90/mês (R$ 149/ano) with Pix pass available, first 50–100 real signups produce at least 3% paid conversion; if under 2% with at least 40% activation, price/free-tier anchor (Receitório/Doce Lucro) is the blocker", "(subscription_active + pix_paid) / signup_complete (30-day cohort)", "At least 3% (judgment; ChartMogul B2B ref 3–5%)", "30 days after first 50 real signups"],
    ["Category search interest (\"precificação confeitaria\", BR) rises again in Feb–Apr 2027, as in 2026", "Google Trends weekly interest, Feb–Apr 2027 vs Dec 2026–Jan 2027 baseline", "Feb–Apr 2027 mean above the Dec–Jan mean (2026 Feb–Apr held 74% of that year's signal; 2023–2024 only 29–33%)", "30 Apr 2027 (re-pull on gnome-castle)"],
    ["Organic search is a slow channel: /calculadora gets few real visits from search in its first 60 days without creator/content pushes", "calculator_view sessions from search/organic (needs a referrer or UTM field)", "Fewer than the visits from creator/educator/referral channels (judgment; Trends: leading term non-zero in 9/53 weeks)", "60 days after first traffic push"],
    ["Framing /calculadora as \"planilha de precificação para confeitaria grátis\" raises calculator-to-signup conversion vs current copy", "signup_complete after calculator_view / calculator_view (real traffic)", "Direction positive (judgment; Trends related \"…grátis\" rising +50% on 5-y)", "30 days after the copy change and at least 100 real calculator_view sessions"],
  ],
  note: "All 7 rows added 2026-12-18 to the LucraCalda prediction log; all pending.",
};

const questions: Questions | undefined = {
  intro: "Raised as context questions for Money Maker; still unverified.",
  items: [
    { title: "Legal entity and support inbox", detail: "Does Tales have the corporate name / CPF / CNPJ and address ready to populate VITE_LEGAL_ENTITY_NAME, VITE_LEGAL_DOCUMENT and VITE_LEGAL_ADDRESS in prod, and is contato@lucracalda.com.br wired to a monitored inbox?" },
    { title: "Free cap decision", detail: "Was cutting Free from 5 to 2 recipes on Dec 17 (#124) a deliberate experiment by Tales, or can we restore 5 recipes (and surface the 7-day Pro trial on / and /planos)?" },
    { title: "Stale issue #49 and Pix E2E", detail: "Can #49 be closed as superseded by PRs #83–#85 and replaced with a P0 Pix E2E payment check alongside #27?" },
    { title: "/planos vs Designer spec", detail: "Does live /planos match Designer's approved benefits layout? (Not verified visually.)" },
    { title: "First traffic channel", detail: "Once #27 passes, what is the planned R$ 0 channel for the first 50–100 real confeiteiras?" },
  ],
};

const sources: Sources = {
  notVerified: "Authenticated dashboard, onboarding and checkout UX (no sign-up or test payment per rules); real Pix and MP card E2E completion; contato@lucracalda.com.br deliverability; Designer visual match on /planos; Receitório and Missô Play Store ratings/installs; Receitório's post-Jan-1-2027 prices; real user funnel conversion and churn (0 real users).",
  columns: ["Source", "Status", "Notes"],
  rows: [
    ["Live site (/, /planos, /calculadora, /termos, /privacidade, robots.txt, sitemap.xml, llms.txt)", { text: "Worked", tone: "success" }, "Opened 18 Dec 2026 via WebFetch/httpFetch"],
    ["GitHub TalesAugusto1/precifica-doces (read-only)", { text: "Worked", tone: "success" }, "main 278ad1dc, commits, open and closed issues, analytics/, billing/, legal/, routes/"],
    ["Supabase ycwapvdoazggjbmlshcy (public.analytics_events, table list)", { text: "Worked", tone: "success" }, "Read-only aggregate SQL, 1,349 rows / 1,067 sessions (QA/sweep traffic)"],
    ["WebSearch / WebFetch (new rivals)", { text: "Worked", tone: "success" }, "Surfaced Receitório (receitorio.app), Missô (misso.app), Doce Lucro Play Store"],
    ["Google Play Store reviews (scripts/play_reviews.py)", { text: "Worked", tone: "success" }, "210 reviews pulled 18 Dec 2026 (Lucro na Confeitaria 100, Doce Lucro 100, PediPedi 10); saved locally outside git"],
    ["Google Autocomplete (scripts/google_autocomplete.py)", { text: "Worked", tone: "success" }, "Confirmed \"app de precificação confeitaria grátis\" (18 Dec 2026)"],
    ["Google Trends", { text: "Worked (via gnome-castle)", tone: "success" }, "Pulled 18 Dec 2026 12:19–12:22 BRT; verified by Validator against CSVs. Group 3 12-m file missing. Relative values, not volume"],
    ["Reddit / Instagram / Facebook groups", "Not attempted", "Blocked or login-walled; not bypassed"],
    ["TubeAlfred", "Not attempted", "0 credits per brief"],
  ],
};

// ------------------------------------------------ layout (do not edit) ----

function MatrixBlock() {
  const [view, setView] = useState<string>(matrix.groups[0].label);
  const g = matrix.groups.find((x) => x.label === view) ?? matrix.groups[0];
  return (
    <>
      {matrix.groups.length > 1 ? <Segmented options={matrix.groups.map((x) => x.label)} value={view} onChange={setView} /> : null}
      <Table columns={g.columns} rows={g.rows} />
    </>
  );
}

function ScorecardBlock() {
  const [view, setView] = useState<string>("Overview");
  const s = scorecard.items;
  return (
    <>
      <Segmented options={["Overview", "Scenario R$/month", "Status and evidence"]} value={view} onChange={setView} />
      {view === "Overview" ? (
        <Table columns={["#", "Item", "Type", "Pain", "Lever", "Effort", "Confidence"]} rows={s.map((x) => [x.id, x.item, x.type, x.pain, x.lever, x.effort, x.confidence])} />
      ) : view === "Scenario R$/month" ? (
        <Table columns={["#", "Item", "Scenario R$/month impact (low / base / high)"]} rows={s.map((x) => [x.id, x.item, x.impact])} />
      ) : (
        <Table columns={["#", "Item", "Status / evidence"]} rows={s.map((x) => [x.id, x.item, x.status])} />
      )}
    </>
  );
}

export default function App() {
  const isA = meta.mode === "A";
  const toc: { label: string; id: string; depth?: number }[] = [
    { label: "Verdict and top actions", id: "verdict" },
    { label: "Persona", id: "persona" },
    ...(context ? [{ label: context.heading, id: "context" }] : []),
    { label: "Competitor feature matrix", id: "matrix" },
    { label: "Scored critiques and missing features", id: "scorecard" },
    { label: "Ranked top actions", id: "top5" },
    { label: isA ? "Cheapest demand test" : "Cheapest test", id: "test" },
    ...(trends ? [{ label: "Google Trends", id: "trends" }] : []),
    { label: "Self-critique", id: "critique" },
    ...(predictions ? [{ label: "Predictions logged", id: "predictions" }] : []),
    ...(questions ? [{ label: "Open questions", id: "questions" }] : []),
    { label: "Not verified and sources", id: "sources" },
  ];

  return (
    <Page title={meta.title} summary={meta.summary} width="column">
      <TableOfContents items={toc} />

      <Section heading="Verdict and top actions" id="verdict">
        <Callout lead={verdict.call} tone={verdict.call.startsWith("KILL") ? "danger" : verdict.call.startsWith("GO") && !verdict.call.startsWith("GO (") ? "success" : "warning"}>
          {verdict.statement}
        </Callout>
        <Steps steps={verdict.actions.map((a) => ({ title: a.title, detail: a.detail }))} />
        <Text>{"Mode " + meta.mode + " · " + meta.author + " · " + meta.date + ". Inputs: " + meta.inputs.join("; ") + "."}</Text>
      </Section>

      <Section heading="Persona" id="persona">
        <Text>{persona.summary}</Text>
        {persona.quotes.map((q) => (
          <Quote cite={q.cite}>{q.text}</Quote>
        ))}
        <Properties items={persona.facts} />
        <Section heading="Jobs to be done">
          <BulletList items={persona.jobs.map((j) => j.id + ": " + j.text)} />
        </Section>
        <Section heading="Top pains">
          <Table columns={persona.painsColumns} rows={persona.pains} />
        </Section>
      </Section>

      {context ? (
        <Section heading={context.heading} id="context">
          <Text>{context.intro}</Text>
          {context.groups.map((g) => (
            <Section heading={g.heading}>
              {g.columns && g.rows ? <Table columns={g.columns} rows={g.rows} /> : null}
              {g.bullets ? <BulletList items={g.bullets} /> : null}
              {g.intro ? <Text>{g.intro}</Text> : null}
            </Section>
          ))}
        </Section>
      ) : null}

      <Section heading="Competitor feature matrix" id="matrix">
        <MatrixBlock />
        <Text>{matrix.intro}</Text>
        {matrix.notes.map((n) => (
          <Text>{n}</Text>
        ))}
        <BulletList items={matrix.takeaways} />
      </Section>

      <Section heading="Scored critiques and missing features" id="scorecard" caption="Scenario estimates, not forecasts. Inputs are labeled analytics, source or judgment.">
        <ScorecardBlock />
        <Text>{scorecard.intro}</Text>
        <BulletList items={scorecard.inputs} />
        {scorecard.note ? <Text>{scorecard.note}</Text> : null}
      </Section>

      <Section heading="Ranked top actions" id="top5">
        <Table columns={top5.columns} rows={top5.rows} />
        <Section heading="Deliberately left out">
          <Rows rows={leftOut.map((l) => ({ title: l.item, detail: l.reason }))} />
        </Section>
      </Section>

      <Section heading={isA ? "Cheapest demand test" : "Cheapest test"} id="test">
        <Properties items={[{ label: "Test", value: test.name }, ...test.lines]} />
        {test.promise ? <Quote cite="The one promise (pt-BR)">{test.promise}</Quote> : null}
        <Section heading="Decision thresholds (set before running)">
          <Table columns={["Outcome", "Threshold"]} rows={test.thresholds.map((t) => [t.tone ? { text: t.label, tone: t.tone } : t.label, t.rule])} />
        </Section>
      </Section>

      {trends ? (
        <Section heading="Google Trends" id="trends">
          {trends.charts.map((c) => (
            <Section heading="Weekly interest, group 1" caption={c.caption}>
              <LineChart
                ceiling={c.ceiling}
                floor={0}
                points={c.labels.map((l, i) => ({ label: l, value: c.series[0][i] }))}
                labels={[c.seriesLabels[0]]}
                lines={c.seriesLabels.slice(1).map((name, k) => ({ label: name, values: c.series[k + 1] }))}
              />
            </Section>
          ))}
          <Table columns={trends.columns} rows={trends.rows} />
          <Text>{trends.intro}</Text>
          {trends.related && trends.relatedColumns ? (
            <Section heading="Related queries, group 1">
              <Table columns={trends.relatedColumns} rows={trends.related} />
            </Section>
          ) : null}
          {trends.notes.map((n) => (
            <Text>{n}</Text>
          ))}
          <Section heading={trends.changesHeading}>
            <NumberedList items={trends.changes} />
          </Section>
        </Section>
      ) : null}

      <Section heading="Self-critique" id="critique">
        {critique.questions.map((q) => (
          <Section heading={q.q}>
            <BulletList items={q.points} />
          </Section>
        ))}
        <Section heading="What changed after self-critique">
          <NumberedList items={critique.rewrite} />
        </Section>
      </Section>

      {predictions ? (
        <Section heading="Predictions logged" id="predictions">
          <Table columns={predictions.columns} rows={predictions.rows} />
          {predictions.note ? <Text>{predictions.note}</Text> : null}
        </Section>
      ) : null}

      {questions ? (
        <Section heading="Open questions" id="questions">
          <Rows rows={questions.items.map((q, i) => ({ lead: String(i + 1), title: q.title, detail: q.detail }))} />
          {questions.intro ? <Text>{questions.intro}</Text> : null}
        </Section>
      ) : null}

      <Section heading="Not verified and sources" id="sources">
        <Table columns={sources.columns} rows={sources.rows} />
        <Text>{"Not verified: " + sources.notVerified}</Text>
      </Section>
    </Page>
  );
}
