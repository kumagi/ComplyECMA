/*---
description: jit basic/bug703818.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
Object.defineProperty(Array.prototype, "toString", {
    enumerable: true
})

;__ce.end(undefined);
