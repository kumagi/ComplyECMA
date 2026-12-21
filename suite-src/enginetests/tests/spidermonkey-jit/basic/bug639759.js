/*---
description: jit basic/bug639759.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(2);
function f() {
    for(var i=0; i<10; i++) {
        [1, [1, 2, 3]];
        eval("");
    }
}
eval("Array(f() ? 0 : 1)");
eval("Array((eval(\"f()\")) ? true : eval(''))");

;__ce.end(undefined);
