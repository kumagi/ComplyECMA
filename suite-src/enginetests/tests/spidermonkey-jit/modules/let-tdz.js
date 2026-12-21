/*---
description: jit modules/let-tdz.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [module]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| module; error:ReferenceError
foo = 1;
let foo;
