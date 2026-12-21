// check_syntax.js — which files does this runtime's own parser accept?
// Usage: <node|bun> check_syntax.js <tests dir> <out.json>
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const [root, out] = process.argv.slice(2);
const res = {};
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!p.endsWith('.js')) continue;
    let ok = false;
    try { new vm.Script(fs.readFileSync(p, 'utf8')); ok = true; } catch (x) { ok = !(x instanceof SyntaxError); }
    res[path.relative(root, p)] = ok;
  }
})(root);
fs.writeFileSync(out, JSON.stringify(res));
