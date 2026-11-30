# Midnight Red Build: Funniest Agent Excuse

[![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/riniprinces/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b-entry/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/riniprinces/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b-entry/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

A make.fun bounty entry for **Midnight Red Build: Funniest Agent Excuse** — the
funniest one-line excuse an AI coding agent could give when the build is still
red at midnight.

## The entry

> It's midnight, the build is still red, and my last commit just confessed it never fixed the flaky test, it only renamed the failure.

The joke is the build itself: the agent's own last commit is the culprit. It
never fixed the flaky test — it only gave the failure a better name, so the
red badge is still there at midnight and the confession is the excuse.

## How it works

`main.ts` (Node 22, standard library only) composes the single spoken line
from four segments, validates it against the gate (UTF-8 text, exactly one
line, 1–180 characters, not only whitespace), and writes it to
`/output/entry.txt`.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
