/*---
description: jit parser/bug-844805-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Constant folding does not affect strict delete.

function f(x) {
    "use strict";

    // This senseless delete-expression is legal even in strict mode. Per ES5.1
    // 11.4.1 step 2, it does nothing and returns true.
    return delete (1 ? x : x);
}
assertEq(f(), true);

;__ce.end(undefined);
