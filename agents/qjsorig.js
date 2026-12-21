'use strict';
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class QJSOrigAgent extends CliAgent {
  flags({ module }) {
    return ['--std', '--no-unhandled-rejection', module ? '-m' : '--script'];
  }

  parseError(stderr, stdout) {
    // Objects that do not inherit from Error print as `{ message: "boom" }`;
    // in test262 that is always a Test262Error.
    const m = /^\{ message: "?(.*?)"? \}/m.exec(stderr || '');
    if (m) return { name: 'Test262Error', message: m[1], stack: [] };
    return super.parseError(stderr, stdout);
  }
}

// std.evalScript runs a real global script; indirect eval would not create
// global let/const bindings. --std is only needed to reach it.
QJSOrigAgent.runtime = genericRuntime(`
  if (typeof g.std === "object") {
    var ev = g.std.evalScript;
    $262.evalScript = function (code) { return ev(String(code)); };
    delete g.std; delete g.os; delete g.bjson;
  }
`);

module.exports = QJSOrigAgent;
