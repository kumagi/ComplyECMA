'use strict';
// Replaces eshost's own agent, which ran module tests as scripts inside a
// vm context (395 of 1,201 module-code runs passed) and had no
// detachArrayBuffer or agent support.
const VmAgent = require('../vm-agent');

class NodeAgent extends VmAgent {
  runtimeFlags() { return ['--expose-gc', '--no-warnings']; }
}

module.exports = NodeAgent;
