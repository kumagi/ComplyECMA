/*---
description: jit auto-regress/bug640079.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error:ReferenceError

// Binary: cache/js-dbg-32-adc45b0a01c8-linux
// Flags: -m -n
//
eval("\
  x = evalcx('split');\
  evalcx(\"for(e in <x/>){}\" ,x)\
")
