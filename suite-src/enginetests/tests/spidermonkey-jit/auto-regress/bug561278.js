/*---
description: jit auto-regress/bug561278.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-fe937d72a9ce-linux
// Flags:
//
x = Iterator([])
for (z in x) {}
(function() {
    for (l in function() {}) {}
} ())
for (z in x) {}

;__ce.end(undefined);
