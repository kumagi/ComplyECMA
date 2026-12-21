/*---
description: jit auto-regress/bug710192.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: Error
---*/
// |jit-test| error:Error

// Binary: cache/js-dbg-64-63bff373cb94-linux
// Flags: -m -n -a
//

function f(a, b, c) {
    arguments[('4294967295')] = 2;
}
assertEq(f(1), "1234");
