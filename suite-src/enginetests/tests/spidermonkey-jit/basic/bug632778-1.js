/*---
description: jit basic/bug632778-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    "use strict";
}
g = new Proxy(f, {});
Object.defineProperty(g, "arguments", {set: function(){}});

;__ce.end(undefined);
