/*---
description: jit auto-regress/bug580694.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-7c6f62fcbd91-linux
// Flags: -m
//
function f3() {
    try {
        v = f()
    } catch (r) {}
}
function f1(a, t) {
    f2(f, a)
}
function f2() {
    u = uneval()
}
f = (function () {
    Proxy((function () {})(gc()), [])
})
a = ""
f1()
f3(f, a)

;__ce.end(undefined);
