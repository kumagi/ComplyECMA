/*---
description: jit basic/bug738846.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
    (function() {
        var m
        new ArrayBuffer()
        var _ = t
        var _2 = []
    }())
} catch (e) {}
try {
    for (y in [schedulegc(58)]) {
        m
    }
} catch (e) {}
try {
    (function() {
        true
    }())
} catch (e) {}
try {
    (function() {
        s
    }())
} catch (e) {}
try {
    e
} catch (e) {}
try {
    "" ()
} catch (e) {}
try {
    gc()
    s
} catch (e) {}
try {
    (function() {
        for (v of m) {}
    }())
} catch (e) {}
try {
    t
} catch (e) {}
try {
    (function() {
        "use strict";
        print(new function() {
            r
        }(this))
    }())
} catch (e) {}

;__ce.end(undefined);
