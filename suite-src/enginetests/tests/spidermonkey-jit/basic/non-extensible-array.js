/*---
description: jit basic/non-extensible-array.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function foo(x) {
  Object.seal(x);
  x[3] = 4;
  assertEq("" + x, "1,2,3");
}
foo([1,2,3]);

;__ce.end(undefined);
