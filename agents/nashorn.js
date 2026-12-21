'use strict';
// Replaces eshost's agent: its injected prelude used rest parameters, which
// Nashorn cannot parse, so every test failed before reaching its own code.
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class NashornAgent extends CliAgent {
  flags() { return ['--language=es6']; }

  parseError(stderr, stdout) {
    const s = stderr || '';
    const m = /^[^\n]*?:\d+(?::\d+)?:? (.*)$/m.exec(s);
    if (m && !/^[\w$]*(?:Error|Exception)\b/.test(m[1])) {
      if (this.lastExit && this.lastExit.code === 101) {
        return { name: 'SyntaxError', message: m[1], stack: [] };
      }
      if (/not yet implemented/.test(m[1])) return { name: 'Error', message: m[1], stack: [] };
      // Thrown non-Error objects only print as [object Object].
      return { name: 'Test262Error', message: m[1], stack: [] };
    }
    return super.parseError(s, stdout);
  }
}

// load({name, script}) evaluates a global script; indirect eval does not.
NashornAgent.runtime = genericRuntime(`
  var ld = g.load;
  $262.evalScript = function (code) { return ld({ name: "evalScript", script: String(code) }); };
`);

module.exports = NashornAgent;
