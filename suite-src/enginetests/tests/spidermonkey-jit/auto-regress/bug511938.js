/*---
description: jit auto-regress/bug511938.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-16baceea5fe2-linux
// Flags: -j
//
(function () {
    for (let x = 0; x < 4; ++x) {
        gczeal(2)
    }
})()

;__ce.end(undefined);
