/*---
description: jit basic/bug854137.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert.
try {
    eval("function x(y = {\
        x: (7) ? 0 : yield(0)\
    }");
} catch (e) {}

;__ce.end(undefined);
