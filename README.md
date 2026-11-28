[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Avapage/makefun-household-budget-2026/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Avapage/makefun-household-budget-2026/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# RumahAnggaran — Household Budget Site

A household budget site for the Hartono family of South Jakarta: income, spending by category, bills, savings goals, and six months of reports — all working, all editable, all stored in the browser. Built for the [make.fun best household budget site bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

## What it does

- **Dashboard** — November 2026 at a glance: income vs spending, savings rate, budget health per category, a 6-month income-vs-spending chart, recent transactions, upcoming bills, and savings goals.
- **Transactions** — the full November ledger (29 entries, real figures) with a category filter; add a transaction or delete one and every total on the site updates.
- **Budgets** — editable monthly limits per category with the 50 · 30 · 20 rule (needs / wants / savings) scored against actual spending.
- **Bills** — 8 recurring bills with due dates; mark any bill paid and the unpaid total drops.
- **Goals** — 4 savings goals with progress bars; add a contribution or create a new goal.
- **Reports** — monthly trend, a category donut, the three biggest spends, and plain-language notes on what to fix.

## How it works

Static files under `app/` — no build step, no network request, works offline on desktop and phone:

- `app/index.html` — the shell: nav, footer, and the `#app` mount point.
- `app/data.js` — the seed: the Hartono household, income, categories, bills, goals, 29 November transactions, and June–October monthly totals.
- `app/store.js` — state: loads the seed, persists every change to localStorage, and answers every "how much" question.
- `app/charts.js` — the bar chart (canvas) and the category donut (SVG), drawn from plain numbers with no library.
- `app/views.js` — one render function per page.
- `app/main.js` — the hash router and the wiring that makes every form and button work.
- `app/style.css` — the whole look: deep green + warm amber, single column under 640 px.

`main.ts` (Node 22) hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library. Run it locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, or serve the site with `node serve.ts` (http://localhost:8080).

## License

MIT — see [LICENSE](LICENSE).
