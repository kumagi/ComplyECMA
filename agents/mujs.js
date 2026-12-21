'use strict';
// MuJS: `mujs file.js`. Bans indirect eval at compile time -> evalScript unsupported.
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class MujsAgent extends CliAgent {}

MujsAgent.runtime = genericRuntime(null, { evalScript: 'unsupported' });

module.exports = MujsAgent;
