'use strict';
const fs = require('fs');
const CliAgent = require('../cli-agent');

// --test262-object provides the native $262. Module specifiers may only
// resolve below the root, which defaults to the working directory.
class BoaAgent extends CliAgent {
  flags({ module }) {
    return ['--test262-object', ...(module ? ['--module'] : [])];
  }

  async evalScript(code, options) {
    fs.mkdirSync(this.tempDir, { recursive: true });
    this.cpOptions = { cwd: this.tempDir };
    return super.evalScript(code, options);
  }

  parseError(stderr, stdout) {
    // Thrown errors are described on stdout, parse errors on stderr.
    const thrown = /^Uncaught Error: /m.test(stdout || '');
    return thrown
      ? super.parseError(stdout.slice(stdout.search(/^Uncaught Error: /m)).replace(/^Uncaught Error: /, ''), '')
      : super.parseError(stderr, '');
  }
}

module.exports = BoaAgent;
