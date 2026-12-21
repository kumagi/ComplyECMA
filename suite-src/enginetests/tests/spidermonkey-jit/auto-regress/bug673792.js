/*---
description: jit auto-regress/bug673792.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error:ReferenceError

// Binary: cache/js-dbg-32-8c7adf094b8e-linux
// Flags:
//
a = {}.__proto__
gc(evalcx('split'))
