/*---
description: jit basic/bug561359-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (let z = 0; z < 2; z++) {
    with ({x: function () {}})
        f = x;
}

;__ce.end(undefined);
