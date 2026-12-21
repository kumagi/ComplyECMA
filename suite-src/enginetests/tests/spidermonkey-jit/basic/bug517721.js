/*---
description: jit basic/bug517721.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
    for (var j = 0; j < 2; ++j) {
        if (j == 1) {
            ++(null[2]);
        }
    }
} catch(e) {
}

;__ce.end(undefined);
