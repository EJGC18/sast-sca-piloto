const test = require('node:test');
const assert = require('node:assert');

test('el módulo de la app carga', () => {
  const app = require('./src/app');
  assert.strictEqual(typeof app, 'function');
});
