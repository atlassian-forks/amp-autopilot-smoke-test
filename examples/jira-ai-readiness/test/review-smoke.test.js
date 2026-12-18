'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const checks = require('../fixtures/smoke-checks');

test('review remains enabled alongside CI', () => {
  assert.ok(checks.includes('ci'));
  assert.ok(checks.includes('review'));
});
