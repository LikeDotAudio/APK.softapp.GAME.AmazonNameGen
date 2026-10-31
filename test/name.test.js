// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; Node 18+, no dependencies)
//
// The page stays ONE self-contained file, so the test takes the inline script
// out of index.html and runs it in a vm against a stub DOM that absorbs every
// call. generateName() is a function declaration, so it lands on the context.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* Anything: callable, constructible, every property is another stub, and it
   reads as 0 / '' when coerced. Enough for the page's start-up DOM calls. */
function stub() {
    const fn = function () {};
    return new Proxy(fn, {
        get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'length' ? 0 : stub()),
        set: () => true,
        apply: () => stub(),
        construct: () => stub(),
    });
}
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx = vm.createContext({ document: stub(), window: stub(), Math, Promise, Number, String, Array });
vm.runInContext(script, ctx, { filename: 'index.html <script>' });
const generateName = ctx.generateName;

/* The three bands, read from the buttons themselves. */
const bands = [...html.matchAll(/<button[^>]*data-min="(\d+)"[^>]*data-max="(\d+)"[^>]*>([^<]+)</g)]
    .map(m => ({ min: +m[1], max: +m[2], name: m[3].trim() }));

test('the page has the three bands the README names', () => {
    assert.deepEqual(bands.map(b => [b.name, b.min, b.max]),
        [['Short', 3, 5], ['Medium', 6, 9], ['Long', 10, 15]]);
});

const N = 3000;
for (const b of [{ name: 'Short', min: 3, max: 5 }, { name: 'Medium', min: 6, max: 9 }, { name: 'Long', min: 10, max: 15 }]) {
    const long = b.name === 'Long';
    test(`${b.name}: ${b.min}-${b.max} characters, capitals, hyphen rule`, () => {
        let hyphens = 0;
        for (let i = 0; i < N; i++) {
            const w = generateName(b.min, b.max, long);
            assert.ok(w.length >= b.min && w.length <= b.max, `${w} (${w.length})`);
            assert.match(w, /^[A-Z-]+$/, w);
            const at = w.indexOf('-');
            if (at === -1) continue;
            hyphens++;
            assert.ok(long, `hyphen in a ${b.name} name: ${w}`);
            assert.equal(w.indexOf('-', at + 1), -1, `two hyphens: ${w}`);
            assert.ok(at >= 2, `hyphen in the first two: ${w}`);
            assert.ok(at < w.length - 1, `hyphen last: ${w}`);
            assert.ok(w.length - 1 <= b.max - 1, `hyphenated name over ${b.max - 1} letters: ${w}`);
        }
        if (long) assert.ok(hyphens > N * 0.2, `Long names take a hyphen about 45% of the time (${hyphens}/${N})`);
    });
}

test('display.json points at this page', () => {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'display.json'), 'utf8'));
    assert.equal(m.app, 'APK:Softapps/GAMES/GAME.AmazonNameGen/index.html');
    assert.equal(m.kind, 'web');
});
