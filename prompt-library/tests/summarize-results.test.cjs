const test = require('node:test');
const assert = require('node:assert/strict');
const { summarize } = require('../tools/summarize-results.cjs');
test('counts passing and failing results', () => {
const results = [
{ status: 'PASS' }, { status: 'FAIL' }
];
assert.deepEqual(summarize(results),
{ total: 2, passed: 1, failed: 1 });
});
test('handles no results', () => {
assert.deepEqual(summarize([]),
{ total: 0, passed: 0, failed: 0 });
});