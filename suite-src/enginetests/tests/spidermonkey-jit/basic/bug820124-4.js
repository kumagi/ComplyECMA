/*---
description: jit basic/bug820124-4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert.
eval("\
    r = RegExp(\"(?!()(((!))))\", \"g\");\
    \"^\".replace(r, '');\
    r = (\"1+\")\
")
gc()
RegExp.$8

;__ce.end(undefined);
