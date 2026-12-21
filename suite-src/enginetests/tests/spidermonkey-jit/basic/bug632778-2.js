/*---
description: jit basic/bug632778-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
obj = new Proxy(Number.bind(), {});
Object.defineProperty(obj, "caller", {set: function () {}});

;__ce.end(undefined);
