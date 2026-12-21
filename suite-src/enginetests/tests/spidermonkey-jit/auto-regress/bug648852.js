/*---
description: jit auto-regress/bug648852.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-64-d3215d1e985a-linux
// Flags: -m -n -a
//
var toString = 1;
VERSION = "";
function startTest() {
    if (version) if (VERSION == "ECMA_1") {}
}
var VERSION = this;
startTest();
