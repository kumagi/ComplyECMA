/*---
description: jit basic/syntax-error-throw.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var caught = false;
try {
  new Function("throw;");
} catch (e) {
  assertEq(e instanceof SyntaxError, true);
  assertEq(e.message.startsWith("throw statement is missing an expression") == -1, false);
  caught = true;
}
assertEq(caught, true);

caught = false;
try {
  new Function("throw\n1;");
} catch (e) {
  assertEq(e instanceof SyntaxError, true);
  assertEq(e.message.startsWith("no line break is allowed between 'throw' and its expression") == -1, false);
  caught = true;
}
assertEq(caught, true);

caught = false;
try {
  new Function("throw}");
} catch (e) {
  assertEq(e instanceof SyntaxError, true);
  assertEq(e.message.startsWith("throw statement is missing an expression") == -1, false);
  caught = true;
}
assertEq(caught, true);

caught = false;
try {
  new Function("throw");
} catch (e) {
  assertEq(e instanceof SyntaxError, true);
  assertEq(e.message.startsWith("throw statement is missing an expression") == -1, false);
  caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
