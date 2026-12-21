'use strict';
const CliAgent = require('../cli-agent');

class JerryScriptAgent extends CliAgent {
  flags({ module }) {
    return ['--test262-object', ...(module ? ['-m'] : [])];
  }
}

module.exports = JerryScriptAgent;
