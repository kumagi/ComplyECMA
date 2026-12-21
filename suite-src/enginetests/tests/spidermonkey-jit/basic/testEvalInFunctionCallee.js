/*---
description: jit basic/testEvalInFunctionCallee.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x,y) {
    eval("assertEq(arguments.callee, f)");
}
f(1,2);

;__ce.end(undefined);
