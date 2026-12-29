import assert from 'node:assert/strict';
import { test } from 'node:test';
import request from 'supertest';
import { createApp } from '../src/app.ts';

test("GET /health répond ok même si la base est en panne", async () => {
  const app = createApp({
    checkDatabase: async () => {
      throw new Error('base en panne');
    },
  });

  const response = await request(app).get('/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('GET /health/db répond 200 quand la base est joignable', async () => {
  const app = createApp({ checkDatabase: async () => {} });

  const response = await request(app).get('/health/db');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test("GET /health/db répond 503 sans divulguer l'erreur", async (t) => {
  t.mock.method(console, 'error', () => {});
  const app = createApp({
    checkDatabase: async () => {
      throw new Error('détail secret');
    },
  });

  const response = await request(app).get('/health/db');

  assert.equal(response.status, 503);
  assert.deepEqual(response.body, { status: 'error' });
});
