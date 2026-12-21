/*---
description: jit auto-regress/bug785576.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-29ca472bf2d2-linux
// Flags: -m -n -a
//
sandbox = newGlobal('')
evalcx("x=[]", sandbox)
evalcx("\
  x[0] = this;\
  Object.defineProperty(x, 0, {})\
", sandbox)
gc()
evalcx("x.shift()", sandbox)

;__ce.end(undefined);
