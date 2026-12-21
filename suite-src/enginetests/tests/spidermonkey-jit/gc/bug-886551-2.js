/*---
description: jit gc/bug-886551-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gc();
gcslice(1);
function isClone(a, b) {
        var rmemory = new WeakMap();
            rmemory.set(a,b);
}
isClone([]);

;__ce.end(undefined);
