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

## The manifest's `topic`

`display.json` keeps `topic: APK.audio/Gui/Display/AmazonNameGen`. In the shell's grammar
`APK.audio/Gui/Display/<id>` is the address of the WINDOW, not something the page publishes:
WEB.OsApi fills it in when a manifest leaves it out (`server.py`, `manifest.get('topic') or
f'APK.audio/Gui/Display/{slug(name)}'`) and the desktop card prints it as its topic chip
(`OS/Desktop/render-icons/render-desktop-icons.js`). Declaring it pins the window's address to the
manifest id.

## Tests

`node --test` runs `test/name.test.js`, which takes the inline `<script>` out of `index.html` and
runs it in a `vm` against a stub DOM, so the page itself stays one file.
