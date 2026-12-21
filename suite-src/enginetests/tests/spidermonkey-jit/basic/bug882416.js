/*---
description: jit basic/bug882416.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: SyntaxError
---*/
// |jit-test| error: SyntaxError
Error.prototype.toString = Function;
evaluate("n f", {
    noScriptRval: true,
    saveFrameChain: true
});
