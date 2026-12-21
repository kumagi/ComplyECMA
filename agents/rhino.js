'use strict';
const CliAgent = require('../cli-agent');

// The shell defaults to its 2000s-era language version, without Promise,
// Symbol or Map. 200 is VERSION_ES6, what Rhino's own test262 run uses.
class RhinoAgent extends CliAgent {
  flags() { return ['-version', '200']; }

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
