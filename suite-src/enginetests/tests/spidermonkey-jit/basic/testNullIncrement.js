/*---
description: jit basic/testNullIncrement.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    var n;
    var k;
    for (var i = 0; i < 18; ++i) {
	n = null;
	k = n++;
	if (k) { }
    }
    return [k, n];
}

var [a, b] = f();
assertEq(a, 0);
assertEq(b, 1);

;__ce.end(undefined);
