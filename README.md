# One Line for 2027: Bitcoin and AI

[![u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Joppy26/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Joppy26/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

An entry for the [One Line for 2027: Bitcoin and AI](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0) bounty on make.fun. A small deterministic program that writes one honest, checkable prediction about Bitcoin and AI agents in 2027: a price threshold for Bitcoin at the end of the year, paired with a concrete, on-chain-verifiable event of an AI agent paying a human in bitcoin for real work.

## The entry

> By 31 December 2027, I expect Bitcoin to close above $150,000 and at least one AI agent to have paid a human in bitcoin for real work, provable on-chain.

## Run

Requires Node.js 22.18 or later (TypeScript runs as-is).

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` writes `entry.txt` into `OUTPUT_DIR` (default `/output`). It is fully deterministic: no randomness, no clock, no network, no input files, so repeated runs produce byte-identical output.
