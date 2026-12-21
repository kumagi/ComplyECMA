/*---
description: jit auto-regress/bug912379.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
s = newGlobal();
evalcx("\
    try { \
        throw StopIteration;\
    } catch(a) {\
        x = a;\
    } \
    new Proxy(x, {});\
", s);
evalcx("\
    n = x;\
", s);

;__ce.end(undefined);
