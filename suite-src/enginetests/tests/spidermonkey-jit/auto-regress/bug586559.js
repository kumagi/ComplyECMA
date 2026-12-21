/*---
description: jit auto-regress/bug586559.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-32-805fd625e65f-linux
// Flags: -j
//
x = Proxy.create((function () {
    return {
        get: function () {}
    }
}()), Object.e)
Function("\
  for(var a = 0; a < 2; ++a) {\
    if (a == 0) {}\
    else {\
      x > x\
    }\
  }\
")()
