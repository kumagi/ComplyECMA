// harvest_jillclimb.js — record the scripts of jillclimb's own tests with their results.
//
// Its Rust tests (tests/suites) load scripts from files beside them and compare the
// value of the last expression, most often `true`. This runs each file in jillclimb
// itself and writes what harvest_embedded.js reads: one line per script,
// {rt, test, file, src, out|err}.
//
//   node harvest_jillclimb.js <jillclimb checkout> <jillclimb-run> <out.jsonl>
//
// Needs a current @babel/parser and @babel/traverse (NODE_PATH); the ones that
// test262-harness brings cannot read BigInt or private names.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile, execFileSync } = require('child_process');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const [repo, engine, out] = process.argv.slice(2);
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'jillclimb-'));
const why = {};
const skip = (r) => { why[r] = (why[r] || 0) + 1; };
const parse = (s, sourceType) => parser.parse(s, { sourceType,
  plugins: ['explicitResourceManagement', 'importAttributes'] });

/** What a script says, whatever its comments and layout. */
function tokens(src) {
  try {
    return parser.parse(src, { sourceType: 'script', tokens: true, plugins: ['explicitResourceManagement', 'importAttributes'] })
      .tokens.filter((t) => !/^Comment/.test(t.type) && t.type.label !== ';').map((t) => src.slice(t.start, t.end)).join(' ');
  } catch (e) { return src.replace(/\s+/g, ' ').trim(); }
}

/** Names a script uses without declaring them, other than the standard ones. */
function unknown(src) {
  const free = new Set();
  let ast;
  try { ast = parse(src, 'script'); } catch (e) { return ['?']; }
  traverse(ast, { Program(p) { Object.keys(p.scope.globals).forEach((g) => free.add(g)); } });
  return [...free].filter((n) => !(n in globalThis) && n !== 'arguments');
}

const files = execFileSync('git', ['ls-files', 'tests/suites'], { cwd: repo, encoding: 'utf8', maxBuffer: 1 << 26 })
  .split('\n').filter((f) => f.endsWith('.js'));
const jobs = [], names = new Map(), seen = new Set();
for (const f of files) {
  const src = fs.readFileSync(path.join(repo, f), 'utf8');
  let script = true, module = true;
  try { parse(src, 'script'); } catch (e) { script = false; }
  try { parse(src, 'module'); } catch (e) { module = false; }
  if (!script && (module || /^\s*(?:import|export)\b(?!\s*[(.])/m.test(src))) { skip('module'); continue; }
  if (src.length > 1e6) { skip('too large to publish'); continue; }
  const text = tokens(src);
  if (seen.has(text)) { skip('same as another'); continue; }
  seen.add(text);
  if (/\.resume\.js$/.test(f)) { skip('second half of a snapshot test'); continue; }
  // tests/suites/a/b_cases/c.raw.js -> a::b::c
  const parts = f.replace(/^tests\/suites\//, '').replace(/(?:\.raw)?\.js$/, '').split('/')
    .map((s) => s.replace(/^(?:.*_)?cases$/, (m) => m.replace(/_?cases$/, ''))).filter(Boolean);
  let test = parts.join('::');
  if (names.has(test)) test += '_raw';
  names.set(test, f);
  jobs.push({ f, src, test, script });
}

function run(j, n, TZ) {
  return new Promise((done) => {
    const p = path.join(work, n + '.js');
    fs.writeFileSync(p, 'var __r;try{__r=(0,eval)(' + JSON.stringify(j.src).replace(/[\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16)) +
      ');__r=["V",typeof __r,typeof __r==="symbol"||typeof __r==="object"||typeof __r==="function"?"":String(__r)]}' +
      'catch(e){__r=["E",e instanceof Error?e.name:"",""]}\nprint("CE-RESULT "+JSON.stringify(__r));\n');
    execFile('/bin/sh', ['-c', 'ulimit -d 3000000; exec "$0" "$1"', engine, p], { env: { ...process.env, TZ }, timeout: 10000, killSignal: 'SIGKILL', maxBuffer: 1 << 24 },
      (_e, stdout) => {
        const m = /^CE-RESULT (.*)$/m.exec(String(stdout));
        done(m ? JSON.parse(m[1]) : null);
      });
  });
}

(async () => {
  const lines = [];
  let next = 0;
  await Promise.all(Array.from({ length: 10 }, async () => {
    while (next < jobs.length) {
      const n = next++, j = jobs[n], r = await run(j, n, 'UTC');
      const rec = { rt: 0, test: j.test, file: j.f, src: j.src };
      if (!r) { skip('no result'); continue; }
      if (r[0] === 'E') {
        // A missing function of its Rust host also ends in an error: leave those out.
        if (r[1] === 'SyntaxError' ? j.script : !/^(?:Type|Range|URI)Error$/.test(r[1]) || unknown(j.src).length) {
          skip('throws ' + (r[1] || 'no error object')); continue;
        }
        rec.err = r[1] + ': ';
      } else {
        // `false`, undefined and objects are how a script looks whose Rust test goes on
        // to do something with it: the file alone does not say what is right.
        if (!/^(?:boolean|number|string|bigint)$/.test(r[1]) || r[2] === 'false') { skip('value ' + (r[2] || r[1])); continue; }
        if (r[2] !== 'true' && /\basync\b|\bPromise\b|\.then\b/.test(j.src)) { skip('value before its jobs ran'); continue; }
        if (r[2] !== 'true' && String(await run(j, n, 'Asia/Tokyo')) !== String(r)) { skip('another value each time'); continue; }
        if (r[2].length > 1e5) { skip('too large to publish'); continue; }
        rec.out = r[2];
      }
      lines.push([j.test, JSON.stringify(rec)]);
    }
  }));
  lines.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  fs.writeFileSync(out, lines.map((l) => l[1]).join('\n') + '\n');
  console.log(files.length, 'files,', lines.length, 'recorded; left out:', why);
  console.log('work files in', work);
})();
