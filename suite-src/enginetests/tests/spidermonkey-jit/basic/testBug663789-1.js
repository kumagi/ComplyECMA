/*---
description: jit basic/testBug663789-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    a = arguments;
    return a[0] - a[1];
}

[1,2,3,4].sort(f);

;__ce.end(undefined);
