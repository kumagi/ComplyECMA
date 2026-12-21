'use strict';
// AWS LLRT. Scripts go through host-eval.cjs (see there); module tests run as
// files, renamed to .mjs so that LLRT detects them.
const path = require('path');
const CliAgent = require('../cli-agent');

class LLRTAgent extends CliAgent {
  flags({ module }) {
    return module ? [] : [path.join(CliAgent.hostDir, 'host-eval.cjs')];
  }
}

LLRTAgent.MODULE_EXTENSION = '.mjs';

module.exports = LLRTAgent;
