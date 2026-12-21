'use strict';
// QuickJS-NG qjs. The CLI has no $262 (that lives in its separate
// run-test262 binary), so the generic runtime supplies one.
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class QJSAgent extends CliAgent {
  flags({ module }) { return ['--std', module ? '--module' : '--script']; }
}

// std.evalScript runs a real global script; indirect eval would not create
// global let/const bindings. --std is only needed to reach it.
QJSAgent.runtime = genericRuntime(`
  if (typeof g.std === "object") {
    var ev = g.std.evalScript;
    $262.evalScript = function (code) { return ev(String(code)); };
    delete g.std; delete g.os; delete g.bjson;
  }
`);

module.exports = QJSAgent;
