/*---
description: jit auto-regress/bug496245.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-64-9d6f5ab54933-linux
// Flags:
//
(function(a){ 1(function(){delete a;}); })();
