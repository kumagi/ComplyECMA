/*---
description: jit basic/bug561279.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
{
    let y;
    eval('eval("for (z = 0; z < 6; z++) a = z;")');
}

;__ce.end(undefined);
