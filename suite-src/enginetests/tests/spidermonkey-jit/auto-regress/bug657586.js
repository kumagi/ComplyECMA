/*---
description: jit auto-regress/bug657586.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-8aa5d9272628-linux
// Flags: -m -n
//
(function() {
    with([]) {}
    Object.defineProperty([], "", {
        set: (function() {})
    })
})()

;__ce.end(undefined);
