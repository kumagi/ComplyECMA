/*---
description: jit basic/bug601401.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
{
    let e;
    with({}) try {} catch (x) {} finally {
        { let y; }
    }
}

;__ce.end(undefined);
