/*---
description: jit basic/bug797495.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
  // Don't assert.
  options("strict_mode");
  var f = Function("for(w in\\");
} catch (e) {
}

;__ce.end(undefined);
