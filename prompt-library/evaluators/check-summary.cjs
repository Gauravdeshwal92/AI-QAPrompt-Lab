const assert = require('node:assert/strict');
const actual = require('../reports/voucher-summary.json');
// Independently verified expected values for this fixture.
const expected = { total: 2, passed: 1, failed: 1 };
try {
assert.deepEqual(actual, expected);
console.log('EVALUATION PASS: report matches evidence');
} catch (error) {
console.error('EVALUATION FAIL: report differs from evidence');
process.exitCode = 1;
}