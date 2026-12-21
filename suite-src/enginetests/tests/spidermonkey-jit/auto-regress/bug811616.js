/*---
description: jit auto-regress/bug811616.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-64-4e9567eeb09e-linux
// Flags: --ion-eager
//
"".replace(RegExp(), Array.reduce)
