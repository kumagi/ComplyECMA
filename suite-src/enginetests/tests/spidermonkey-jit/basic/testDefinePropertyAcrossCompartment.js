/*---
description: jit basic/testDefinePropertyAcrossCompartment.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = evalcx('');
Object.defineProperty(a, "", ({
    get: function() {},
}))
gc()

// don't crash

;__ce.end(undefined);
