const test = require('node:test');
const assert = require('node:assert/strict');
const checks = require('../fixtures/report-checks');

test('the readiness report includes comments checks', () => {
  assert.ok(checks.includes('scores'));
  assert.ok(checks.includes('comments'));
});
