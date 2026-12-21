/*---
description: jit auto-regress/bug488693.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-ec03b7905b5a-linux
// Flags: -j
//
(new Function("for (var x = 0; x < 2; ++x) { gczeal(2)} "))()

;__ce.end(undefined);
