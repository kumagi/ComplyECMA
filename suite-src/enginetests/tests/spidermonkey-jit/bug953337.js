/*---
description: jit bug953337.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
setJitCompilerOption("ion.warmup.trigger", 20);
Function.prototype.__proto__ = new Boolean({ get: function() {} }, {});
function g(x, y) {}
function f() {
    g.apply(this, arguments);
}
for (var i = 0; i < 130; ++i)
    f(i, i*2);

;__ce.end(undefined);
