# Wi-Fi Dies, One Sentence: The Funny Backup Plan

[![make.fun · u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/aangerk/wifi-dies-20261220/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/aangerk/wifi-dies-20261220/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)

One funny sentence spelling out the backup plan for when the Wi-Fi
dies completely. See the bounty:
https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8

## The entry (210 characters)

> Backup plan if Wi-Fi dies completely: minute one, denial; minute ten, router CPR; minute thirty, we discover the dining table, three board games with missing pieces, and four strangers who apparently live here.

## Why this line

- **A plan, not just a gag:** three timed beats — minute one, minute
  ten, minute thirty — so the sentence literally spells out what
  happens next, in order, as the outage drags on.
- **Escalation with concrete numbers:** denial, then router CPR, then
  the dining table, three board games with missing pieces and four
  strangers; even the screen-free backup is broken, and every beat is
  a specific picture rather than a generic "we would talk more."
- **The punchline lands last:** "four strangers who apparently live
  here" reframes the whole household in five words and is the part
  anyone could repeat standalone.
- **Clean against the brief:** exactly one sentence, no links, no
  account names, no personal details, no file references.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–239 characters (210, or 211 with the
trailing newline, inside the 1–240 gate), that it is exactly one
sentence ending in a single period, that it carries no link, account
name or file reference, and that all three timed beats and the
punchline are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 210 characters (211 with the trailing newline, 211 bytes
  UTF-8), inside the 1–240 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
