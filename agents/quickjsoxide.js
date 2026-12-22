'use strict';
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

// quickjs-oxide's qjs, built with its test262-host feature: --test262 defines the
// project's own $262. Errors as `Name: message` on stderr, exit status 1.
class QuickJSOxideAgent extends CliAgent {
  flags({ module }) { return ['--test262', module ? '--module' : '--script']; }

  // Objects that are not errors are printed without their class. In these suites
  // that is Test262Error: `{ message: "...", stack: "..." }`.
  parseError(stderr, stdout) {
    const m = /^\{ message: ("(?:[^"\\]|\\.)*")/m.exec(stderr || '');
    if (!m) return super.parseError(stderr, stdout);
    let message = m[1];
    try { message = JSON.parse(message); } catch (e) { message = message.slice(1, -1); }
    return { name: 'Test262Error', message, stack: [] };
  }
}

// Two of its hooks only throw: createRealm (one realm per runtime, by design) and
// $262.agent (only the project's own test262 runner has agents). Both count as
// missing, as for every engine whose shell lacks them.
QuickJSOxideAgent.runtime = genericRuntime(`
  var missing = function (name) {
    return function () { throw new Error("$262.agent." + name + " is not supported by this engine"); };
  };
  var agent = $262.agent = {}, hooks = ["start", "broadcast", "getReport", "sleep", "monotonicNow"], h;
  for (h = 0; h < hooks.length; h++) { agent[hooks[h]] = missing(hooks[h]); }
  $262.createRealm = function () { throw new Error("$262.createRealm is not supported by this engine"); };
`);

module.exports = QuickJSOxideAgent;
