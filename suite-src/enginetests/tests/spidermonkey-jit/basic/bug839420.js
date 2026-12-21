/*---
description: jit basic/bug839420.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    var x = undefined;
    try {
	[1, 2, 3].map(x);
	assertEq(0, 1);
    } catch(e) {
	assertEq(e.toString().includes("x is not"), true);
    }

    try {
	[1, 2, 3].filter(x, 1, 2);
	assertEq(0, 1);
    } catch(e) {
	assertEq(e.toString().includes("x is not"), true);
    }
}
f();

;__ce.end(undefined);
