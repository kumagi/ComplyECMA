/*---
description: jit basic/syntax-error-function-body-eof.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var caught = false;
try {
  new Function("switch (x) {} }");
} catch (e) {
  assertEq(e instanceof SyntaxError, true);
  assertEq(e.message.startsWith("unexpected garbage after function body, starting with '}'") == -1, false);
  caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
