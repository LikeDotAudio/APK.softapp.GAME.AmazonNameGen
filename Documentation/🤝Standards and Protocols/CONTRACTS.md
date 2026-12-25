# Contracts — Amazon Store Name Generator

← [Repo README](../../README.md)

| Item | Content | Kept at |
|---|---|---|
| `generateName(min, max, allowHyphen)` | returns capitals; hyphen only if allowed, about 45 % of the time | `index.html:307` |
| Buttons `data-min` / `data-max` | 3–5, 6–9, 10–15 | `index.html:227` |
| Table id `amazon-name-history` | columns `n, word, type, letters` | `index.html` (history table) |
| `describe()` | inputs, outputs, controls; problems `sdk_missing`, `script_error` | `index.html:478` |

## Network and storage

No bus topic, no HTTP request by the game, no storage. Test: `node --test`.

## Other

- The history rows are `{n, word, type, letters}`, newest first; `letters` does not count the hyphen. They are kept in memory only (`index.html:431`).
- A long name asks for a hyphen only from the Long button (`index.html:473`). The page always shows 15 reels (`index.html:339`).
- Manifest `display.json`: id `AmazonNameGen`, topic `APK.audio/Gui/Display/AmazonNameGen`, sub-group `Chance`.

## Audit coverage

Read in full: `index.html` (without its style sheet), `display.json`, `test/name.test.js`, `test/table.test.js`.

Not read: the style sheet in `index.html`, `test/apk-table-shim.cjs`, the pictures, the vendored code in `vendor/`, `README.md` and the other pages in `Documentation/`.
