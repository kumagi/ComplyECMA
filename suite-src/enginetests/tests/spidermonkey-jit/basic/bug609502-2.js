/*---
description: jit basic/bug609502-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 9; i++) {
    Math.abs(-2147483648)
}

// Don't assert

;__ce.end(undefined);
