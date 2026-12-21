/*---
description: jit basic/testMethodWriteBarrier2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function C() {
    this.m = function () {};  // JSOP_SETMETHOD
}

var a = [new C, new C, new C, new C, new C, new C, new C, new C, new C];
var b = [new C, new C, new C, new C, new C, new C, a[8],  new C, new C];

var thrown = 'none';
try {
    for (var i = 0; i < 9; i++) {
	a[i].m();
	b[i].m = 0.7;  // MethodWriteBarrier required here
    }
} catch (exc) {
    thrown = exc.name;
}
assertEq(thrown, 'TypeError');

;__ce.end(undefined);
