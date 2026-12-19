// Run from repository root: node tests/maintenance-homepage.cjs
// Static baseline only; does not establish browser or backend behavior.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
for (const marker of ["id=\"shane-home-vision-form\"","id=\"shaneWelcome\"","shane-welcome-v1","href=\"dashboard.html\"","href=\"conversation-history.html\"","href=\"workspace.html\""]) assert.ok(html.includes(marker), 'Missing baseline: '+marker);
console.log('6 homepage baseline checks passed');
