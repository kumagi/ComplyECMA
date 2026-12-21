/*---
description: jit auto-regress/bug568281.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-64-9ca0a738a8ad-linux
// Flags:
//
__defineSetter__("x", Array.reduce)
x = Proxy.create(function() {},
this.watch("x",
function() {
  yield
}))
