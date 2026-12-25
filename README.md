# GAME.AmazonNameGen

Documentation: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

> 🎰 **Name Generator**: a slot machine that spins up pronounceable nonsense brand names (the BSTOEM / FRETREE / RIVMOUNT kind). It is one HTML file with no build, no dependencies and no bus traffic.

---

## 🧩 Where it sits

| | |
| :-- | :-- |
| **Group** | Softapps → `GAMES` (submodule of `APK.softapp.GAMES`) |
| **Launcher** | `Games` → `Chance` → *Name Generator* (`display.json`) |
| **Manifest id** | `AmazonNameGen`, `kind: "web"`, `class: "artifact"`, `autostart: false` |
| **Manifest topic** | `APK.audio/Gui/Display/AmazonNameGen` — the shell's address for this WINDOW (OsApi defaults it when absent; the desktop card shows it). The page itself never connects to a broker |
| **Remote** | https://github.com/LikeDotAudio/APK.softapp.GAME.AmazonNameGen |

## 📂 Files

| File | What it is |
| :-- | :-- |
| `index.html` | The whole app: CSS, markup and script inline (about 470 lines) |
| `display.json` | Launcher manifest. `app` = `APK:Softapps/GAMES/GAME.AmazonNameGen/index.html` |
| `test/name.test.js` | `node --test`: runs the inline script against a stub DOM and checks `generateName()` for every band |
| `README.md` | This file |

## ⚙️ What it does

- **Three buttons** (`index.html`, `.buttons`) pick a length band: *Short* 3–5 letters, *Medium* 6–9, *Long* 10–15. The bands are the `data-min` / `data-max` attributes on each button.
- **Generator** (`generateName()`): it joins syllables until the name reaches the minimum length, then truncates it to the maximum. Each syllable is an onset (47 entries in `ONSETS`) plus a vowel core 82% of the time (12 entries in `VOWELS`) plus a coda 45% of the time (22 entries in `CODAS`, three of them empty, so many codas add nothing). The result is upper-cased.
- **Hyphen**: only *Long* names can take one, with a 45% chance. One character is kept back for it, so a hyphenated long name has at most 14 letters plus the hyphen. The split never falls in the first two or the last character.
- **Reels**: the machine is a fixed row of 15 reels (`MAX_REELS`), built once by `buildMachine()`. The name is centred in the row and the unused reels stay blank. Each active reel holds the real letter plus two decoys from `ALPHABET`, repeats that set 8 times (`REPEAT`) and slides with a CSS transition. Every reel stops 180 ms after the one before it.
- **History**: each spin prepends a row (#, Name, Type, Letters) to the table. The letter count leaves out the hyphen. The history lives only in page memory and a reload clears it. The idle name shown on load is not recorded.
- **Accessibility**: the result line is an `aria-live="polite"` status, the reels are `aria-hidden`, each button has an `aria-label` and the table has a screen-reader caption.

## 🚀 Run / build / test

- **Run on its own**: open `index.html` in a browser. Nothing needs installing or serving.
- **In the OS**: Launch Pad → *Games* → *Chance* → *Name Generator*. The OS frames the `app` path in an iframe (`OS/Apps/Web/mount-web-app/mount-web-app.js`).
- **Build**: none.
- **Tests**: `node --test` in this folder (Node 18+, no dependencies). `test/name.test.js` takes the
  inline script out of `index.html`, runs it in a `vm` against a stub DOM, and checks 3000 names per
  band: length limits, capitals only, a hyphen only on *Long*, never in the first two or the last
  character, and at most 14 letters beside it. It also checks the buttons still carry those bands.
- **Deploying an edit**: softapps are baked into the web-static image only. After a change, run `up-stack.sh WEB.Frontend-Assets` — see [Delivery](Documentation/🌍Publishing/DELIVERY.md).
- **Wiki**: [Documentation/README.md](Documentation/README.md) — [principles](Documentation/🏛Philosophy/PRINCIPLES.md), [architecture](Documentation/🧩Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/🌍Publishing/DELIVERY.md).

---

## 🧭 Philosophy

The principles this file actually follows, and where it shows them:

- **One page, nothing to install.** CSS, markup and script are all inline in `index.html`. There are no imports, no fetches and no build step, so opening the file is the whole deployment.
- **Declared, not registered.** The app reaches the launcher only through its own `display.json` (`group`, `subGroup`, `app`). No list elsewhere names it (Soft Apps law 1).
- **Off the bus on purpose.** Nothing in the page publishes or subscribes. It is a toy that cannot touch the bench, consistent with *A frame may not write to hardware*.
- **A layout that never jumps.** The machine always has 15 reels (`MAX_REELS`, `buildMachine()`). `.reels` has a fixed width and height with `overflow: hidden`, and the body is anchored to the top. The spinner keeps its size and place whatever the name length, and the history table grows downward beside it.
- **The data is the vocabulary.** The phonotactics are three plain arrays (`ONSETS`, `VOWELS`, `CODAS`) at the top of the script, and empty codas are weighted by repetition. Changing the flavour of the names means editing a table, not the logic.
- **Announced, not just drawn.** The result replaces itself in place, so it is a live region (`#word`, `role="status"`). The decorative reels are hidden from assistive tech.

**Where it departs from soft-app doctrine** (`Documentation/🏛Philosophy/Soft Apps/goldenrule.md`): colours are a three-variable local `:root` palette with no two-tier tokens and no light or high-contrast theme (rules 3, 9). The reel geometry is hard-coded in pixels (`CELL_H = 66` must match `.cell` in CSS) instead of measured (rule 6).

---

## 🗺 Plans

None in this repo. Plans live in `Documentation/🛣Roadmap/roadmap.htm` of the APK.audio repo.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
