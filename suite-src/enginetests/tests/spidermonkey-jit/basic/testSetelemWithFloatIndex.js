/*---
description: jit basic/testSetelemWithFloatIndex.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x, a = {};
for (var i = 0; i < 9; i++)
    x = a[-3.5] = "ok";
assertEq(x, "ok");

;__ce.end(undefined);
