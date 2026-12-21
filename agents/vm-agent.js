// vm-agent.js — base of the Node.js and Bun agents: runs every test through
// host-vm.cjs (see there) instead of as a CommonJS file.
'use strict';
const fs = require('fs');
const path = require('path');
const CliAgent = require('./cli-agent');

class VmAgent extends CliAgent {
  runtimeFlags() { return []; }

  flags({ module }) {
    return [...this.runtimeFlags(), CliAgent.launcher, module ? 'module' : 'script'];
  }

  async evalScript(code, options) {
    if (!this.typed) {
      // Fixtures are .js ES modules; without this they load as CommonJS.
      fs.mkdirSync(this.tempDir, { recursive: true });
      fs.writeFileSync(path.join(this.tempDir, 'package.json'), '{"type":"module"}');
      this.typed = true;
    }
    return super.evalScript(code, options);
  }
}
VmAgent.runtime = '';

module.exports = VmAgent;
