/*---
description: jit basic/testModuloWithNegative1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testModuloWithNegative1() {
    var v = 0;
    for (var i = 0; i < 2; ++i) {
        c = v;
        v -= 1;
        for (var j = 0; j < 2; ++j)
            c %= -1;
    }
    return 1/c;
}
assertEq(testModuloWithNegative1(), -Infinity);

;__ce.end(undefined);
