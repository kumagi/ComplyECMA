/*---
description: jit basic/evaluate-catchTermination.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Test evaluate's catchTermination option.

var x = 0;
assertEq(evaluate('x = 1; terminate(); x = 2;', { catchTermination: true }),
         "terminated");
assertEq(x, 1);

;__ce.end(undefined);
