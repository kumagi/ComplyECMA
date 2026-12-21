/*---
description: jit auto-regress/bug662132.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-6d423e5f2e48-linux
// Flags: -m -n
//
gczeal()
let n = {}
let o = {}
for (let i = 0; i < 5; i++) {
    Array();
    for (let j = 0; j < 7; j++) {
        o.__defineSetter__("", function() {})
        o.p3 = 1
        delete o.p3
    }
}

;__ce.end(undefined);
