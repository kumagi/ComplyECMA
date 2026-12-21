/*---
description: jit basic/testCallApplySpeculationFailed.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function foo(n) { return n; }
foo.apply = function(a, b) { return b[0]; }
function bar(value) { return foo.apply(null, arguments); }
for (var i = 1 ; i < 4; i++)
  assertEq(bar(i), i);

;__ce.end(undefined);
