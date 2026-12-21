/*---
description: jit basic/testDeepBail1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testDeepBail1() {
    var y = [1,2,3];
    for (var i = 0; i < 9; i++)
        "" in y;
}
testDeepBail1();

;__ce.end(undefined);
