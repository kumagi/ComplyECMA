/*---
description: jit arrow-functions/params-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// (a) => expr

var f = (a) => 2 * a;  // parens are allowed
assertEq(f(12), 24);
var g = (a, b) => a + b;
assertEq([1, 2, 3, 4, 5].reduce((a, b) => a + b), 15);

;__ce.end(undefined);
