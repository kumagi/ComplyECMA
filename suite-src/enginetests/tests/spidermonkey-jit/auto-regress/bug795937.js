/*---
description: jit auto-regress/bug795937.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-895f66c4eada-linux
// Flags:
//

var g = newGlobal();
new Proxy(g, {});

;__ce.end(undefined);
