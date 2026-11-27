# DealSleuth — Black Friday 2026 Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Humaedi95/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Humaedi95/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: **41 real deals** across 9 categories and 6 stores, each with its product, store, link to the store, sale price, usual price, discount and check time — plus an honest verdict on whether it is really a deal.

Every price was checked on **27 Nov 2026** at the store named on its card, or in the deals roundup named as its source. Discounts are computed from the two prices shown. Verdicts: **NEW LOW** (lowest price seen this year), **STRONG DEAL** (a real saving), **ROUTINE SALE** (a fair price, not a record low) and **WEAK DEAL** (a small cut — waiting usually pays).

Search and filter by category, store, minimum discount and verdict; sort by biggest saving, biggest discount, or price. The whole site is static files under `app/` — no build step, no network requests — and works in desktop Chrome and on a phone.

Run it: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, then open `out/app/index.html` from any static server.
