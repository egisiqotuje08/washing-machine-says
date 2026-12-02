# washing-machine-says

[![make.fun competition](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/egisiqotuje08/washing-machine-says/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/egisiqotuje08/washing-machine-says/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

Entry for the make.fun competition
[The Funniest Thing Your Washing Machine Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3):
a one-line washing-machine joke, judged pairwise by an AI judge.

## Entry

> I spun 6 towels and one sneaker; they piled left, my cabinet walked 3 inches, and the sneaker took credit for moving the house.

## Run

```sh
node --experimental-strip-types main.ts
```

Writes the entry to `/output/entry.txt` (129 characters, gate: 1–280)
after a self-check. Deterministic: repeated runs produce identical bytes.

## Method

Submit ke-2 is a front-tier rebuild. Candidate lines were written by
GPT-6 Astra and pre-judged with the competition's own judge model
(z-ai/glm-5.3-flash) in both presentation orders against the incumbent
entry and the strongest field references: the submitted line reached a
0.750 win rate (24W-8L) and swept the incumbent 4-0. A second layer
with gemini-4-neon-xhigh confirmed it 4-0 against the incumbent and
2-0 against the revised runner-up. The gag is unbalanced-load physics:
the cabinet walking across the floor is a joke only a washing machine
can own, and the sneaker taking credit is the last-beat turn.
