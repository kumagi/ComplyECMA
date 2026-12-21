/*---
description: jit basic/bug632901.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash when tracing
function f(o) {
    var prop = "arguments";
    f[prop] = f[prop];
}
for(var i = 0; i < 50; i++) {
    f();
}


;__ce.end(undefined);
