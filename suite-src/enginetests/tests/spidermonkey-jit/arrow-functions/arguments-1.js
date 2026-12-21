/*---
description: jit arrow-functions/arguments-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// no 'arguments' binding in arrow functions

var arguments = [];
var f = () => arguments;
assertEq(f(), arguments);

;__ce.end(undefined);
