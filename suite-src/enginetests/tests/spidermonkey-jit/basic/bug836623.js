/*---
description: jit basic/bug836623.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

x = []
Object.defineProperty(x, 4, {
    configurable: true
})
Array.prototype.pop.call(x)
for (let y = 0; y < 9; ++y) {
    Object.defineProperty(x, 7, {
        configurable: true,
        enumerable: (y != 2),
        writable: true
    })
}

;__ce.end(undefined);
