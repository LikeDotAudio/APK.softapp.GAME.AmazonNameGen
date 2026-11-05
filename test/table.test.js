// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// THE ONE TABLE (ROAD-3494): the page's own inline script, run against the
// vendored apk-table in a stub DOM (apk-table-shim.cjs), registers the history
// as APKTable 'amazon-name-history', newest name on top, every name as text.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadApkTable, rowsOf } = require('./apk-table-shim.cjs');
const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

test('the history is APKTable amazon-name-history, newest first', () => {
  const { window, document } = loadApkTable(path.join(ROOT, 'vendor/apk-table/apk-table.js'));
  // Every element the page asks for by id exists; the slot machine's calls land on plain nodes.
  document.getElementById = (id) => { const e = document.createElement('div'); e.id = id; return e; };
  document.querySelectorAll = () => [];
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInContext(script, window, { filename: 'index.html' });
  const t = window.APKTable.get('amazon-name-history');
  assert.ok(t, 'registers');
  vm.runInContext('addHistory("Zon-ix", "Medium"); addHistory("<b>Q</b>", "Short");', window);
  assert.deepEqual(rowsOf(t), [['2', '<b>Q</b>', 'Short', '8'], ['1', 'Zon-ix', 'Medium', '5']]);
});

test('index.html loads the vendored table and draws no <table> itself', () => {
  assert.match(html, /vendor\/apk-table\/apk-table\.js/);
  assert.doesNotMatch(html, /<table|createElement\(['"]table/);
});
