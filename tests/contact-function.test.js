// Exercises the contact Edge Function's request handling under Node.
//
// The function targets Deno, which cannot be installed in every environment,
// so the two globals it touches — Deno.serve and Deno.env — are stubbed and the
// handler is driven directly. This covers validation, the honeypot, CORS and
// rate limiting; it does not replace deploying the function, which is the only
// way to check the Resend account, the verified sender domain and the
// platform's own JWT handling.

import test from 'node:test';
import assert from 'node:assert/strict';

let handler;
let resendCalls = [];
let resendBehaviour = () => new Response('{"id":"x"}', { status: 200 });

globalThis.Deno = {
    serve: (h) => { handler = h; },
    env: { get: (k) => (k === 'RESEND_API_KEY' ? 'test-key' : undefined) },
};

const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
    if (String(url).startsWith('https://api.resend.com')) {
        resendCalls.push(JSON.parse(init.body));
        return resendBehaviour();
    }
    return realFetch(url, init);
};

await import('../supabase/functions/contact/index.ts');

// Both globals are process-wide, so leaving them in place would make every
// later test file depend on this one having run first.
test.after(() => {
    globalThis.fetch = realFetch;
    delete globalThis.Deno;
});

const ORIGIN = 'https://moicheck.nl';

function post(body, { origin = ORIGIN, ip = '203.0.113.9', contentType = 'application/json', raw } = {}) {
    const headers = { origin };
    if (contentType) headers['Content-Type'] = contentType;
    if (ip) headers['cf-connecting-ip'] = ip;
    return handler(new Request('https://x.supabase.co/functions/v1/contact', {
        method: 'POST',
        headers,
        body: raw ?? JSON.stringify(body),
    }));
}

const valid = {
    name: 'Dor',
    email: 'visitor@example.com',
    subject: 'Say Moi',
    message: 'Moi!',
};

test.beforeEach(() => {
    resendCalls = [];
    resendBehaviour = () => new Response('{"id":"x"}', { status: 200 });
});

test('preflight is answered with CORS headers', async () => {
    const res = await handler(new Request('https://x/', { method: 'OPTIONS', headers: { origin: ORIGIN } }));
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
    assert.match(res.headers.get('access-control-allow-headers'), /apikey/);
    assert.match(res.headers.get('access-control-allow-headers'), /content-type/);
});

test('a Vercel preview in our own scope is allowed', async () => {
    for (const preview of [
        'https://moi-app-git-something-blayzer.vercel.app',
        'https://moi-k9je6kuot-blayzer.vercel.app',
    ]) {
        const res = await handler(new Request('https://x/', { method: 'OPTIONS', headers: { origin: preview } }));
        assert.equal(res.headers.get('access-control-allow-origin'), preview);
    }
});

test('origins outside our scope fall back to production', async () => {
    for (const origin of [
        'https://evil.example',
        // A vercel.app subdomain anyone could claim by naming a project that
        // way. Without the scope suffix this matched, and a page there could
        // have posted through its visitors' browsers.
        'https://moi-app-evil.vercel.app',
        'https://moi-app-git-x-someoneelse.vercel.app',
        // Not a suffix match: the real host is the attacker's.
        'https://moi-app-git-x-blayzer.vercel.app.evil.example',
    ]) {
        const res = await handler(new Request('https://x/', { method: 'OPTIONS', headers: { origin } }));
        assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN, 'must not echo ' + origin);
    }
});

test('GET is rejected', async () => {
    const res = await handler(new Request('https://x/', { method: 'GET', headers: { origin: ORIGIN } }));
    assert.equal(res.status, 405);
});

test('a valid submission reaches Resend addressed to the project inbox', async () => {
    const res = await post(valid);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(resendCalls.length, 1);
    assert.deepEqual(resendCalls[0].to, ['hallo@moicheck.nl']);
    // Replying in the inbox must answer the visitor, not ourselves.
    assert.equal(resendCalls[0].reply_to, 'visitor@example.com');
    assert.match(resendCalls[0].subject, /^\[MoiCheck Feedback\] Say Moi$/);
    assert.match(resendCalls[0].text, /Moi!/);
});

test('a filled honeypot looks like success and sends nothing', async () => {
    const res = await post({ ...valid, website: 'http://spam.example' });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(resendCalls.length, 0, 'honeypot submissions must not be relayed');
});

test('missing and malformed fields are refused', async () => {
    const cases = [
        { ...valid, name: '' },
        { ...valid, message: '   ' },
        { ...valid, email: 'not-an-email' },
        { ...valid, subject: 'Something we never offer' },
        { ...valid, message: 'x'.repeat(5001) },
    ];
    for (const [i, body] of cases.entries()) {
        const res = await post(body, { ip: `192.0.2.${i + 1}` });
        assert.equal(res.status, 400, 'expected 400 for ' + JSON.stringify(body).slice(0, 60));
    }
    assert.equal(resendCalls.length, 0);
});

