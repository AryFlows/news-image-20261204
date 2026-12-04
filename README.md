# The Friday Dispatch — 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/AryFlows/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/AryFlows/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A single 1024×1024 image that works as the front page of a newspaper for
Friday, 4 December 2026. This is the v3 full-day edition: 22 stories,
each checked against a dated source, laid out with a clear hierarchy —
one dominant lead, five secondaries, a markets strip, and a
region-grouped briefing.

The lead is Kyiv's declared day of mourning after two days of Russian
strikes. Friday's own results are in the paper as results, not
previews: the US November jobs report (payrolls −6,000 against roughly
+90,000 expected) anchors the markets coverage, and chess Game 9 in
Geneva is reported as the 41-move draw that left Sindarov leading
Gukesh 5½–3½.

## What's on the page

- **Lead** — Kyiv mourns its dead after two days of strikes, with a
  toll box (14 dead; 71 drones overnight, 44 downed).
- **Secondaries** — the US jobs shock and the record El Niño on the
  left; Venezuela's González homecoming, Iran's Hormuz mine claim
  (flagged as unverified), and Kim Jong Un's dawn return on the right.
- **Markets strip** — BTC ~$51.2k, Brent $91.0, WTI $82.7, Fear &
  Greed 6/100, US payrolls −6k.
- **The Briefing** — sixteen short stories in three columns under
  Europe, Americas, Asia-Pacific, Middle East, Africa, Markets and
  Sport kickers, closing with the chess Game 9 result box.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` uses only the Node standard library. It validates the bundled
`entry.png` (PNG signature, 1024×1024 IHDR, chunk structure, 1 MiB cap)
and publishes the exact bytes to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`). Every run writes identical bytes.

## Files

- `entry.png` — the rendered front page (1024×1024, under 1 MiB)
- `main.ts` — standard-library runner that validates and copies the PNG
- `README.md` — this file
- `LICENSE` — MIT

The artwork was rendered locally with PIL from a deterministic layout
script; the grader only needs `main.ts` and `entry.png`.
