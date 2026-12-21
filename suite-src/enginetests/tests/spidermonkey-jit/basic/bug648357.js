/*---
description: jit basic/bug648357.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = [1, 2, 3, 4, 5, 6, 7, 8];
x.pop();
x.push(9);

;__ce.end(undefined);
