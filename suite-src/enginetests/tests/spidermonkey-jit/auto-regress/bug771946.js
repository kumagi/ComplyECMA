/*---
description: jit auto-regress/bug771946.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-221f1a184f67-linux
// Flags:
//
new Date().setFullYear(Math.cos(1))

;__ce.end(undefined);
