/*---
description: jit auto-regress/bug648729.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-d3215d1e985a-linux
// Flags: -m -n -a
//
(function() {
    for (let y in [0]) {
        return
    }
})()

;__ce.end(undefined);
