/*---
description: jit auto-regress/bug735936.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: parse
  type: SyntaxError
---*/
// |jit-test| error: SyntaxError
// Binary: cache/js-dbg-32-7e713db43d8d-linux
// Flags:
//
f = (function() {
    "use strict";
    [arguments] = eval()
})
