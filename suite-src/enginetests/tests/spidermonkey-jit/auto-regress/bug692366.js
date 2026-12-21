/*---
description: jit auto-regress/bug692366.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-32536d199fcf-linux
// Flags:
//
try {
  Uint8Array.subarray(newGlobal());
} catch(exc1) {}

;__ce.end(undefined);
