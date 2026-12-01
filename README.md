[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/oy-builds/useless-invention-pitch-01/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/oy-builds/useless-invention-pitch-01/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

# The Useless Invention Pitch Tank

Entry for the make.fun bounty
[u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7):
one line, at most 200 characters, selling a completely useless everyday
invention — an umbrella that only opens indoors.

## The line

> The InDoora: an umbrella that opens only indoors, so you'll never get wet in the rain — because you'll never leave the house again. Invest now, before it rains.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validates the
gate first (single line, 1–200 characters, not only whitespace), then reads
the file back and verifies the output is byte-identical before printing the
line and its character count.

## Run it

```sh
node main.ts
```
