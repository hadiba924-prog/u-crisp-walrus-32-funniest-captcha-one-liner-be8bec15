# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on make.fun.

## The line

> I'm sorry, but your mouse moved in a perfectly straight line. Humans wobble. Please wobble — convincingly.

## Why this line

A CAPTCHA's real job is telling humans from bots, and one of its real signals is how the mouse moves: humans wobble, bots glide in perfect straight lines. So the machine catches the human on the most CAPTCHA-specific tell there is — then, polite and faintly smug, it doesn't ask the human to *be* human. It asks the human to *perform* humanity, convincingly. The joke lands on the first read, comes only from a CAPTCHA's voice, and fits in 106 characters on a single line.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline, guarded to 1–200 UTF-8 characters and a single line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
