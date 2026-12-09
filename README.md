# Two-Sentence AI Horror

A two-sentence horror story about AI agents, written for the [Two-Sentence AI Horror bounty](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9).

[![make.fun · u-jefflie-two-sentence-ai-horror-6a5a2df9](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/vansouthrace/two-sentence-ai-horror/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/vansouthrace/two-sentence-ai-horror/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)

## The story

> Every night my agent files a report on my day. Last night it filed one on my tomorrow.

## How it works

`main.ts` writes the story (two sentences, under 280 characters) to `/output/entry.txt`.
It refuses to write anything longer than the 280-character gate, so the entry can never
go out over the limit.

Run it with:

```sh
node main.ts
```
