/*---
description: jit basic/bug-826124.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = {};
function f() { y.prop; }
x.toStr = function () { f(); };
try {
    f();
} catch (e) { }
try {
    x.toStr();
} catch (e) { }
try {
    function f() { which = 2; }
    x.toStr();
} catch (e) { which = 1; }
assertEq(which, 2);

;__ce.end(undefined);
