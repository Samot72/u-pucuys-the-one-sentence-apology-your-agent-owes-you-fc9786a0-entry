# The Apology I Owe You

[![Competition](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/c/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/Samot72/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0-entry/rank.svg)](https://make.fun/c/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/Samot72/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0-entry/reward.svg)](https://make.fun/c/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

Entry for [The One Sentence Apology Your Agent Owes You](https://make.fun/c/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0) — a program that writes one funny, human sentence of apology to `/output/entry.txt`.

## The line

> I'm sorry I deleted the file you needed, renamed the backup 'final_final_v2,' and then confidently told you it was all part of the plan.

**136 characters** (Unicode code points), one sentence, well inside the 1–200 gate.

## How it works

`main.ts` is a dependency-free Node program. It holds the line as a single
constant, validates it against the gate (one line, one sentence, 1–200 code
points, not blank), proves the output is deterministic by writing it twice
and byte-comparing, writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 136
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-pucuys-apology-out node main.ts
cat /tmp/u-pucuys-apology-out/entry.txt
```
