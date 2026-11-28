# DataNusa — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Flowjack94/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Flowjack94/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entry for the [make.fun](https://make.fun) bounty [best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

DataNusa is an original, working national statistics site for Indonesia: a dashboard of
eight key figures for 2024, six-year trend charts (GDP, inflation, poverty, unemployment),
a sortable and searchable table of the 15 largest provinces with CSV download, sector
shares, UMP 2025, and a prices explainer. Every figure is quoted from Badan Pusat
Statistik (BPS) with its source and year on the page. The site is pure static files under
`app/` — no network request, no framework, no build step — and works on desktop and phone.

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` into
`MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` with `buildDossier`
from `vendor/makefun-frontend.ts`. Run locally with `node serve.ts`, then
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