test('a no-cors content type is refused before anything is sent', async () => {
    // The allow-list alone does not stop this: text/plain is on the fetch
    // safelist, so a page on any origin can post a JSON body with it and skip
    // the preflight entirely. Requiring application/json is what forces the
    // preflight, and with it the origin check, back into the path.
    for (const [i, contentType] of ['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data', null].entries()) {
        const res = await post(valid, { origin: 'https://evil.example', ip: `198.51.100.6${i}`, contentType });
        assert.equal(res.status, 415, 'expected 415 for ' + contentType);
    }
    assert.equal(resendCalls.length, 0, 'nothing may be relayed without application/json');
});

test('a rejected media type does not spend the visitor\'s rate-limit bucket', async () => {
    // An attacker page firing no-cors posts from someone's browser must not be
    // able to get that person's real submission answered with a 429.
    const ip = '198.51.100.90';
    for (let i = 0; i < 4; i++) {
        const res = await post(valid, { origin: 'https://evil.example', ip, contentType: 'text/plain' });
        assert.equal(res.status, 415);
    }
    const real = await post(valid, { ip });
    assert.equal(real.status, 200, 'the visitor must still be able to write to us');
    assert.equal(resendCalls.length, 1);
});

test('rejected submissions do not spend the visitor\'s rate-limit bucket', async () => {
    // Someone who gets the form wrong a few times must still be able to send
    // the corrected message (#282).
    const ip = '198.51.100.92';
    const codes = [];
    codes.push((await post({ ...valid, email: 'a@b' }, { ip })).status);
    codes.push((await post({ ...valid, message: 'x'.repeat(5001) }, { ip })).status);
    codes.push((await post({ ...valid, message: 'x'.repeat(5001) }, { ip })).status);
    codes.push((await post(valid, { ip })).status);
    assert.deepEqual(codes, [400, 400, 400, 200]);
    assert.equal(resendCalls.length, 1);
});

test('a charset parameter on the content type is still application/json', async () => {
    const res = await post(valid, { contentType: 'application/json; charset=utf-8', ip: '198.51.100.80' });
    assert.equal(res.status, 200);
    assert.equal(resendCalls.length, 1);
});

test('JSON that is not an object is refused, not thrown', async () => {
    // All of these parse cleanly, and reading fields off them throws — which
    // would escape the handler and take the CORS headers with it.
    for (const [i, raw] of ['null', '[]', '"a string"', '42', 'true'].entries()) {
        const res = await post(null, { raw, ip: `198.51.100.7${i}` });
        assert.equal(res.status, 400, 'expected 400 for ' + raw);
        assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
    }
    assert.equal(resendCalls.length, 0);
});

test('invalid JSON is refused rather than thrown', async () => {
    const res = await handler(new Request('https://x/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin: ORIGIN, 'cf-connecting-ip': '203.0.113.10' },
        body: 'not json',
    }));
    assert.equal(res.status, 400);
});

test('one address is rate limited after a burst', async () => {
    const ip = '198.51.100.7';
    const codes = [];
    for (let i = 0; i < 5; i++) codes.push((await post(valid, { ip })).status);
    // Pins the boundary exactly: three get through, everything after is refused
    // and — the point of not recording past the limit — stays refused.
    assert.deepEqual(codes, [200, 200, 200, 429, 429]);
});

test('requests with no usable address are not funnelled into one bucket', async () => {
    // The regression the reviewer caught: bucketing these together let a few
    // header-less callers lock each other out.
    const codes = [];
    for (let i = 0; i < 6; i++) codes.push((await post(valid, { ip: null })).status);
    assert.ok(codes.every((c) => c === 200), 'expected all 200, got ' + codes);
});

test('a transport failure to Resend is a controlled 502 with CORS headers', async () => {
    resendBehaviour = () => { throw new TypeError('socket hang up'); };
    const res = await post(valid, { ip: '198.51.100.44' });
    assert.equal(res.status, 502);
    assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
    assert.match((await res.json()).error, /Could not send/);
});

test('a 502 still comes back when Resend\'s error body cannot be read', async () => {
    resendBehaviour = () => ({
        ok: false,
        status: 500,
        text: () => Promise.reject(new TypeError('terminated')),
    });
    const res = await post(valid, { ip: '198.51.100.91' });
    assert.equal(res.status, 502);
    assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
});

test('a rejection from Resend is a 502 that leaks nothing to the visitor', async () => {
    resendBehaviour = () => new Response('domain not verified', { status: 403 });
    const res = await post(valid, { ip: '198.51.100.45' });
    assert.equal(res.status, 502);
    const body = await res.json();
    assert.doesNotMatch(JSON.stringify(body), /domain not verified/);
});
