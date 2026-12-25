'use strict';
const CliAgent = require('../cli-agent');

// The shell defaults to its 2000s-era language version, without Promise,
// Symbol or Map. 250 is VERSION_ECMASCRIPT, what Rhino's own test262 run uses.
class RhinoAgent extends CliAgent {
  flags() { return ['-version', '250']; }

  // Since 1.8 rejections nobody handled are listed on stdout and make the exit status 3.
  // As for the other engines, they do not fail a test.
  succeeded(exit, result) {
    if (super.succeeded(exit, result)) return true;
    const rest = (result.stdout || '').replace(/^Unhandled rejected promise: .*\n?/gm, '');
    if (exit.code !== 3 || rest === result.stdout || (result.stderr || '').trim()) return false;
    result.stdout = rest;
    return true;
  }

  parseError(stderr, stdout) {
    const s = stderr || '';
    if (/Compilation produced \d+ syntax error/.test(s)) {
      const m = /^js: "[^"]*", line \d+: (.*)$/m.exec(s);
      return { name: 'SyntaxError', message: m ? m[1] : '', stack: [] };
    }
    return super.parseError(s.replace(/^js: "[^"]*", line \d+: /, '')
      .replace(/^(?:js: )?(?:exception from )?uncaught JavaScript (?:throw|runtime exception): /, ''), stdout);
  }
}

module.exports = RhinoAgent;
