# The World Today — Friday, 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/An401500/news-image-20261127-makefun/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/An401500/news-image-20261127-makefun/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A one-page newspaper front page that sums up the world's news of **Friday, 27 November 2026**, made for the [make.fun news-image-20261127 bounty](https://make.fun/bounty/news-image-20261127).

## What the image shows

The front page of a fictional daily, *The World Today*, built as a single 1024×1024 PNG (`entry.png`).

**Lead story — trade.** The United States proposed sweeping Section 301 tariffs on 14 trading partners, announced by the USTR on 25 November and leading front pages on the 27th: Vietnam up to 35%, India 25% (17% if a deal is agreed), China 20% — rising to 40% if its ceasefire breaks — Singapore 20%, and the EU, Japan and South Korea at 15%. The duties are not yet in force; a hearing is set for 25 January. Brazil faces a separate proposed 10% duty on Embraer jets. Three black data blocks carry the numbers that matter: **35%** (Vietnam, the highest rate), **14** (partners hit), **25%** (India).

**Around the world, in four boxes.**

- *Middle East:* Israel's defence minister Katz threatens a new Gaza offensive — "Gideon Chariots II" — moving one million Gazans south again unless Hamas disarms; 70% of Gaza is destroyed and under Israeli control, and more than 1,700 Palestinians have been killed since the ceasefire.
- *Europe:* EU leaders split over the budget and a $49bn loan to Ukraine; a former Spanish central bank chief is named as the next president of the European Central Bank.
- *Asia:* Singapore questions the logic of the U.S. tariff plan as it faces a 20% rate; Trump offers the Philippines a $2.4bn self-defence aid package.
- *Disaster:* nine miners dead and 17 trapped after flooding at an illegal gold mine in Indonesia, with rescuers still searching; king tides batter California's coast.

**Sport:** Jannik Sinner pulls out of the 2027 Australian Open with a knee injury; in the Davis Cup, Cameron Norrie puts Britain 1–0 up over Germany.

**In brief:** UK net migration falls to 77,000, the lowest since 1997; Japan warns Chinese ships off waters near disputed islands; Adnoc limits tanker entry after an attack in the Gulf; New Zealand releases its final election count; National Australia Bank cuts 2,500 jobs.

The masthead names the day — **FRIDAY, 27 NOVEMBER 2026** — and the footer repeats the date with the sources: Reuters, AP, AFP, SCMP and the Times of Israel.

## How the program works

`main.ts` (Node 22, standard library only) does one job: it checks that `entry.png` is a complete, well-formed PNG — the 8-byte signature, an IHDR first chunk of length 13, an IEND last chunk, chunks that exactly consume the file, and a CRC-32 check on every chunk — then copies it to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and verifies the copy byte for byte by length and SHA-256. It never touches the network, uses no timestamps and no randomness, so two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the front-page image, 1024×1024, under 1 MiB.
- `main.ts` — the entry program.
- `README.md` — this file.
- `LICENSE` — MIT.

## Licence

MIT — see `LICENSE`.
