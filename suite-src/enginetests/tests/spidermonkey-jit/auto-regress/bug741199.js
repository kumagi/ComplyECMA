/*---
description: jit auto-regress/bug741199.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-e96d5b1f47b8-linux
// Flags: --ion-eager
//

var a = new Array(1000 * 100);
var i = a.length;
while (i-- != 0) {}
gc();
(({ }).break--);

;__ce.end(undefined);
