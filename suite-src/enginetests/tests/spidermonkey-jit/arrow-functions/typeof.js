/*---
description: jit arrow-functions/typeof.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// The typeof an arrow function is "function".

assertEq(typeof (() => 1), "function");
assertEq(typeof (a => { return a + 1; }), "function");

;__ce.end(undefined);
