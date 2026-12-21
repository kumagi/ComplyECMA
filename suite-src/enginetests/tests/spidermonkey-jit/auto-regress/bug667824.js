/*---
description: jit auto-regress/bug667824.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-208160c856b7-linux
// Flags: -j
//
var x;
for (let a = 0; a < 8; a++) {
    Function.prototype()
}

;__ce.end(undefined);
