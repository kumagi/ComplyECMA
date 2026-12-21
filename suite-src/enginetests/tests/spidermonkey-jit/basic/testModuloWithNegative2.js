/*---
description: jit basic/testModuloWithNegative2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(v, e) {
    for (var i = 0; i < 9; i++)
        v %= e;
    return v;
}
f(0, 1);
assertEq(f(-2, 2), -0);

;__ce.end(undefined);
