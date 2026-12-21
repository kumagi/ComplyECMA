'use strict';
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

// host_args is `eval -n` (sloppy by default, like every other engine).
class NovaAgent extends CliAgent {
  flags({ module }) {
    return ['--expose-internals', ...(module ? ['-m'] : [])];
  }
}
NovaAgent.runtime = genericRuntime('', { native: 'g.__nova__' });

module.exports = NovaAgent;
