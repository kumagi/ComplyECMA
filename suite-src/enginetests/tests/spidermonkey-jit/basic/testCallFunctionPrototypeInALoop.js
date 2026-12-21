/*---
description: jit basic/testCallFunctionPrototypeInALoop.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x;
for (var a = 0; a < 8; a++) {
    Function.prototype()
}

;__ce.end(undefined);
