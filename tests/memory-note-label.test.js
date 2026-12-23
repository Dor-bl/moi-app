// The memory note's only accessible name was its placeholder, which is not a
// reliable label once the field has text in it (#290). It takes its name from
// the "Add a Memory" heading, which setLanguage() already translates.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const REPO_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test('the memory note is named by its visible heading', async () => {
    const html = await readFile(path.join(REPO_ROOT, 'index.html'), 'utf8');
    const browser = await chromium.launch(
        process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}
    );
    try {
        // The markup alone is under test, so the app's scripts stay off.
        const page = await browser.newPage({ javaScriptEnabled: false });
        await page.setContent(html, { waitUntil: 'domcontentloaded' });
        const heading = (await page.locator('.memory-section h3').textContent()).trim();
        const note = page.getByRole('textbox', { name: heading, exact: true, includeHidden: true });
        assert.equal(await note.count(), 1);
        assert.equal(await note.getAttribute('id'), 'memoryNote');
    } finally {
        await browser.close();
    }
});
