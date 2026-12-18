# Changelog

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
