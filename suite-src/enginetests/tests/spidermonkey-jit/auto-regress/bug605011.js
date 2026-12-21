/*---
description: jit auto-regress/bug605011.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-47a8311cf0bb-linux
// Flags:
//
function g(x, n) {
  for (var i = 0; i < n; ++i) {
    x = {
      a: x
    };
  }
  return x;
}
try {
  d = g(0, 672);
} catch(exc1) {}
(function() {
  try {
    gczeal(2)(uneval(this))
  } catch(exc2) {}
})()

;__ce.end(undefined);
