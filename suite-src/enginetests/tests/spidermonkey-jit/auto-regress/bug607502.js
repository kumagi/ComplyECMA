/*---
description: jit auto-regress/bug607502.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-d253c44465ae-linux
// Flags: -m
//
function q() { ++i; }
var i = 0;
Object.freeze(this);
q();
q();

;__ce.end(undefined);
