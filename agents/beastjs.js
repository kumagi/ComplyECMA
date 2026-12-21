'use strict';
// beastjs file.js — prebuilt static binary, runs file as a global (sloppy)
// script. No module support by design, so module-flagged tests fail honestly.
// Has print/console/Intl/Temporal; QuickJS-derived so eval/Function exist.
const CliAgent = require('../cli-agent');

class BeastJSAgent extends CliAgent {}

module.exports = BeastJSAgent;
