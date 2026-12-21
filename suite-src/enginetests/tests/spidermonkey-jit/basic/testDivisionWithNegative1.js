/*---
description: jit basic/testDivisionWithNegative1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testDivisionWithNegative1() {
    for (var i = 3; i >= 0; --i)
        c = i / -1;
    return 1/c;
}
assertEq(testDivisionWithNegative1(), -Infinity);

;__ce.end(undefined);
