/*---
description: jit basic/bug606083.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// vim: set ts=8 sts=4 et sw=4 tw=99:
function f(L) {
    do {
     L: for (var i = 0; i < L; i++) {
            break L;
        }
    } while (0);
}
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);
f(1);

;__ce.end(undefined);
