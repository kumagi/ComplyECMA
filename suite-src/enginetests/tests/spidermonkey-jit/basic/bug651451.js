/*---
description: jit basic/bug651451.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = [2];
arr.pop();
arr[0] = 2;
assertEq(arr.length, 1);

;__ce.end(undefined);
