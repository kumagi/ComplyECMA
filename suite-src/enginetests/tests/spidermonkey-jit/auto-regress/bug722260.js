/*---
description: jit auto-regress/bug722260.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-8a59519e137e-linux
// Flags:
//

var m = new Map;
var key = -((/\u0024/ ).x);
var v = {};
m.set(key,v);

;__ce.end(undefined);
