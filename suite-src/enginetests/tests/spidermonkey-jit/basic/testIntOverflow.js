/*---
description: jit basic/testIntOverflow.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testIntOverflow() {
    // int32_max - 7
    var ival = 2147483647 - 7;
    for (var i = 0; i < 30; i++) {
        ival += 30;
    }
    return (ival < 2147483647);
}
assertEq(testIntOverflow(), false);

;__ce.end(undefined);
