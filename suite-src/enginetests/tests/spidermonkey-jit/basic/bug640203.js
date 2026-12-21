/*---
description: jit basic/bug640203.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x = [,].splice(0);
assertEq(x[0], undefined);

;__ce.end(undefined);
