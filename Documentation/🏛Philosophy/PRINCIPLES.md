# Principles — Name Generator

What `index.html` holds itself to, each pointed at the code that keeps it. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md` and `goldenrule.md`, cited not copied.

## Kept

* **One page, nothing to install.** CSS, markup and script inline; no imports, fetches or build.
* **Declared, not registered** (Soft Apps law 1). The launcher finds it through `display.json` alone.
* **Off the bus on purpose.** Nothing publishes or subscribes; it is a toy that cannot touch the bench.
* **A layout that never jumps.** The machine always has `MAX_REELS` 15 reels (`index.html:325`, `buildMachine()`), in a fixed-size `.reels` box; the name is centred and the rest stay blank.
* **The vocabulary is data.** `ONSETS`, `VOWELS`, `CODAS` (`index.html:258–266`) are plain arrays; empty codas are weighted by repetition. New flavour = new table, not new logic.
* **Announced, not just drawn.** The result is a live region (`#word`, `role="status"`); the decorative reels are `aria-hidden`.

## Broken, said plainly

* A three-variable local palette, no two-tier tokens or alternate themes (golden rules 3, 9).
* `CELL_H = 66` (`index.html:278`) must match `.cell` in the CSS by hand (rule 6).
* History lives only in page memory.
