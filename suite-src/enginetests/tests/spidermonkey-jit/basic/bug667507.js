/*---
description: jit basic/bug667507.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (i = 0; i < 10; i++) {
    Object.defineProperty({}, "", {
        get: function() {}
    })
    gc()
}

;__ce.end(undefined);
