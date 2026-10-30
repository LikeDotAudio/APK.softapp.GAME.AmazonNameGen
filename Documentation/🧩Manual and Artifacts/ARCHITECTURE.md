# Architecture — Name Generator

One file, `index.html`.

## Using it

Press *Short* (3–5 letters), *Medium* (6–9) or *Long* (10–15). The reels spin and settle left to right on a new pronounceable name; it is added to the top of the history table (#, Name, Type, Letters).

## Inside

| Piece | Where | What |
| --- | --- | --- |
| Names | `syllable()`, `generateName(min, max, allowHyphen)` | Onset + vowel core (82 %) + coda (45 %), joined until `min`, cut to `max`, upper-cased; a Long name may take a hyphen (45 %), never in the first two or last place. |
| Reels | `buildMachine()`, `makeReelLetters()`, `fillStrip()`, `spinSlot()`, `placeStatic()` | 15 strips; each active reel is its letter plus two decoys from `ALPHABET`, repeated `REPEAT` 8 times, slid by a CSS transition; each stops 180 ms after the last. |
| Flow | `spin()` (async) | Generates, spins, then `addHistory()`. |
