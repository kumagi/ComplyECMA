/*---
description: jit basic/bug657245.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var length = 4294967295;
var array1 = Array(length);
array1.pop();

;__ce.end(undefined);
