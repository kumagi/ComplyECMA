// corpus_scan.js — parse every harvested test once and record what it relies
// on. Usage: node corpus_scan.js <tests dir> <out.json> [harness dir]
//
// out: { file: { goal: script|module|null, strict, async, free: [globals],
//               err } }   goal null = not ECMAScript for this parser.
'use strict';
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const [root, out] = process.argv.slice(2);
const plugins = ['decorators', 'decoratorAutoAccessors', 'explicitResourceManagement',
  'importAttributes', 'deferredImportEvaluation', 'sourcePhaseImports'];
const parse = (s, sourceType) => parser.parse(s, {
  sourceType, plugins, createImportExpressions: true });

const result = {};
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!p.endsWith('.js')) continue;
    const src = fs.readFileSync(p, 'latin1').length > 4e6 ? null : fs.readFileSync(p, 'utf8');
    const r = { goal: null };
    result[path.relative(root, p)] = r;
    if (src === null) { r.err = 'too large to scan'; r.goal = 'script'; continue; }
    const body = src.replace(/^\/\*---[\s\S]*?---\*\/\n/, '');
    let ast;
    for (const goal of ['script', 'module']) {
      try { ast = parse(body, goal); r.goal = goal; break; } catch (x) { r.err = r.err || String(x.message).slice(0, 120); }
    }
    if (!ast) continue;
    delete r.err;
    r.strict = ast.program.directives.some((d) => d.value.value === 'use strict');
    const free = new Set();
    let isAsync = false;
    try {
      traverse(ast, {
        Program(q) { Object.keys(q.scope.globals).forEach((g) => free.add(g)); },
        Function(q) { if (q.node.async) isAsync = true; },
        AwaitExpression() { isAsync = true; },
        ImportExpression() { isAsync = true; },
      });
    } catch (x) { r.scan = String(x.message).slice(0, 80); }
    if (free.has('Promise') || /\.then\s*\(|\bfromAsync\b/.test(body)) isAsync = true;
    r.async = isAsync;
    r.free = [...free];
  }
})(root);
fs.writeFileSync(out, JSON.stringify(result));
const v = Object.values(result);
console.log(v.length, 'tests;', v.filter((x) => !x.goal).length, 'unparsable;', v.filter((x) => x.goal === 'module').length, 'modules');
