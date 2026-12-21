/*---
description: jit basic/bug579740.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
    for (a = 0; a < 4; a++) {
        new Math.round(0).t
    }
}
catch (e) {}
/* Don't assert. */

;__ce.end(undefined);
