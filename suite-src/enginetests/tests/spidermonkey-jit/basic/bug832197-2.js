/*---
description: jit basic/bug832197-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert.
try {
    var r = evalcx("new RegExp(\"\",\"\")", w);
    var s = "";
    (s.search(r))(x)
} catch (e) {}
    r = /()()()()/;
try {
    for (let x = 0; x < 3; ++x) {
        gc()
    }
} catch (e) {}
var w

;__ce.end(undefined);
