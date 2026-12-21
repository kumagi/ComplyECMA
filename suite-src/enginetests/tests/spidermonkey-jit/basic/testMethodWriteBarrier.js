/*---
description: jit basic/testMethodWriteBarrier.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = {p: 0.1, m: function(){}};
x.m();  // the interpreter brands x
for (var i = 0; i < 9; i++)
    x.p = 0.1;

;__ce.end(undefined);
