/*---
description: jit basic/bug601398.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function () {
    try {} finally {
        {
            let z;
            return;
        }
    }
})()

;__ce.end(undefined);
