'use strict';
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class KieselAgent extends CliAgent {
  flags({ module }) { return module ? ['--module'] : []; }
}
KieselAgent.runtime = genericRuntime('', { native: 'g.Kiesel' });

module.exports = KieselAgent;
