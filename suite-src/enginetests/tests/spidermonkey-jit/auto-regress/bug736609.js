/*---
description: jit auto-regress/bug736609.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-c7ef262e3024-linux
// Flags:
//
try {
    a = new ArrayBuffer(76);
    b = new Uint32Array(a);
    uneval()
    c = new Uint8Array(a);
    c.set(b)
} catch (e) {}

;__ce.end(undefined);
