/*---
description: jit symbol/truthiness.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 9; i++)
    assertEq(Symbol() ? 1 : 0, 1, "symbols are truthy");

var a = [0, 0, 0, 0, 0, Symbol(), Symbol()];
var b = [];
function f(i, v) {
    b[i] = v ? "yes" : "no";
}
for (var i = 0; i < a.length; i++)
    f(i, a[i]);
assertEq(b[b.length - 3], "no");
assertEq(b[b.length - 2], "yes");
assertEq(b[b.length - 1], "yes");

;__ce.end(undefined);
