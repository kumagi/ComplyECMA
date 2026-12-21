/*---
description: jit basic/letTDZAfterInitializer.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function throwSomething() {
  throw "something";
}

try {
  // Use eval to force BINDNAME. Should throw "something" instead of the TDZ
  // ReferenceError.
  eval("x = throwSomething()");
  let x;
} catch (e) {
  assertEq(e, "something");
}

try {
  eval("x = 42");
  let x;
} catch (e) {
  assertEq(e instanceof ReferenceError, true);
}

;__ce.end(undefined);
