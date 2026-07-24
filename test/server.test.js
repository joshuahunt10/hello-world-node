'use strict';

const test = require('node:test');
const assert = require('node:assert');
const server = require('../index.js');

test.before(() => new Promise((resolve) => server.listen(0, '127.0.0.1', resolve)));
test.after(() => new Promise((resolve) => server.close(resolve)));

const baseUrl = () => `http://127.0.0.1:${server.address().port}`;

test('GET / serves the React page shell', async () => {
  const res = await fetch(`${baseUrl()}/`);
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);

  const html = await res.text();
  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /src="\/bundle\.js"/);
});

test('GET /bundle.js serves the built client bundle', async () => {
  const res = await fetch(`${baseUrl()}/bundle.js`);
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/javascript/);
  assert.match(await res.text(), /Hello, World!/);
});

test('GET /health returns ok', async () => {
  const res = await fetch(`${baseUrl()}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('GET an unknown path returns 404', async () => {
  const res = await fetch(`${baseUrl()}/nope.js`);
  assert.strictEqual(res.status, 404);
});
