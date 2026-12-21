/*---
description: jit basic/testScriptGetter_JSOP_GETTHISPROP.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = {
    get p() { return 11; },
    test: function () {
	var s = 0;
	for (var i = 0; i < 9; i++)
	    s += this.p;
	assertEq(s, 99);
    }};
a.test();

;__ce.end(undefined);
