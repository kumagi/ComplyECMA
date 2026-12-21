/*---
description: jit basic/bug739694-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
    ({
        f: evalcx("evalcx(\"e\",newGlobal())",
                  newGlobal())
    })
} catch (e) {}
gc()
gc()

;__ce.end(undefined);
