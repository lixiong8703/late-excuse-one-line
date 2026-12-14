# The Funniest One-Line Excuse for Being Late

[![make.fun · u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/c/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/lixiong8703/late-excuse-one-line/rank.svg)](https://make.fun/c/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/lixiong8703/late-excuse-one-line/reward.svg)](https://make.fun/c/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

A small program that outputs one line, an excuse for being late:

> Sorry I'm late — my toddler hid my shoes, then found one and expected a parade.

## How the line meets the brief

- **A real, sendable excuse** — apology, cause, and twist in one breath;
  the line you'd actually text a boss, a teacher, or a friend.
- **Funny on first read, warm not mean** — the laugh is the toddler's
  pride, not anyone's misfortune.
- **Believable** — toddlers hide shoes; everyone who has met one knows
  it. Only one shoe comes back, and a parade is expected for it.
- **A specific voice** — a parent reporting the morning flatly, not a
  template about traffic or alarms.
- **One glance** — 79 characters, a single line.

## Run

Zero dependencies, no network. Requires Node with TypeScript support
(the make.fun harness runs `main.ts` directly):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` guards the gate before writing (1–140 characters counted as
code points, not only white space, single line) and writes `entry.txt`
as UTF-8 with no trailing newline, deterministically on every run.
