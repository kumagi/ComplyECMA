/*---
description: jit basic/testFunApplyOverflow.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g(x,y) {
    return x + y;
}

function f(x) {
    return g.apply(null, arguments);
}

for (var i = 0; i < 100; ++i)
    assertEq(f(i, 1), i+1);

;__ce.end(undefined);
