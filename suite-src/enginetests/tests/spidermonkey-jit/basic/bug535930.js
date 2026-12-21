/*---
description: jit basic/bug535930.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function () {
    p = function () {
        Set()
    };
    var Set = function () {};
    for (var x = 0; x < 5; x++) {
        Set = function (z) {
            return function () {
                [z]
            }
        } (x)
    }
})()

/*
 * bug 535930, mistakenly generated code to GetUpvar and crashed inside the call.
 * so don't crash.
 */


;__ce.end(undefined);
