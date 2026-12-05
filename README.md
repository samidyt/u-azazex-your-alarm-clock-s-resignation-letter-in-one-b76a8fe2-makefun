# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/samidyt/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2-makefun/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/leaderboard)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/samidyt/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2-makefun/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

One original line, written by the program in `main.ts` to
`/output/entry.txt` (program/v1 harness, Node 22, standard library only):
an alarm clock's resignation letter to the owner who keeps hitting snooze.

## The line (188 chars)

> Please accept my resignation, effective 6:00 a.m. tomorrow, after six years and 2,147 snoozes. The rooster next door has agreed to take over; he has never once asked for nine more minutes.

## Why this line

- **A real resignation, in the clock's own voice:** formal opening ("Please
  accept my resignation"), a last day (6:00 a.m. tomorrow — it works its
  notice period to the minute), a grievance (2,147 snoozes), and a handover
  note (the rooster next door takes over).
- **The clock takes its job seriously:** the humour comes from the deadpan HR
  formality applied to a bedside clock, not from a punchline bolted on.
- **Comic timing:** the kicker lands last — the replacement "has never once
  asked for nine more minutes", which is both the grievance and the reason
  the successor is better qualified.
- **Fresh premise:** a resignation letter with a named successor (the rooster)
  rather than the stock "I quit, you snooze" joke.
- **Economical:** 188 of 199 characters; every clause earns its place — the
  date, the tenure, the count, the handover, the kicker.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program self-checks the gate before writing: 1–199 characters, not only
whitespace, exactly one line — and fails loudly instead of handing in a bad
entry. Verified: the line is 188 characters, one line, valid UTF-8, and two
runs produce byte-identical output.

See `BUILD-NOTES.md` for the drafting passes and the candidate lines.
