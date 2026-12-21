/*---
description: jit basic/testWeirdThingsInFunctionConstructor.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var f = new Function('x', 'var f = 3; if (x) function f() {}; return f');
assertEq(f(false), 3);
assertEq(typeof f(true), "function");

var f = new Function('x', '"use strict"; x = 3; return arguments[0]');
assertEq(f(42), 42);

;__ce.end(undefined);
