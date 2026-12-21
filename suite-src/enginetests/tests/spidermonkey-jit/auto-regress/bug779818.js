/*---
description: jit auto-regress/bug779818.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-2169bca0c9a5-linux
// Flags: --ion-eager
//

var SECTION = "lexical-015";
(function() {
    for (var a = 0; a < 9; a++) {
        if (SECTION[a]) {
            while (arguments[a]) break;
        }
    }
})()

;__ce.end(undefined);
