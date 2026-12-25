# The Funniest One-Line Excuse Your Toaster Gave for Burning Your Toast

Entry for the make.fun bounty
[Toaster excuse bounty](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076).

![Bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076.svg)
![Rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076/masaji129980-crypto/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076-entry/rank.svg)
![Reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076/masaji129980-crypto/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076-entry/reward.svg)

## The entry

A tiny Node program (`main.ts`, no dependencies) that writes one line to
`/output/entry.txt`: a guilty toaster's excuse for burning its owner's toast
black. The line is written in the toaster's own first-person voice, with one
concrete, petty grudge — the browning dial left on seven, and a crumb tray
the owner never empties —
and the punchline lands in the back half, where the toaster finally owns up
to doing exactly what it was trained to do: cremating the toast.

> You left my dial on seven and never emptied my crumb tray, so this morning I did what you trained me to do: I cremated your toast.

## How it runs

```
node main.ts
```

It creates `/output/` if needed and writes the single line (130 characters)
to `/output/entry.txt`. The line is one line of English, 160 characters or
fewer, with no quotation marks around it and no explanation after it, exactly
as the bounty requires.
