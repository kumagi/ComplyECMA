/*---
description: jit basic/folding-bug767660.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var j, w;
if (j && w && w && true) {}

;__ce.end(undefined);
