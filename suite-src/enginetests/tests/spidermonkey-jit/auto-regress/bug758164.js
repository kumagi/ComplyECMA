/*---
description: jit auto-regress/bug758164.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-407632130d1b-linux
// Flags:
//

gc();
evaluate("gcslice(1);");

;__ce.end(undefined);
