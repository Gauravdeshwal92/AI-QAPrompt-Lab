const fs = require('node:fs');
const path = require('node:path');
function summarize(results) {
const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
return { total: results.length, passed, failed };
}
if (require.main === module) {
const root = path.resolve(__dirname, '..');
const results = require('../context/voucher-results.json');
const summary = summarize(results);
const dir = path.join(root, 'reports');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'voucher-summary.json'),
JSON.stringify(summary, null, 2) + '\n');
console.log(summary);
}
module.exports = { summarize };