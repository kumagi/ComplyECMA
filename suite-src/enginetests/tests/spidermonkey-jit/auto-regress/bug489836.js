/*---
description: jit auto-regress/bug489836.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-1a1611bb1063-linux
// Flags: -j
//
var e;
function w(f, y) {
    e = 2 * f;
    for (var i = 0; i < 1; i++) {
    }
}
for (var u = 0; u < 4; ++u) {
    w(undefined, 0);
    w(1, (2) * 2);
}

;__ce.end(undefined);
