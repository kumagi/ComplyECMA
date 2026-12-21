/*---
description: jit basic/testSlowNativeWithNullThis.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = 0
for (a = 0; a < 3; a++) {
    new ((function () {
        return Float64Array
    })())(x, 1)
}

;__ce.end(undefined);
