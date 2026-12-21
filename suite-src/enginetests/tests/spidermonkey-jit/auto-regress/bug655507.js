/*---
description: jit auto-regress/bug655507.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-e09e209d988e-linux
// Flags: -m -n -a
//
a = new Array;
a[2] = "2";
a[1];

;__ce.end(undefined);
