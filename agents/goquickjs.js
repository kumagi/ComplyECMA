'use strict';
const CliAgent = require('../cli-agent');

// tools/goquickjs-run: go-quickjs with the host functions of its own test262
// runner. Native $262 and print; errors as `Uncaught Name: message`, exit status 1.
class GoQuickJSAgent extends CliAgent {
  flags({ module }) { return module ? ['--module'] : []; }
}

module.exports = GoQuickJSAgent;
