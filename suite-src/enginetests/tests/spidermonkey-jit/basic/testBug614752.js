/*---
description: jit basic/testBug614752.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
Object.prototype.apply = Function.prototype.apply;
({}).apply(null, null);                         // don't assert
