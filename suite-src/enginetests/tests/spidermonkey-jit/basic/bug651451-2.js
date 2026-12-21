/*---
description: jit basic/bug651451-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = [1, 2, 3, 4, 5];
arr.length = 100;
arr.pop();
assertEq(arr.length, 99);
arr.pop();
assertEq(arr.length, 98);
;__ce.end(undefined);
