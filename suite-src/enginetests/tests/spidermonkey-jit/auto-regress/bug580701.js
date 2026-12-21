/*---
description: jit auto-regress/bug580701.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-7c6f62fcbd91-linux
// Flags: -m
//
for (let c in []) {
    c = 0
}(eval)()

;__ce.end(undefined);
