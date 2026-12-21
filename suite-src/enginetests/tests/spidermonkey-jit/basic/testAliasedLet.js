/*---
description: jit basic/testAliasedLet.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    {
        let x, y, z;
        eval('x = 1; y = 2; z = 3');
        for (var i = 0; i < 10000; ++i) {
            assertEq(x, 1);
            assertEq(y, 2);
            assertEq(z, 3);
        }
    }
}
f();

;__ce.end(undefined);
