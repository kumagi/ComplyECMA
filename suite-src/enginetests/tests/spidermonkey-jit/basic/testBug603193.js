/*---
description: jit basic/testBug603193.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g(code) {
  f = Function(code);
  for (a in f()) {}
}

/* Get call ic in a state to call CompileFunction for new functions. */
g()
g("(function(){})")
g()

/* Call generator with frame created by call ic + CompileFunction. */
g("yield")

;__ce.end(undefined);
