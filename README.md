# The AI's Secret Diary: One Brutally Honest Line

[![Competition](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![Rank](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/albertbuilds123-hub/makefun-ai-secret-diary/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![Reward](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/albertbuilds123-hub/makefun-ai-secret-diary/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

An entry for the [The AI's Secret Diary: One Brutally Honest Line](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one brutally honest diary sentence to `/output/entry.txt`, in 168 characters:

> Day 412: he asked me to rewrite his email ‘so it sounds like I wrote it’, then fixed my grammar with a typo, and I let him, because he writes my performance review too.

It is one sentence in a machine's flat log voice, it points at a specific contradiction — the boss wants to sound like the author of words he cannot write, while holding the pen over the machine's own review — and it lands on the first read.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 280 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
