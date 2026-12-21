/*---
description: jit basic/testBug668479.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function a() {
    with(a) eval("arguments[0]");
} a();

;__ce.end(undefined);
