// shells.js — agents for the engines built through tools/zoo. Their command lines
// differ only in details, so one table holds them all; agents/<id>.js (host type <id>)
// just picks a row. Installed to eshost/lib/.
//
//   module   arguments that run a file as a module (none: it cannot, or goes by .mjs)
//   mjs      module tests need the extension .mjs
//   args     arguments of every run
//   failed   for shells that end with status 0 whatever happens: an error looks like this
//   loud     the same, for shells that write to stderr only then
//   syntax   how a syntax error looks where the shell does not name its class
//   prefix   what the shell puts before every printed line
//   stderr   it prints to stderr
//   noise    what it prints besides
//   reason   where the message is when the class is found elsewhere, such as in a stack trace
//   rewrite  [pattern, replacement] ...: from its way of showing an error to the usual one
//   head     source that has to come first of all
//   lines    its parser needs the line ends of the prelude
//   plain    Object.defineProperty ends the program there, even inside try
//   edit     [text, replacement] ...: lines of our own shared test code (corpus/harness) that would
//            keep every test from starting; never the test itself
//   extra, native   see runtime-lib.js
'use strict';

const CliAgent = require('./cli-agent');
const { genericRuntime } = require('./runtime-lib');
const inception = require('./inception');

const SHELLS = {
  ant: { mjs: true, noise: /^\s*\d+ \| .*$/gm },  // it quotes the source line
  brimstone: { args: ['--expose-test-262', '--expose-gc', '--annex-b'], module: ['-m'],
    // its own print is silent
    extra: 'var con = g.console, conLog = con.log; g.print = function (s) { conLog.call(con, String(s)); };' },
  chakracore: { args: ['-test262'], module: ['-module'], loud: true },
  dmdscript: { noise: /^\d+ source files$|^dmdscript\.script\.ScriptException@\S+: /gm, syntax: /^\S+\(\d+\) : Error: /m },
  echojs: {},
  engine262: { mjs: true, module: ['--module'] },
  escargot: { module: ['--module'] },
  'fastschema-qjs': { module: ['--module'] },
  hako: { module: ['--module'] },
  jint: { module: ['--module'] },
  'js-interpreter': {},
  kodjodevf: { module: ['--module'] },
  // eslint-disable-next-line no-control-regex
  lebjs: { failed: /^(?:\x1b\[\d+m)?(?:Uncaught |[A-Za-z.]*(?:Error|Exception|NotImplemented)\b)/m, syntax: /^ParserNotImplemented/m, lines: true, plain: true },
  libjs: { args: ['--use-test262-global', '--disable-ansi-colors'], module: ['-m'],
    // "[TypeError] message", and test262's own error as a plain object
    rewrite: [[/^\[(\w+)\] /gm, '$1: '], [/^Uncaught exception: \n(?:Object|Test262Error)\s*\{.*?"?message"?: "(.*?)".*$/gm, 'Test262Error: $1'], [/^Uncaught exception: \n/gm, '']] },
  'modernc-quickjs': { module: ['--module'] },
  // refuses a program in which eval is called directly
  mquickjs: { edit: [['return eval(code);  // agents/shells.js edits this line', 'return (1, eval)(code);']] },
  niljs: { module: ['--module'] },
  njs: { module: ['-m'] },
  nocturnejs: { failed: /^error: /m, reason: /^error: (.*)$/m, syntax: /^error: .*:\d+:\d+$/m },
  otto: { syntax: /^\(anonymous\): Line \d+:\d+ /m },
  porffor: {
    // it binds the name console when it compiles; a declaration makes it look at ours
    edit: [['})();\n// agents/shells.js edits this line', '})();\nvar console = __ce.console;']], module: ['--module'], head: 'function print() { var s = ""; for (var i = 0; i < arguments.length; i++) s += (i ? " " : "") + String(arguments[i]); console.log(s); } ' },
  primjs: { module: ['--module'] },
  quanta: { module: ['--module'] },
  qv4: { module: ['--module'], prefix: 'js: ', stderr: true },
  sobek: { mjs: true, module: ['--module'] },
  ssrlive: { module: ['--module'] },
  starlingmonkey: { module: ['--module'], prefix: 'Log: ' },
  sval: {},
  syoyo: { syntax: /^Parse error in file/m },
  wine: { syntax: /JScript compilation error/ },
  xs: { module: ['-m'] },
  yantra: {},
  yavashark: { mjs: true, syntax: /^error: /m },
  // eslint-disable-next-line no-control-regex
  // Function.prototype.call.call ends the process.
  zhuzilin: { edit: [['indirect = call.call(sSlice, "abc", 1) === "bc";', '']], failed: /\x1b\[1;31m/, syntax: /ParserError: / },
};

module.exports = function shell(id) {
  const row = SHELLS[id];
  const edits = (row.edit || []).concat(row.plain ? [['var dp = Object.defineProperty;', 'var dp = null;']] : []);
  class ShellAgent extends CliAgent {
    flags({ module }) {
      return [...(row.args || []), ...(module ? row.module || [] : row.script || [])];
    }

    compile(code) {
      const Class = this.constructor;
      for (const [a, b] of edits) code = code.replace(a, () => b);
      if (row.head && !Object.prototype.hasOwnProperty.call(Class, 'prelude')) { super.compile(''); Class.prelude = row.head + Class.prelude; }
      if (row.lines && !Object.prototype.hasOwnProperty.call(Class, 'prelude')) {
        Class.prelude = `${inception(Class.runtime.replace(/\/\*[\s\S]*?\*\//g, '')).replace(/^\s*\/\/.*$/gm, '')}\n`;
      }
      return super.compile(code);
    }

    judge(result, options) {
      if (row.noise) for (const s of ['stdout', 'stderr']) result[s] = (result[s] || '').replace(row.noise, '');
      if (row.rewrite) result.stderr = row.rewrite.reduce((t, [a, b]) => t.replace(a, b), result.stderr || '');
      if (row.stderr) result.stdout = `${result.stdout || ''}${result.stderr || ''}`;
      if (row.prefix && result.stdout) result.stdout = result.stdout.split('\n').map((l) => (l.startsWith(row.prefix) ? l.slice(row.prefix.length) : l)).join('\n');
      return super.judge(result, options);
    }

    succeeded(exit, result) {
      if (!super.succeeded(exit, result)) return false;
      if (row.loud && /\S/.test(result.stderr || '')) return false;
      return !row.failed || !row.failed.test(`${result.stderr || ''}\n${result.stdout || ''}`);
    }

    parseError(stderr, stdout) {
      const error = super.parseError(stderr, stdout);
      if (error && error.name !== 'SyntaxError' && row.syntax && row.syntax.test(`${stderr || ''}\n${stdout || ''}`)) error.name = 'SyntaxError';
      const why = error && !error.message && row.reason && row.reason.exec(`${stderr || ''}\n${stdout || ''}`);
      if (why) error.message = why[1];
      return error;
    }
  }
  if (row.mjs) ShellAgent.MODULE_EXTENSION = '.mjs';
  if (row.plain) {
    ShellAgent.runtime = genericRuntime().replace('if (!("IsHTMLDDA" in $262))', 'if (false)')
      .replace(/Object\.defineProperty\(g, "\$262"[^;]*;/, 'g.$262 = $262;');
  }
  if (row.extra || row.native) ShellAgent.runtime = genericRuntime(row.extra || '', { native: row.native });
  return ShellAgent;
};
module.exports.ids = Object.keys(SHELLS);
