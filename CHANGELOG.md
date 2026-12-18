# Changelog

## 2.2.0 - 2026-12-18

Validator refocused on product scope: context, persona, usability and profit, not technical issues (Tales, 18 Dec 2026).

Added
- SKILL.md rule 8: scope rule. In scope: market and context fit, persona, demand and willingness to pay, pricing and packaging, competitors, usability from the persona's side, the funnel as product questions, feature profitability as R$/month scenarios, growth channels. Out of scope: bugs, code quality, E2E or payment tests, env vars and config, analytics instrumentation and plumbing, rate limits, infra and performance, security. Technical items noticed in passing go one line each under "Handed to Dev/QA", never scored or ranked. Legal or compliance items count only as usability or trust problems the persona sees.
- "Handed to Dev/QA" (optional) in templates/report-after-build.md, templates/report-before-build.md and templates/feature-scorecard.md, and as the optional handedToDevQa constant in templates/report-page.canvas.tsx, shown under "Deliberately left out" inside section 6.

Changed
- Mode B "context audit" renamed "Product context and usability" review in SKILL.md, README.md, templates/report-after-build.md, templates/report-page.md and the Page template's section heading: what the product promises, the persona's path, friction points, pricing and plan presentation, funnel state. Removed the audit rows for known bugs and SEO/analytics basics.
- Ranking and priority rules no longer put compliance, legal or technical risks first; trust or usability problems the persona would notice go first.
- rubric.md: scope note; build cost is rough effort for payback only.
- Page template example data (LucraCalda, 18 Dec): the real-money E2E tests, legal env vars, analytics patch and #145 rate limit/hygiene items moved from the verdict actions, scorecard and ranked top actions into handedToDevQa; the analytics instrumentation group reduced to the funnel baseline; the missing seller identity kept only as a trust problem the persona sees.

Unchanged
- examples/lucracalda/: historical record of the 10 Dec 2026 review, left as written.

## 2.1.0 - 2026-12-18

Page deliverable and direct delivery to Tales.

Added
- templates/report-page.canvas.tsx: fixed Page template for full reviews, with typed data constants and a fixed layout and section order. Built from the LucraCalda production review of 18 Dec 2026. Mode A variant: context section optional (demand and WTP), GO / ADJUST / KILL verdict and demand test.
- templates/report-page.md: how to use the template and its fixed section order.

Changed
- SKILL.md rule 4 and section 11: full reviews (Modes A and B) are published as a Page from the template (copy the source, replace only the data, never freehand), and the markdown report stays the source record. Validator sends Tales the .md report as an attachment plus the Page link; Money Maker gets the same link and path as an FYI. This exception covers Validator's reports only. Mode C stays a short text answer.
- README.md output contract updated the same way.
- templates/report-before-build.md and templates/report-after-build.md: Delivery section added.

## 2.0.0 - 2026-12-18

Validator upgraded from a single niche-scoring rubric to a full product-validation playbook.

Added
- SKILL.md: skill product-validation-playbook with Mode A (before build), Mode B (after build), Mode C (feature check), mandatory persona step, competitor matrix, unit economics per feature, deeper-version self-critique, source playbook and prediction log.
- rubric.md: rubric v2 with 7 criteria (/35): demand, willingness to pay, competition on the product's own wedge, reachability, build cost/reuse, persona fit, unit economics. Keeps v1 ground rules, ranking rules and demand-test template; adds caps.
- templates/: persona, competitor-matrix, feature-scorecard, report-before-build, report-after-build, prediction-log.
- scripts/: play_reviews.py, google_autocomplete.py, google_trends.py, setup-gnome-castle.ps1, requirements.txt.
- examples/lucracalda/: condensed real worked example (persona, matrix, scorecard, review, prediction-log seeds).

Changed
- Competition is scored on the product's own wedge instead of the fixed LucraCalda wedge (kept as an example).
- Every recommendation must name persona pain, funnel lever, effort, R$/month math, confidence and dated evidence.

## 1.0.0 - 2026-12-06 (before this repo)

- Niche-scoring rubric v1 (5 criteria, /25), written for Opportunity Scout; worked examples: ateliês, marmiteiras, decoradoras.
