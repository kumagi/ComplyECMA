/*---
description: jit basic/bug639128.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(o) { 
    Object.seal(o); 
}
gc();
if(2 != 2) {
    g = new f(g);
}
with({}) {
    f({});
}

;__ce.end(undefined);
