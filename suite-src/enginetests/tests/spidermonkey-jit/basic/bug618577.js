/*---
description: jit basic/bug618577.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = new Uint32Array();
for (var i = 0; i < 100; i++)
    x[77] = x[77];

// Don't assert.

;__ce.end(undefined);
