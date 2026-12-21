'use strict';
const CliAgent = require('../cli-agent');

// The standalone `lumen` shell (crates/lumen, std only): native $262 and print.
// Uncaught errors go to stderr as `uncaught Name: message` with exit status 1;
// parse errors as `SyntaxError in <path>: message`.
class LumenAgent extends CliAgent {
  flags({ module }) { return module ? ['--module'] : []; }

  parseError(stderr, stdout) {
    const m = /^SyntaxError in .*?: (.*)$/m.exec(stderr || '');
    if (m) return { name: 'SyntaxError', message: m[1].trim(), stack: [] };
    return super.parseError(stderr, stdout);
  }
}

module.exports = LumenAgent;
