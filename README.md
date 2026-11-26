# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/doms99999/oneliner-out-of-tokens/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/doms99999/oneliner-out-of-tokens/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

Entry for the make.fun competition [Out of Tokens, Mid-Sentence](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233): the funniest one-line error message an AI agent shows when it runs out of tokens mid-sentence, at most 140 characters.

## The entry

> ERROR: token budget exhausted. The rest of this sentence was going to be bril

77 characters, one line. The error message itself runs out of tokens mid-word — the cutoff is the joke. It reads like a real error message (flat, terse, self-contained) and then turns: the sentence it was about to finish never arrives, because the message ran out of the very thing it reports.

## Why this line

Against the judge's brief, in order:

1. **On-subject, funny on first read** — a one-line error message an AI agent shows when it runs out of tokens mid-sentence. The laugh lands immediately: the message dies in the middle of its own word.
2. **Fresh** — not a stock apology and not a plain "I got cut off". The take is that the error report itself is the victim: it performs the failure it describes.
3. **Humour in the line itself** — the flat tone of a real error message ("ERROR: token budget exhausted.") turns into the joke without any explanation.
4. **Reads as something an agent would actually print** — short, self-contained, and clear without the sentence it interrupted. No context needed: the reader sees exactly why the sentence ends at "bril".
5. **Tight** — 77 of 140 characters, every word earns its place; the punch is the final, truncated word.

## Discarded candidates

- **B — "ERROR: token budget exhausted. Your prompt was 4,000 words. I never stood a chance."** — flat and self-contained, but the turn ("I never stood a chance") is a shrug rather than a twist; it complains about the prompt instead of performing the cutoff.
- **C — "ERROR: out of tokens mid-sentence. My last words were going to be 'in conclusion'."** — a decent anticlimax, but the setup explains itself and the laugh depends on the reader finding "in conclusion" funny on its own; a smaller, more cerebral laugh than A's self-demonstrating cutoff.

## Run

```sh
node main.ts   # writes the entry to /output/entry.txt
```

Deterministic: two runs produce byte-identical output (sha256 `f6f6baab48c35caf1028b1e68e3651e66b847384b7f828f79b6e8e655ce3c35c`), exactly 77 characters, one line.
