/*---
description: jit basic/testApplyInterpretLowered2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

/* Make sure the interpreter can pop lowered frames pushed by CompileFunction. */

function recompile() {}

function bar() {
  for (var i = 0; i < 50; i++) {
    var foo = new Function("recompile(arguments[0] + " + i + "); return arguments[0]");
    assertEq(foo.apply(null, [i]), i);
  }
}
bar();

;__ce.end(undefined);
