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
