/*---
description: jit bug825379.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = this
y = {}
y.v = "";
[0, 0].forEach(function() {
    for (p in y) {
        x.eval("function f(){yield e}")
    }
});

;__ce.end(undefined);
