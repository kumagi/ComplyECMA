/*---
description: jit auto-regress/bug655950.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-32e8c937a409-linux
// Flags: -m -n
//
function f() {
    try {
        (new {
            x: function() {}
        }.x)();
    } catch (e) {}
}
for (var i = 0; i<10000; i++) {
    f();
}

;__ce.end(undefined);
