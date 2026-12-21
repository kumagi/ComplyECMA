/*---
description: jit auto-regress/bug486139.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-023cb4350567-linux
// Flags:
//
uneval((function(){([z] = []).y >>= x}));

;__ce.end(undefined);
