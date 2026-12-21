/*---
description: jit arguments/rest-underflow.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(a, b, c, ...rest) {
    assertEq(a, 1);
    assertEq(b, undefined);
    assertEq(c, undefined);
    assertEq(Array.isArray(rest), true);
    assertEq(rest.length, 0);
    assertEq(Object.getPrototypeOf(rest), Array.prototype);
}
f(1);

;__ce.end(undefined);
