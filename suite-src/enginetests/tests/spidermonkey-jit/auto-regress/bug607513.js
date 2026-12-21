/*---
description: jit auto-regress/bug607513.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-d253c44465ae-linux
// Flags:
//
Object.freeze(this);
try { eval('const q;') } catch(exc1) {}

;__ce.end(undefined);
