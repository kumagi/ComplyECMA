'use strict';
// dependencies.js — replaces eshost's own (installed to eshost/lib/). It finds the
// files a test imports, which are copied next to it before it runs.
//
// eshost cached sources by bare file name, so once one directory's
// setup_FIXTURE.js or main.js had been read, every other directory's was that
// one; and it missed imports inside nested calls. About 140 test262 files failed
// on every engine for it. Here a file is known by its path from the test.
const fs = require('fs');
const path = require('path');

const files = new Map(); // absolute path -> Buffer, or null when there is no such file
let current = new Map(); // path from the test's directory -> Buffer, for the last test asked about

function read(abs) {
  if (!files.has(abs)) {
    let data = null;
    try { if (fs.statSync(abs).isFile()) data = fs.readFileSync(abs); } catch (e) { /* none */ }
    files.set(abs, data);
  }
  return files.get(abs);
}

function hasModuleSpecifier(source) {
  return /importValue\(\s*('.+'|".*")\s*,/.test(source) ||
    /import\(\s*('.+'|".*")\s*\)/.test(source) ||
    /(import|from)\s*('\.\/.*'|"\.\/.*")/.test(source);
}

// Any string literal that could be a specifier; those that name no file are dropped.
const LITERAL = /(['"`])((?:\.\.?\/)?[^'"`\\\r\n]{1,200})\1/g;
const LIKELY = /^\.\.?\/|\.(?:js|mjs|json)$|_FIXTURE/;

// Paths, relative to the test, of everything it reaches; `accum` holds the test itself.
function getDependencies(file, accum = []) {
  const root = path.dirname(path.resolve(file));
  current = new Map();
  const queue = [path.resolve(file)];
  const seen = new Set(queue);
  const found = new Set(accum);
  while (queue.length) {
    const abs = queue.shift();
    const data = read(abs);
    if (!data) continue;
    const rel = path.relative(root, abs);
    found.add(rel);
    current.set(rel, data);
    if (!/\.m?js$/.test(abs)) continue;
    for (const m of data.toString('utf8').matchAll(LITERAL)) {
      if (!LIKELY.test(m[2])) continue;
      const next = path.resolve(path.dirname(abs), m[2]);
      // The run directory is all there is: nothing above the test's own is copied.
      if (!next.startsWith(root + path.sep)) continue;
      if (!seen.has(next) && read(next)) { seen.add(next); queue.push(next); }
    }
  }
  return [...found];
}

module.exports = {
  getDependencies,
  hasModuleSpecifier,
  rawSource: { get: rel => current.get(rel), clear() { files.clear(); } },
};
