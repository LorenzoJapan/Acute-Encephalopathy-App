// Loads the app's clinical rules from the <script id="ae-logic"> block in index.html,
// so the tests check exactly the code the phone runs.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const match = html.match(/<script id="ae-logic">([\s\S]*?)<\/script>/);
if (!match) throw new Error('index.html has no <script id="ae-logic"> block');

// Run in this context (not a separate sandbox) so the objects it returns compare normally in the tests.
const shim = { exports: {} };
vm.runInThisContext('(function (module) {' + match[1] + '\n})', { filename: 'index.html#ae-logic' })(shim);
module.exports = shim.exports;
