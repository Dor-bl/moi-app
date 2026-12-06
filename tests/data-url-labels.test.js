// A bucket-list item's link button reads its text from the item's own
// `urlLabel`. Without one, the button falls back to a generic label, which
// says nothing about where the link goes. Until December 2026 the fallback was
// the Dutch-course label, so any new item without a `urlLabel` advertised a
// free Dutch course.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// data.js is a classic script of top-level consts, so it is run in a vm scope
// rather than imported (see tests/helpers/load-events.js).
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8'), context, { filename: 'js/data.js' });
const { BUCKET_LIST, UI_TRANSLATIONS } = vm.runInContext('({ BUCKET_LIST, UI_TRANSLATIONS })', context);

test('every BUCKET_LIST item with a url has a urlLabel in both languages', () => {
    // Spread into an array of this realm: one built inside the vm context
    // never deep-equals a literal here, even when both are empty.
    const missing = [...BUCKET_LIST]
        .filter(item => item.url)
        .filter(item => !item.urlLabel?.en?.trim() || !item.urlLabel?.nl?.trim())
        .map(item => item.id);
    assert.deepEqual(missing, []);
});

test('the generic link label exists in both languages', () => {
    for (const lang of ['en', 'nl']) {
        assert.ok(UI_TRANSLATIONS[lang].itemLinkFallback?.trim(), `itemLinkFallback missing for ${lang}`);
    }
});
