# Changelog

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
