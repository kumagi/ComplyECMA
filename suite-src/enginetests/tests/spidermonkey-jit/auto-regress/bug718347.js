/*---
description: jit auto-regress/bug718347.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-64-49afabda6701-linux
// Flags: -m -n -a
//

this.__proto__ = newGlobal();
eval("(toLocaleString)();");
