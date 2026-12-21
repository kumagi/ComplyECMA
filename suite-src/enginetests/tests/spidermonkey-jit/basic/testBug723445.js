/*---
description: jit basic/testBug723445.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var global = newGlobal();
global.eval("function f(b) { if (b) { new Error }; }");

function f(b) { global.f(b) }
function g(b) { f(b) }
function h() {
    for (var i = 0; i < 1000; ++i)
        g(i > 900);
}
h();

;__ce.end(undefined);
