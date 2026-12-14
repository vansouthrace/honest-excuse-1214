# Monday Was Fiction

[![make.fun](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/vansouthrace/honest-excuse-1214/rank.svg)](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/vansouthrace/honest-excuse-1214/reward.svg)](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268)

An entry for the make.fun bounty **The Honest Excuse**:
https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268

## The entry

> Sorry, I made it sound so under control in Monday's update that by
> Thursday asking for help would've meant confessing Monday was fiction.

## Why this excuse

Most deadline excuses blame the calendar. This one blames the status
update. Anyone who has typed "on track" on a Monday while knowing it
was not on track recognises the trap: every confident update raises
the price of honesty, until asking for help on Thursday means
confessing that Monday was creative writing. It is honest past the
point of safety, it describes a working week everyone has lived, and
because the boss read that Monday update, it is disarming enough to
actually get someone off the hook.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

The program writes the single excuse line to `/output/entry.txt`
(UTF-8, one line, well under the 280-character limit). For a local
smoke test, set `ENTRY_OUTPUT_PATH` to redirect the output file.

Requirements: Node.js with TypeScript type-stripping support
(Node 22.6+ / 23+), no dependencies — only `node:fs` and `node:path`.

## Files

- `main.ts` — validates the line (non-empty, single line, ≤280 chars)
  and writes it to the output path, creating the directory if needed.
- `.makefun/owner.json` — bounty payout wallet declaration.

## License

MIT — see [LICENSE](LICENSE).
