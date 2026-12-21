/*---
description: jit arrow-functions/arguments-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// 'arguments' is lexically scoped in arrow functions

var args, g;
function f() {
    g = () => arguments;
    args = arguments;
}
f();
assertEq(g(), args);

;__ce.end(undefined);
