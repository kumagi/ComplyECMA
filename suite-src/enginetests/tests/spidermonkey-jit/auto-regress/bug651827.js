/*---
description: jit auto-regress/bug651827.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-1fe03044bfeb-linux
// Flags: -m -n -a
//
try {
    function x() {}
} catch(e) {}
switch (undefined) {
    case(y) = Infinity:
}

;__ce.end(undefined);
