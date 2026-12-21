/*---
description: jit symbol/bug-1033856.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x, y) {
    return x == y;
}
f(1.1, 2.2);
for (var i=0; i<5; i++)
    f(1, Symbol());

;__ce.end(undefined);
