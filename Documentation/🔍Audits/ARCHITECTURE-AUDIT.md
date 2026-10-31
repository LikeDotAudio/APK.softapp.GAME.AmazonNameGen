# 🔍 Architecture audit — GAME.AmazonNameGen (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
A slot-machine generator of pronounceable nonsense brand names. One self-contained `index.html` (~470 lines: CSS, markup, inline script), `display.json`, README. No build, no dependencies, no bus. Sampled: all three files.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| GAMES (parent) | registered in its `.gitmodules` | Nested submodule |
| OS launcher | `display.json` (`app: APK:Softapps/GAMES/GAME.AmazonNameGen/index.html`, `kind: "web"`), framed by `OS/Apps/Web/mount-web-app` | Conformist |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | One file, no imports, no references outside the repo |
| Boundary Integrity | 3 | No third-party library, no external API, nothing published |
| Duplication Control | 3 | Nothing that a shared module already provides |
| Testing & Contracts | 3 | `node --test` checks the generator's rules for every band against the real inline script |
| Change management | 3 | Manifest `topic` documented as the shell's window address (house grammar), not a bus promise |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good: fully self-contained.** [`index.html`](../../index.html) has a single inline `<script>` (line 249) with no `fetch`, no `import`, no storage and no broker; it runs from `file://`.
