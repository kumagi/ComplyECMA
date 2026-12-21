/*---
description: jit basic/testAtomize.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testAtomize() {
    x = {};
    for (var i = 0; i < 65536; ++i)
	x[String.fromCharCode(i)] = 1;
    var z = 0;
    for (var p in x)
	++z;
    return z;
}
assertEq(testAtomize(), 65536)

;__ce.end(undefined);
