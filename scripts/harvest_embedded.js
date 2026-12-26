// harvest_embedded.js — tests that live inside another language's test code.
//
// go-quickjs and Lumen keep their JavaScript regression tests as strings in Go
// and Rust. harvest_embedded.sh runs those test suites with a recording hook
// and gets one line per evaluated script: {rt, test, file, src, out|err}.
// harvest_jillclimb.js does the same for the scripts of jillclimb's Rust tests.
// This turns the recordings into test files.
//
//   node harvest_embedded.js cases  <recordings dir> <out dir>
//       one file per case, only used to find out which cases to keep
//   node harvest_embedded.js suite  <recordings dir> <raw tests dir> <results dir> [drop.json]
//       one file per upstream test function, from the cases that hold elsewhere
//
// A case holds when two engines outside its project get the recorded value
// (see `agreed`). ONLY=jillclimb,otto leaves the other projects as they are. Needs a current
// @babel/parser and @babel/traverse; test262-harness's are too old.
'use strict';
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const [mode, recDir, outDir, resDir, dropFile] = process.argv.slice(2);
const META = {
  goquickjs: { source: 'go-quickjs', lic: 'MIT', files: ['goquickjs.jsonl', 'goquickjs-2.jsonl'] },
  lumen: { source: 'lumen', lic: 'MIT', files: ['lumen.jsonl'] },
  jillclimb: { source: 'jillclimb', lic: 'Apache-2.0', files: ['jillclimb.jsonl'] },
  // written by harvest_strings.py, which reads the expectations out of the test code
  'njs-unit': { source: 'njs', lic: 'BSD-2-Clause', files: ['njs-unit.jsonl'] },
  otto: { source: 'otto', lic: 'MIT', files: ['otto.jsonl'] },
  jint: { source: 'jint', lic: 'BSD-2-Clause', files: ['jint.jsonl'] },
  kodjodevf: { source: 'js_interpreter', lic: 'MIT', files: ['kodjodevf.jsonl'] },
  ssrlive: { source: 'ssrlive/javascript', lic: 'MIT', files: ['ssrlive.jsonl'] },
  sandboxjs: { source: 'SandboxJS', lic: 'MIT', files: ['sandboxjs.jsonl'] },
};
const only = process.env.ONLY && process.env.ONLY.split(',');
if (only) for (const id of Object.keys(META)) if (!only.includes(id)) delete META[id];
const REV = JSON.parse(fs.readFileSync(path.join(recDir, 'revisions.json')));

