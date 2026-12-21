/*---
description: jit basic/testIntFloor.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testIntFloor() {
    var a;
    for (var x = 0; x < 3; ++x) {
	a = Math.floor('')
    }
    return a;
}
assertEq(testIntFloor(), 0)

;__ce.end(undefined);
