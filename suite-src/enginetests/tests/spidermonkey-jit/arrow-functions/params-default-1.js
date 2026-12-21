/*---
description: jit arrow-functions/params-default-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Parameter default values work in arrow functions

var f = (a=0) => a + 1;
assertEq(f(), 1);
assertEq(f(50), 51);

;__ce.end(undefined);
