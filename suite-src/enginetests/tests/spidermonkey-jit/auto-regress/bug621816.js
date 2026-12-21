/*---
description: jit auto-regress/bug621816.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-250bf984b8bc-linux
// Flags: -j
//
for (let j=0; j<9; ++j) { var a = new Int8Array(); a[0] = 5; a[0]; }

;__ce.end(undefined);
