/*---
description: jit basic/bug652060.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = -false;
var y = -0;
assertEq(-x === x, true);
assertEq(-x === y, true);
assertEq(-y !== y, false);

assertEq(-x == x, true);
assertEq(-x == y, true);
assertEq(-y != y, false);

;__ce.end(undefined);
