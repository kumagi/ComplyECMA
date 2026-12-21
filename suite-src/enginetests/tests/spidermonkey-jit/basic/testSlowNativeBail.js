/*---
description: jit basic/testSlowNativeBail.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testSlowNativeBail() {
    var a = ['0', '1', '2', '3', '+'];
    try {
	for (var i = 0; i < a.length; i++)
	    new RegExp(a[i]);
	assertEq(true, false);
    } catch (exc) {
        assertEq(exc instanceof SyntaxError, true);
    }
}
testSlowNativeBail();

;__ce.end(undefined);
