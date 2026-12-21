'use strict';
const CliAgent = require('../cli-agent');

// -w: compiler warnings go to stderr. Hermes' own test262 runner uses the
// same -X flags.
class HermesAgent extends CliAgent {
  flags({ module }) {
    return ['-Xintl', '-enable-eval', '-Xhermes-internal-test-methods', '-w',
      ...(module ? [] : ['-non-strict'])];
  }

  parseError(stderr, stdout) {
    const str = (stderr || '').replace(/^Uncaught /, '');
    const m = /^[^\n]*?:\d+:\d+: error: (.*)$/m.exec(str);
    if (m) return { name: 'SyntaxError', message: m[1], stack: [] };
    return super.parseError(str, stdout);
  }
}

module.exports = HermesAgent;
