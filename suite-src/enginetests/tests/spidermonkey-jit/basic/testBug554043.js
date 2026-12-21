/*---
description: jit basic/testBug554043.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function () {
    for (var a = 0; a < 5; a++) {
        print(-false)
        assertEq(-false, -0.0);
    }
})()

;__ce.end(undefined);
