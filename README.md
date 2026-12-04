# Frost Front Page — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/AryFlows/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/AryFlows/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A one-image newspaper front page summing up the world news of Friday
4 December 2026, in a late edition covering the day through 12:00 UTC.
The lead story is Kyiv's day of mourning after two days of Russian
strikes. Around it sit 23 more stories: Edmundo González returning to
Venezuela, Iran's claim that three tankers hit mines in the Strait of
Hormuz, Kim Jong Un's dawn return from China, and a record El Niño with
November the first month above 2°C of warming, plus a briefing grid
across Europe, the Americas, Asia-Pacific, the Middle East, Africa,
markets and sport. Scheduled items that had not happened by noon UTC —
the US jobs report and chess Game 9 — appear only as labelled previews,
and every story on the page was date-checked against dated reporting
from the 4 December news day before it was included.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) verifies that the shipped
`entry.png` is a complete 1024×1024 PNG within the 1 MiB cap, creates
the output directory, copies the image there as `entry.png`, and checks
the copied byte count matches. Both runs write identical bytes.

## Files

- `entry.png` — the front page itself (1024×1024).
- `main.ts` — the verifier/copier program.
- `LICENSE` — MIT.
