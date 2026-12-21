/*---
description: jit basic/testObjectVsPrototype.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testObjectVsPrototype() {
    function D() {}
    var b = D.prototype = {x: 1};
    var d = new D;
    var arr = [b, b, b, d];
    for (var i = 0; i < 4; i++)
        arr[i].x = i;

    d.y = 12;
    assertEq(d.x, 3);
}
testObjectVsPrototype();

;__ce.end(undefined);
