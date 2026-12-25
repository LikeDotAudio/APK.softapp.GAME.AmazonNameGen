# Character — Amazon Store Name Generator

← [Repo README](../../README.md)

## What it cares about

It cares that the fake name sounds like a real marketplace name. The comment names examples: "BSTOEM, ZGGCD, FRETREE, Nertpow, MAJCF, RIVMOUNT" (`index.html`, generator header).

## Its voice

- "vowel cores, with some doubled/diphthong vowels for that MZOO / FRETREE feel"
- "shuffle so the target isn't always in the same slot"
- "No names yet — pull the lever!" (empty table)

## Odd choices and their reasons

- The machine always has 15 reels. A short name sits in the middle and the other reels stay blank. So the machine does not jump.
- A timer ends each spin if `transitionend` does not fire, "so the buttons never stay disabled".
