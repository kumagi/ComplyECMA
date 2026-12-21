/*---
description: jit basic/testStringIncrement.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a, b;

function f(str) {
    var n;
    var k;
    for (var i = 0; i < 18; ++i) {
	n = str;
	k = n++;
	if (k) { }
    }
    return [k, n];
}

[a, b] = f("10");
assertEq(a, 10);
assertEq(b, 11);

[a, b] = f("5");
assertEq(a, 5);
assertEq(b, 6);

;__ce.end(undefined);
