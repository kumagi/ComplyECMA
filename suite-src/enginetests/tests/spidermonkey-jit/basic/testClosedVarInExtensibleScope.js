/*---
description: jit basic/testClosedVarInExtensibleScope.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function runTest() {
  if (Math) {
    function createTester(options) {
      return function() {
        return options.blah;
      };
    }

    return createTester({blah:"bar"});
  }
}

assertEq(runTest()(), "bar");

;__ce.end(undefined);
