'use strict';
// `bun file.js` transpiles the source and wraps it in a module function;
// going through node:vm hands the text to JavaScriptCore unchanged.
const VmAgent = require('../vm-agent');

class BunAgent extends VmAgent {}

module.exports = BunAgent;
