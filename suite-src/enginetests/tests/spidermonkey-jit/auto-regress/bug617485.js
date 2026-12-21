/*---
description: jit auto-regress/bug617485.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: SyntaxError
---*/
// |jit-test| error:SyntaxError

// Binary: cache/js-dbg-64-4c1fbfcf1d0d-linux
// Flags:
//
Iterator(evalcx('#2=*'))
