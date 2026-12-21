/*---
description: jit basic/testScriptGetter_JSOP_GETPROP.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = {get p() { return 11; }};

function f() { return a; }

var g = 0;
for (var i = 0; i < 9; i++)
    g += f().p;
assertEq(g, 99);

;__ce.end(undefined);
