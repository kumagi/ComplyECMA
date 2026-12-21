/*---
description: jit basic/testLetOverridingArgs.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f1() { { let arguments = 42; return arguments } }
assertEq(f1(), 42);

function f2() { { let arguments; return arguments } }
assertEq(f2(), undefined);

;__ce.end(undefined);
