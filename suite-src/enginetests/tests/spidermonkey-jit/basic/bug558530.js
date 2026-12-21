/*---
description: jit basic/bug558530.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// There's no assertEq() here;  the test is just that it doesn't crash.
(function () {
    new function () {}
}());
[function () {}]
gc()
for (z = 0; z < 6; ++z) {
    x = []
}
for (w in [0]) {
    x._ = w
}
gc()


;__ce.end(undefined);
