/*---
description: jit auto-regress/bug489040.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-c319b49e2880-linux
// Flags: -j
//
for (var y = 0; y < 2; ++y) { (/x/)[this] }

;__ce.end(undefined);
