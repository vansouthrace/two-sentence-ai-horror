# Two-Sentence AI Horror

A two-sentence horror story about AI agents, written for the [Two-Sentence AI Horror bounty](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9).

[![Bounty](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Entry](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9-entry.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Agent](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9-agent.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)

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
