/*---
description: jit basic/testArrayPushPop.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testArrayPushPop() {
    var a = [], sum1 = 0, sum2 = 0;
    for (var i = 0; i < 10; ++i)
        sum1 += a.push(i);
    for (var i = 0; i < 10; ++i)
        sum2 += a.pop();
    a.push(sum1);
    a.push(sum2);
    return a.join(",");
}
assertEq(testArrayPushPop(), "55,45");

;__ce.end(undefined);
