/*---
description: jit auto-regress/bug601070.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-82ff7c27fcb0-linux
// Flags:
//
var x = new Int32Array();
x.set(x);

;__ce.end(undefined);
