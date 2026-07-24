'use strict';

const test = require('node:test');
const assert = require('node:assert');
const server = require('../index.js');

test.before(() => new Promise((resolve) => server.listen(0, '127.0.0.1', resolve)));
test.after(() => new Promise((resolve) => server.close(resolve)));

const baseUrl = () => `http://127.0.0.1:${server.address().port}`;

test('GET / returns the greeting', async () => {
  const res = await fetch(`${baseUrl()}/`);
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'Hello, World!\n');
});

test('GET /health returns ok', async () => {
  const res = await fetch(`${baseUrl()}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});
