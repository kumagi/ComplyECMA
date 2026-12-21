/*---
description: jit basic/testGrowDenseArray.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testGrowDenseArray() {
    var a = new Array();
    for (var i = 0; i < 10; ++i)
        a[i] |= 5;
    return a.join(",");
}
assertEq(testGrowDenseArray(), "5,5,5,5,5,5,5,5,5,5");

;__ce.end(undefined);
