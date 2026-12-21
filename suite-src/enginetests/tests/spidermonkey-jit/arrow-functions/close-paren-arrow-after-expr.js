/*---
description: jit arrow-functions/close-paren-arrow-after-expr.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var caught = false;
try {
  eval("1\n)=>");
} catch (e) {
  assertEq(e instanceof SyntaxError, true);
  caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
