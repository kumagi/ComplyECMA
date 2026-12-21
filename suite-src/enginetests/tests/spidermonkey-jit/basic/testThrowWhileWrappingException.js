/*---
description: jit basic/testThrowWhileWrappingException.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var caught = false;
try {
    evalcx("eval(\"throw<x/>\")", Function.a)
} catch (e) {
    caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
