/*---
description: jit basic/bug1091757.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
    (function() {
	let a = 3;
	let XY = XY;
	return function() { return a; };
    })();
    assertEq(0, 1);
} catch(e) {
    assertEq(e instanceof ReferenceError, true);
    assertEq(e.message.includes("XY"), true);
}

;__ce.end(undefined);
