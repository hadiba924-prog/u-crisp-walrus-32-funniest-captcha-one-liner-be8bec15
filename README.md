# Funniest CAPTCHA One-Liner

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/hadiba924-prog/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/hadiba924-prog/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on make.fun.

## The one-liner

The entry is a single line spoken by a CAPTCHA to the human trying to prove they're not a robot:

> "I'm sorry, but your mouse moved in a perfectly straight line. Humans wobble. Please wobble — convincingly."

The joke turns the CAPTCHA's own suspicion back on the user: the most robotic thing about us is how hard we try to look human, and the machine is the one grading our wobble.

## How to run

Requires Node.js 22.

```bash
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the one-liner output to the directory set by `MAKEFUN_OUTPUT_DIR`.

## Why it works

The line lands because it is specific, not generic: a straight mouse path is exactly the kind of tell a real bot detector looks for, and asking a human to "wobble — convincingly" makes the absurdity land in one breath.
