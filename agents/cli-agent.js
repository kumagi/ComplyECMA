// cli-agent.js — common base of every ComplyECMA engine agent (installed to
// eshost/lib/). It answers one question the same way for every engine: did
// the script finish, and if not, which error class did it throw?
//
//   * Success is the exit status, not silence. Shells echo completion values,
//     print warnings, or report ignored promise rejections; none of those
//     make a test262 test fail.
//   * The error class is read from wherever the shell puts it ("Uncaught
//     exception: SyntaxError: ...", "Error:\n 0: SyntaxError: ...").
//     Taking the first word instead turned ~4,500 correct early errors per
//     engine into failures.
'use strict';

const path = require('path');
const ConsoleAgent = require('./ConsoleAgent');
const inception = require('./inception');
const { genericRuntime } = require('./runtime-lib');

// eslint-disable-next-line no-control-regex
const ANSI = /\x1b\[[0-9;]*m/g;
const NAME = '[A-Za-z_$][\\w$]*(?:Error|Exception)';
// "SyntaxError: msg", "TypeError", "Test262Error { message: 'x' }"
const CLASSED = new RegExp(`(?:^|[\\s:(])(${NAME})(?::[ \\t]*([^\\n]*)|(?=\\s*\\{|\\s*$))`, 'm');
// Directives, comments and blank space before the first statement.
const PROLOGUE = /^(?:"[^\r\n"]*"|'[^\r\n']*'|[\s;]+|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*/;
const UNHANDLED = /^\s*(?:Possibly unhandled promise rejection|A promise was rejected without)/;

class CliAgent extends ConsoleAgent {
  // Subclasses list the arguments for a run; `file` is appended by eshost.
  flags(/* { module, async } */) { return []; }

  async evalScript(code, options = {}) {
    if (!this.baseArgs) this.baseArgs = this.args.slice();
    this.args = this.baseArgs.concat(this.flags(options));
    const result = await super.evalScript(code, options);
    return this.judge(result, options);
  }

  // Same splice as ConsoleAgent.compile (prelude after the directive
  // prologue), minus re-parsing the prelude with recast for every test.
  compile(code) {
    const Class = this.constructor;
    if (!Object.prototype.hasOwnProperty.call(Class, 'prelude')) {
      Class.prelude = Class.runtime
        ? inception(Class.runtime.replace(/\/\*[\s\S]*?\*\//g, '')
          .replace(/^\s*\/\/.*$/gm, '').replace(/\s+/g, ' '))
        : '';
    }
    if (!Class.prelude) return code;
    const prologue = PROLOGUE.exec(code)[0];
    return prologue + Class.prelude + code.slice(prologue.length);
  }

  judge(result, options) {
    const exit = this.lastExit || {};
    const ok = this.succeeded(exit, result);
    if (ok) {
      result.error = null;
      result.stderr = '';
      if (!options.async) result.stdout = '';
      return result;
    }
    result.error = this.parseError(result.stderr, result.stdout) || {
      name: 'Error',
      message: exit.signal ? `killed by ${exit.signal}` : `exit status ${exit.code}`,
      stack: [],
    };
    return result;
  }

  succeeded(exit, result) {
    if (exit.signal) return false;
    if (exit.code === 0) return true;
    return UNHANDLED.test(result.stderr || '');
  }

  parseError(stderr, stdout) {
    const text = `${stderr || ''}\n${stdout || ''}`.replace(ANSI, '').trim();
    if (!text) return null;
    const m = text.match(CLASSED);
    if (m) {
      // Objects print as `Test262Error {\n  message: "x" }` in some shells.
      const shown = m[2] === undefined && /^\s*\{\s*message: (['"])([\s\S]*?)\1/.exec(text.slice(m.index + m[0].length));
      return { name: m[1], message: (m[2] || (shown && shown[2]) || '').trim(), stack: [] };
    }
    return { name: 'Error', message: text.split('\n')[0].slice(0, 300), stack: [] };
  }

  get tempDir() {
    return this.out || this[Symbol.for('tp')];
  }
}

CliAgent.runtime = genericRuntime();
CliAgent.hostDir = __dirname;
CliAgent.launcher = path.join(__dirname, 'host-vm.cjs');

module.exports = CliAgent;
