# Delivery — Name Generator

How `GAME.AmazonNameGen` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html` and `display.json` are served as they sit in the repo. There is no CI workflow; the unit test is `node --test` in this folder (`test/name.test.js`). The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* the page loads with no page errors and the three length buttons spin. A parse check needs no browser:
  `node -e 'const s=require("fs").readFileSync("index.html","utf8");new Function(s.match(/<script>([\s\S]*?)<\/script>/)[1])'`

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.AmazonNameGen`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.AmazonNameGen`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.AmazonNameGen/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No CI: `node --test` and the headless-Chrome check above are run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.

## Delivered from the 2026-10-30 audit

GAME.AmazonNameGen is a softapp tile in the APK:OS Launch Pad (Games → Chance), served from the web-static image.

- **Node test of the generator** — `test/name.test.js` (`node --test`, 5 cases) extracts the inline script from `index.html`, runs it in a `vm` with a stub DOM, and checks `generateName()` over 3000 draws per band: 3–5 / 6–9 / 10–15 characters, `[A-Z-]` only, hyphen only on Long, never at index 0–1 or last, one at most, ≤14 letters with it; plus the three buttons' `data-min`/`data-max`. The page stays one file. 5/5 pass.
- **Manifest `topic`** — Kept by design and documented: `APK.audio/Gui/Display/AmazonNameGen` is the shell's window address (OsApi `server.py` defaults it, the desktop card shows it), not a bus promise. README "Manifest topic" and ARCHITECTURE.md say so.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`40580b4`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`7fffb5a`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`b226a79`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`6cb67a7`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`ef02287`)
- docs(smoke): pass — results in the wiki (`9673c37`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`30cd75f`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`43103fb`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`04ff218`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
