/*---
description: jit gc/bug-1161303.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x) {
    for (var i = 0; i < 100000; i++ ) {
        [(x, 2)];
        try { g(); } catch (t) {}
    }
}
f(2);

;__ce.end(undefined);
