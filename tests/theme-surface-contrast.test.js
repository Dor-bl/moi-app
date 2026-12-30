// Some surfaces had a hard-coded light background (or a gradient built from
// --text-color) under text that follows the theme, so in dark mode the text
// turned light on light: locked badge titles were 1:1. This checks the text on
// each of those surfaces, against every color of its background, in every theme.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const REPO_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const FIXTURE = `
<div class="bucket-card completed" data-surface>
    <span class="card-category" data-text>Food &amp; Drink</span>
    <h2 class="card-title" data-text>Eat an eierbal</h2>
    <p class="card-tip" data-text>Grab one hot from a snackbar.</p>
</div>
<div class="modal-content">
    <div class="milestone-card" data-surface>
        <h3 data-text>Newcomer</h3>
        <p data-text>0 of 63 completed</p>
    </div>
    <div class="badge-card locked" data-surface>
        <div class="badge-title" data-text>Groninger Foodie</div>
        <div class="badge-desc" data-text>Tasted all classic delicacies</div>
    </div>
    <div class="badge-card unlocked">
        <span class="badge-progress-tag" data-surface data-text>Unlocked</span>
    </div>
    <button class="btn google-btn" data-surface data-text>Continue with Google</button>
</div>`;

function parseColors(value) {
    return [...value.matchAll(/rgba?\(([^)]+)\)/g)].map(m => m[1].split(',').map(Number));
}

// WCAG 2.x relative luminance + contrast ratio.
function luminance([r, g, b]) {
    const [rs, gs, bs] = [r, g, b].map(channel => {
        const c = channel / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

test('text on cards, badges and the Google button stays legible in every theme', async () => {
    const css = await readFile(path.join(REPO_ROOT, 'styles.css'), 'utf8');
    const browser = await chromium.launch(
        process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}
    );
    try {
        const cases = [
            { label: 'explicit dark theme', themeAttr: 'dark', colorScheme: 'light' },
            { label: 'system theme, OS set to dark', themeAttr: null, colorScheme: 'dark' },
            { label: 'explicit light theme', themeAttr: 'light', colorScheme: 'dark' }
        ];
        const failures = [];
        for (const { label, themeAttr, colorScheme } of cases) {
            const page = await browser.newPage({ colorScheme });
            await page.setContent(
                `<!doctype html><html${themeAttr ? ` data-theme="${themeAttr}"` : ''}>` +
                `<head><style>${css}</style></head><body>${FIXTURE}</body></html>`
            );
            const texts = await page.evaluate(() => {
                const { getComputedStyle, document } = globalThis;
                return [...document.querySelectorAll('[data-text]')].map(el => {
                    const surface = getComputedStyle(el.closest('[data-surface]'));
                    return {
                        name: el.className || `${el.parentElement.className} ${el.tagName}`,
                        color: getComputedStyle(el).color,
                        background: surface.backgroundImage === 'none' ? surface.backgroundColor : surface.backgroundImage
                    };
                });
            });
            assert.equal(texts.length, 9);
            for (const { name, color, background } of texts) {
                const stops = parseColors(background);
                assert.ok(stops.length > 0, `${label}: no background color found for ${name}`);
                for (const stop of stops) {
                    assert.ok(stop.length === 3 || stop[3] === 1, `${label}: ${name} needs an opaque background`);
                    const ratio = contrastRatio(parseColors(color)[0], stop);
                    if (ratio < 4.5) failures.push(`${label}: ${name} is ${ratio.toFixed(2)}:1 (${color} on ${background})`);
                }
            }
            await page.close();
        }
        assert.deepEqual(failures, []);
    } finally {
        await browser.close();
    }
});
