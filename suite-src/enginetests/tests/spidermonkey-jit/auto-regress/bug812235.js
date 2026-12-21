/*---
description: jit auto-regress/bug812235.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-a37525d304d9-linux
// Flags: --ion-eager
//
gc()
schedulegc(this)
gcslice(3)
function f() {
    this["x"] = this["x"] = {}
}
new f()

;__ce.end(undefined);
