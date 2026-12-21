/*---
description: jit basic/testObjectToString.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testObjectToString() {
    var o = {toString: () => "foo"};
    var s = "";
    for (var i = 0; i < 10; i++)
        s += o;
    return s;
}
assertEq(testObjectToString(), "foofoofoofoofoofoofoofoofoofoo");

;__ce.end(undefined);
