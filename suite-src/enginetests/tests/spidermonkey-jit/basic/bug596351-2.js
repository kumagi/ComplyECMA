/*---
description: jit basic/bug596351-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [onlyStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError

"use strict"
var g = newGlobal();

g.eval("bar = {}; Object.freeze(bar);");
g.bar.a = 4;
