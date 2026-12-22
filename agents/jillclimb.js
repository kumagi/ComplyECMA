'use strict';
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

// tools/jillclimb-run: jillclimb with the host of its own conformance suite (native
// $262, agents, modules). Errors as `Uncaught Name: message`, exit status 1.
class JillclimbAgent extends CliAgent {
  evalScript(test, options) {
    // Its host starts agents, and lets the main one block, only when asked to,
    // and then without a module loader.
    const code = typeof test === 'object' ? test.contents : test;
    this.agents = /\$262\.agent\b|\bAtomics\.wait\b/.test(code);
    this.cannotBlock = Boolean(test.attrs && test.attrs.flags && test.attrs.flags.CanBlockIsFalse);
    return super.evalScript(test, options);
  }

  flags({ module }) {
    return [...(module ? ['--module'] : []), ...(this.agents ? ['--agents'] : []),
      ...(this.cannotBlock ? ['--cannot-block'] : [])];
  }
}

// The native print takes strings only.
JillclimbAgent.runtime = genericRuntime(`
  var line = g.print;
  g.print = function () {
    var s = "", i;
    for (i = 0; i < arguments.length; i++) { s += (i ? " " : "") + String(arguments[i]); }
    line(s);
  };
`);

module.exports = JillclimbAgent;
