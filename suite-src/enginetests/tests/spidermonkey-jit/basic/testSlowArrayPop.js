/*---
description: jit basic/testSlowArrayPop.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testSlowArrayPop() {
    var a = [];
    for (var i = 0; i < 9; i++)
        a[i] = [0];
    a[8].__defineGetter__("0", function () { return 'xyzzy'; });

    var last;
    for (var i = 0; i < 9; i++)
        last = a[i].pop();  // reenters interpreter in getter
    return last;
}
assertEq(testSlowArrayPop(), 'xyzzy');

;__ce.end(undefined);
