'use strict';
const CliAgent = require('../cli-agent');

// GraalJS's native launcher. The options are those its own test262 runner
// (Test262Runnable.java) switches on for the tests of these features; here they
// are on for every test (the last one is ours). test262-mode supplies the native $262.
class GraalJSAgent extends CliAgent {
  flags({ module }) {
    return ['--experimental-options', '--js.test262-mode', '--js.ecmascript-version=staging',
      '--js.temporal', '--js.shadow-realm', '--js.source-phase-imports',
      '--js.explicit-resource-management', '--js.error-stack-accessor',
      '--js.global-arguments=false', // the launcher's own global; test262 checks there is none
      ...(module ? ['--module'] : [])];
  }
}

module.exports = GraalJSAgent;
