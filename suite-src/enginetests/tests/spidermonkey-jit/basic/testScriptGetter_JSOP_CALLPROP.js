/*---
description: jit basic/testScriptGetter_JSOP_CALLPROP.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = {_val: 'q',
	 get p() { return f; }};

function f() { return this._val; }

var g = '';
for (var i = 0; i < 9; i++)
    g += a.p();
assertEq(g, 'qqqqqqqqq');

;__ce.end(undefined);
