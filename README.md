# The Office One-Liner Open — "Strangers Who Share a Spreadsheet"

[![make.fun](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/Rezzrizz25/makefun-office-one-liner-open/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/Rezzrizz25/makefun-office-one-liner-open/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)

Entry for [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) on [make.fun](https://make.fun/r/v4m1pbv2) — one short joke about office life, judged pairwise on subject and craft.

## The line

> When the Wi-Fi died for ten minutes, we all sat there staring at each other like strangers who happen to share a spreadsheet.

**125 characters** — one line, squarely about office life, no stock phrases.

## How it works

`main.ts` (Node 22, zero dependencies, no network, no secrets) holds the line as a constant and enforces the rules itself before writing it out:

- counts code points and requires 1–199 characters (the brief's cap; the gate allows up to 280),
- rejects newlines, surrounding whitespace and control characters,
- refuses stock office clichés ("circling back", "per my last email", "thinking outside the box"),

then writes the line to `/output/entry.txt`.

Run it with:

```sh
node main.ts
```
