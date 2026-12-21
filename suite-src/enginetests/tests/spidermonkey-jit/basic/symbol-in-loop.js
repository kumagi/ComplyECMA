/*---
description: jit basic/symbol-in-loop.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    return Object(Symbol());
}

for (var i = 0; i < 4; i++) {
    f();
    gc();
}

;__ce.end(undefined);
