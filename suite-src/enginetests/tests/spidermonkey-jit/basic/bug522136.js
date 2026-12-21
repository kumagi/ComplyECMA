/*---
description: jit basic/bug522136.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var Q = 0;
var thrown = false;
try {
   (function f(i) { Q = i; if (i == 200000) return; f(i+1); })(1)
} catch (e) {
    thrown = true;
}

// Exact behavior of recursion check depends on which JIT we use.
assertEq(thrown && Q > 3500, true);

;__ce.end(undefined);
