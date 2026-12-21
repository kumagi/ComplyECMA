/*---
description: jit basic/bug851635.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

gcPreserveCode()
try {
    eval("({a1:1});e i")
} catch (e) {}
gc()
eval("({a1:1})")

;__ce.end(undefined);
