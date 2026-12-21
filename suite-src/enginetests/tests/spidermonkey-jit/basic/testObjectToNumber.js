/*---
description: jit basic/testObjectToNumber.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testObjectToNumber() {
    var o = {valueOf: () => -3};
    var x = 0;
    for (var i = 0; i < 10; i++)
        x -= o;
    return x;
}
assertEq(testObjectToNumber(), 30);

;__ce.end(undefined);
