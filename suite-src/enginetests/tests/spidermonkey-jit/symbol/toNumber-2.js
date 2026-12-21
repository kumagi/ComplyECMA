/*---
description: jit symbol/toNumber-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error: ReferenceError
function eq(e, a) {
    passed = (a == e);
}
function f(e, a) {
    fail();
    eq(e, a);
}
try {
    f();
} catch (exc1) {}
eq(.1, .1);
var sym = Symbol("method");
evaluate("f(test, sym, 0)", {isRunOnce:true});
