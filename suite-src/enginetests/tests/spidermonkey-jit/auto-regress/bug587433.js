/*---
description: jit auto-regress/bug587433.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-32-89b775191b9d-linux
// Flags: -j
//
x = Proxy.create(function() {
  return {
    get: function() {}
  };
} ());
for (var a = 0; a < 6; ++a) {
  if (a == 3) {
    x > ""
  }
}
