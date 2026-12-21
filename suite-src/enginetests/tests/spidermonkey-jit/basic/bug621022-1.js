/*---
description: jit basic/bug621022-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x) {
    delete arguments[0];
    undefined != arguments[0];
    undefined == arguments[0];
    undefined != arguments[0];
    undefined === arguments[0];
}

for(var i=0; i<20; i++) {
    f(1);
}

// Don't assert.


;__ce.end(undefined);
