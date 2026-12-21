/*---
description: jit basic/bug817002.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gc()
evalcx("\
    if (!(\"gcslice\" in this))\
      gcslice = function() { };\
    array = new Uint8Array;\
    t0 = array.subarray();\
    gcslice(12); \
    array.subarray();\
    gc();\
    gc();\
    array.subarray().a = 1;\
    gc();",
newGlobal(''))

;__ce.end(undefined);