const MSG = 'Engine-specific stack trace or error text';
const PROP = 'Proposal that is not part of ECMAScript';
const HOST = 'Host shell or browser behaviour';
const OWN = "The project's own limits, or a result that depends on the host";
const APPROX = 'Exact digits of results ECMAScript leaves approximate';
const CONS = 'No engine outside its own project passes it';
const RULES = [
  ['WebAssembly or asm.js', /['"]use asm['"]|\bWebAssembly\b/],
  [MSG, /prepareStackTrace|captureStackTrace|stackTraceLimit|\bstack\b|lineNumber|fileName|columnNumber/],
  ['Legacy Function.arguments / Function.caller', /\.caller\b|[\w$)\]]\.arguments\b|['"](?:caller|arguments)['"]/],
  [PROP, /\b(?:ShadowRealm|AsyncContext|SharedStructType|dedent|zipKeyed|allKeyed|allSettledKeyed)\b|ToImmutable\b|\bIterator\.(?:zip|range)\b|\bAsyncIterator\b|\.(?:chunks|windows|sliding)\(|\bimport\s*\.?\s*(?:defer|source)\b|captureLargeRejection/],
  [HOST, /\b(?:structuredClone|queueMicrotask|TextEncoder|TextDecoder|performance|require|process|DOMException|setInterval|setImmediate|URL|fetch|std|os|navigator|btoa|atob)\s*[.(]|\bwaitAsync\b/],
  ['Depends on when garbage is collected', /\b(?:WeakRef|FinalizationRegistry)\b/],
];
const MATH = /\bMath\.(?:a?(?:sin|cos|tan)h?|atan2|exp(?:m1)?|log(?:1p|2|10)?|pow|cbrt|hypot|sqrt)\b|\*\*/;
const LOCALE = /\bIntl\b|toLocale(?!UpperCase|LowerCase)\w*String/;
// Whole upstream files or tests about something else than the language.
const TESTS = [
  [PROP, /^iterator_proposals\//],
  [APPROX, /MathMatchesV8|NumberToStringRadix/],
  [OWN, /GoRecursionIsBounded/],
  // They expect the opposite of what test262 asks of engines that have the proposal:
  // private names on objects that cannot be extended, compile() in a subclass.
  [PROP, /^(?:vm_function\/(?:frozen_private_receiver|partial_private_instance)|vm_private\/field_stamp_evaluates_before_duplicate_check|proxy_call\/snapshot\/stamped_proxy|regexp\/regexp_protocol_script\/recompile_checks_internal_slot)$/],
  [HOST, /^temporal_builtin\/clock_authority$/],   // the host's time zone
];
const ERROR_TEXT = /\.message\b|String\(\s*(?:e|err|error|ex|x)\s*\)|\+\s*(?:e|err|ex)\b|\$\{(?:e|err|error)\}/;

const lit = (s) => JSON.stringify(s).replace(/[\u2028\u2029\u007f-\u009f\ufeff\ud800-\udfff]/g,
  (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));

function parse(src, wrapped) {
  return parser.parse(src, { sourceType: 'script', allowReturnOutsideFunction: !!wrapped,
    plugins: ['explicitResourceManagement', 'importAttributes'] });
}

// ---------------------------------------------------------------- recordings
function load(id) {
  const groups = new Map();
  META[id].files.forEach((f, run) => {
    for (const line of fs.readFileSync(path.join(recDir, f), 'utf8').split('\n')) {
      if (!line) continue;
      const r = JSON.parse(line);
      const k = run + ' ' + r.test + ' ' + r.rt;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(r);
    }
  });
  const cases = new Map();
  for (const evals of groups.values()) {
    // The same address again is the next runtime of a loop over JIT tiers.
    let parts = [], cur = null;
    for (const e of evals) {
      if (!cur || e.src === cur[0].src) parts.push(cur = []);
      cur.push(e);
    }
    for (const p of parts) {
      const k = JSON.stringify([p[0].test, p.map((e) => [e.src, !!e.strict])]);
      const end = JSON.stringify(p.map((e) => (e.err !== undefined ? 'E' + e.err : 'V' + e.out)));
      if (!cases.has(k)) cases.set(k, { test: p[0].test, file: p[0].file, evals: p, ends: new Set() });
      cases.get(k).ends.add(end);
    }
  }
  const tests = new Map();
  for (const c of cases.values()) {
    const rel = id === 'goquickjs'
      ? c.file.replace(/_test\.go$/, '') + '/' + c.test
      : c.test.split('::').filter((s, i, a) => s !== 'tests' || i === 0 && a.length === 2).join('/');
    if (!tests.has(rel)) tests.set(rel, []);
    c.rel = rel;
    tests.get(rel).push(c);
  }
  return tests;
}

// ---------------------------------------------------------------- conversion
const ERR = /^(?:quickjs: )?((?:Type|Range|Syntax|Reference|Eval|URI|Aggregate)Error)\b/;

/** The script, with its completion value handed to `call`. */
function checked(src, call, wrapped) {
  const ast = parse(src, wrapped), body = ast.program.body;
  let last = body[body.length - 1];
  if (!last || last.type !== 'ExpressionStatement') return null;
  const e = last.expression;
  const s = e.extra && e.extra.parenthesized ? last.start : e.start;
  const end = e.extra && e.extra.parenthesized ? src.lastIndexOf(')', last.end) + 1 : e.end;
  const text = src.slice(s, end);
  const comma = e.type === 'SequenceExpression' && !(e.extra && e.extra.parenthesized);
  const nl = /\/\/[^\n]*$/.test(text) ? '\n' : '';
  let head = src.slice(0, last.start);
  if (head.trim() && !/[;}\n]\s*$/.test(head)) head += ';';
  return head + call((comma ? '(' + text + ')' : text) + nl) + src.slice(last.end).replace(/^\s*;/, '');
}

const usesJobs = (s) => /\basync\b|\bawait\b|\bPromise\b|\.then\b|fromAsync|import\(/.test(s);

/** -> {body, async} or {why} */
function convert(c, wrapped) {
  const all = c.evals.map((e) => e.src).join('\n');
  for (const [why, re] of TESTS) if (re.test(c.rel)) return { why };
  if (MATH.test(all) && c.evals.some((e) => /\d\.\d{13,}/.test(e.out || ''))) return { why: APPROX };
  if (c.ends.size > 1) return { why: OWN };
  if (all.length > 60000 || c.evals.length > 250) return { why: OWN };
  if (all.includes('\ufffd')) return { why: OWN };
  for (const [why, re] of RULES) if (re.test(all)) return { why };
  if (/arguments,caller/.test(c.evals.map((e) => e.out).join())) return { why: RULES[2][0] };
  const n = c.evals.length, last = c.evals[n - 1];
  const jobs = usesJobs(all);
  if (jobs && n > 2) return { why: HOST };
  if (c.evals.slice(0, -1).some((e) => e.err !== undefined)) return { why: HOST };
  const strict = !!c.evals[0].strict;
  const out = [];
  try {
    c.evals.slice(0, -1).forEach((e, i) => {
      let t = null;
      if (i > 0 && !/^(?:undefined|\[object|function|class |\(|async )/.test(e.out)) {
        t = checked(e.src, (x) => `checkEval(${x}, ${lit(e.out)});`, wrapped);
      }
      out.push(t || e.src.replace(/\s*$/, '') + '\n;');
    });
    if (last.err !== undefined) {
      const m = ERR.exec(last.err);
      if (!m) return { why: OWN };
      if (jobs) return { why: HOST };
      // an error only until the engine gets decorators
      if (m[1] === 'SyntaxError' && /(?:^|[\s{=;])@\w|\baccessor\b/.test(last.src)) return { why: PROP };
      if (m[1] === 'SyntaxError') out.push(`checkThrows("SyntaxError", ${lit(last.src)});`);
      else { parse(last.src); out.push(`checkThrows("${m[1]}", function () {\n${last.src}\n});`); }
    } else if (jobs && n === 2) {
      const t = checked(last.src, (x) => `return ${x};`, wrapped);
      if (!t) return { why: HOST };
      out.push(`checkAsync(function () {\n${t}\n}, ${lit(last.out)});`);
    } else {
      const t = checked(last.src, (x) => `checkEval(${x}, ${lit(last.out)});`, wrapped);
      // A completion value that is not an expression's: evaluate the text.
      out.push(t || `checkEval(evalText(${lit(last.src)}), ${lit(last.out)});`);
    }
    const body = out.join('\n');
    const ast = parse(wrapped ? '(function () {\n' + body + '\n})();' : body);
    let deco = false;
    traverse(ast, { Decorator() { deco = true; } });
    if (deco) return { why: PROP };
    return { body, async: jobs && n === 2, strict, text: ERROR_TEXT.test(all), locale: LOCALE.test(all) };
  } catch (x) {
    return { why: HOST };
  }
}

function emit(root, id, rel, test, body) {
  const m = META[id], p = path.join(root, id, rel + '.js');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const h = `/*---\ndescription: ${m.source} ${test}\ninfo: source=${m.source} license=${m.lic} rev=${REV[id]}\n`;
  fs.writeFileSync(p, h + '---*/\n' + body + '\n');
}

// ------------------------------------------------------------------- modes
if (mode === 'cases') {
  // Complete harness tests: nothing here goes through curate_enginetests.py.
  let n = 0;
  for (const id of Object.keys(META)) {
    for (const [rel, cases] of load(id)) {
      cases.forEach((c, i) => {
        const r = convert(c, false);
        if (r.why) return;
        const p = path.join(outDir, 'enginetests/tests', id, rel, i + '.js');
        fs.mkdirSync(path.dirname(p), { recursive: true });
        fs.writeFileSync(p, `/*---\ndescription: case\nincludes: [host.js, embedded.js]\nflags: [${r.strict ? 'onlyStrict' : 'noStrict'}${r.async ? ', async' : ''}]\n---*/\n${r.body}\n;__ce.end(undefined${r.async ? ', $DONE' : ''});\n`);
        n++;
      });
    }
  }
  console.log(n, 'cases');
} else {
  // results: <engine>.enginetests.json of the case run
  const pass = new Map();
  for (const f of fs.readdirSync(resDir)) {
    const m = /^([\w-]+)\.enginetests\.json$/.exec(f);
    if (!m) continue;
    for (const r of JSON.parse(fs.readFileSync(path.join(resDir, f)))) {
      if (!r.result.pass) continue;
      const k = r.file.split('enginetests/tests/')[1];
      if (!pass.has(k)) pass.set(k, new Set());
      pass.get(k).add(m[1]);
    }
  }
  const drop = dropFile ? JSON.parse(fs.readFileSync(dropFile)) : {};
  const V8TEXT = new Set(['node', 'goquickjs', 'lumen']);  // engines that copy V8's messages
  const agreed = (id, key, { text, locale }) => {
    const by = [...(pass.get(key) || [])].filter((e) => e !== id.replace('-unit', ''));
    // Formatted text follows each engine's own locale data: ask for more agreement.
    if (by.length < (locale ? 4 : 2)) return CONS;
    return text && by.every((e) => V8TEXT.has(e)) ? MSG : null;
  };
  const exFile = path.join(outDir, '..', 'embedded-excluded.json'), stat = {};
  const excluded = process.env.ONLY && fs.existsSync(exFile) ? JSON.parse(fs.readFileSync(exFile)) : {};
  for (const k of Object.keys(excluded)) if (META[k.split('/')[0]]) delete excluded[k];
  for (const id of Object.keys(META)) {
    const s = stat[id] = { tests: 0, files: 0, cases: 0, kept: 0, why: {} };
    fs.rmSync(path.join(outDir, id), { recursive: true, force: true });
    for (const [rel, cases] of load(id)) {
      s.tests++;
      const sync = [], alone = [], whys = {};
      cases.forEach((c, i) => {
        s.cases++;
        const key = `${id}/${rel}/${i}.js`;
        let r = convert(c, false);
        const why = r.why || agreed(id, key, r) || drop[key];
        if (why && why !== 'alone') { whys[why] = (whys[why] || 0) + 1; s.why[why] = (s.why[why] || 0) + 1; return; }
        s.kept++;
        const w = r.async || r.strict || why === 'alone' ? { why: 1 } : convert(c, true);
        if (w.why) alone.push([i, r]); else sync.push([i, w, r]);
      });
      if (sync.length === 1) alone.push([sync[0][0], sync[0][2]]), sync.length = 0;
      const name = cases[0].test;
      const put = (rel2, body) => { emit(outDir, id, rel2, name, body); s.files++; };
      if (sync.length) {
        put(rel, sync.map(([i, w]) => `testCase(${i}, function () {\n${w.body}\n});`).join('\n\n'));
      }
      alone.forEach(([i, r]) => put(!sync.length && alone.length === 1 ? rel : rel + '-' + i,
        (r.strict ? '"use strict";\n' : '') + r.body));
      if (!sync.length && !alone.length) {
        const top = Object.entries(whys).sort((a, b) => b[1] - a[1])[0];
        excluded[`${id}/${rel}.js`] = { reason: top ? top[0] : HOST, detail: '' };
      }
    }
  }
  fs.writeFileSync(exFile, JSON.stringify(excluded));
  console.log(JSON.stringify(stat, null, 1));
}
