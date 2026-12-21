/*---
description: jit basic/bug641563.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: SyntaxError
---*/
// |jit-test| error: SyntaxError;
Function("(x)\nfor(var b,x in")

