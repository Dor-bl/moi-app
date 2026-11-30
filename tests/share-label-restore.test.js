// Without the Web Share API, Share Milestone copies to the clipboard, shows
// "Copied to Clipboard!" and restores its label after 2 s. The label must come
// back in the current language even after a double click or a language switch
// inside those 2 s (#283).
//
// Prerequisite: run `npx playwright install chromium` on a fresh checkout, or
// point `PW_CHROMIUM_PATH` at an existing Chromium executable.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const REPO_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2'
};

/**
 * Starts a local static server rooted at `REPO_ROOT`, serving an empty config.js
 * so the app runs without Supabase. Paths outside `REPO_ROOT` get a 404.
 *
 * @returns {Promise<import('node:http').Server>} Listening HTTP server instance.
 */
function startAppServer() {
    const server = http.createServer(async (req, res) => {
        try {
            const url = new URL(req.url, 'http://localhost');
            const rel = url.pathname === '/' ? '/index.html' : url.pathname;
            if (rel === '/config.js') {
                res.writeHead(200, { 'Content-Type': 'application/javascript' });
                res.end('');
                return;
            }
            const filePath = path.resolve(REPO_ROOT, '.' + rel);
            if (!filePath.startsWith(REPO_ROOT + path.sep)) {
                res.writeHead(404);
                res.end();
                return;
            }
            const data = await readFile(filePath);
            res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
            res.end(data);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });
    return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

test('Share Milestone label returns after a double click and after a language switch', async () => {
    const server = await startAppServer();
    let browser;
    try {
        browser = await chromium.launch(
            process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}
        );
        const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
        await page.clock.install();
        // Force the clipboard branch and keep the test off the real clipboard.
        await page.addInitScript(() => {
            Object.defineProperty(globalThis.navigator, 'share', { value: undefined, configurable: true });
            Object.defineProperty(globalThis.navigator, 'clipboard', {
                value: { writeText: () => Promise.resolve() },
                configurable: true
            });
        });
        await page.goto(`http://127.0.0.1:${server.address().port}/`);
        await page.waitForSelector('#shareBtn');

        const label = () => page.evaluate(() => globalThis.document.getElementById('shareBtn').textContent);
        const clickShare = () => page.evaluate(() => globalThis.document.getElementById('shareBtn').click());
        const enLabel = await label();

        // Double click inside the 2 s window.
        await clickShare();
        await page.clock.runFor(500);
        await clickShare();
        await page.clock.runFor(5000);
        assert.equal(await label(), enLabel);

        // Language switch inside the 2 s window.
        await clickShare();
        await page.clock.runFor(500);
        await page.evaluate(() => globalThis.document.querySelector('.lang-option-btn[data-lang="nl"]').click());
        const nlLabel = await label();
        assert.notEqual(nlLabel, enLabel);
        await page.clock.runFor(5000);
        assert.equal(await label(), nlLabel);
    } finally {
        if (browser) await browser.close();
        server.close();
    }
});
