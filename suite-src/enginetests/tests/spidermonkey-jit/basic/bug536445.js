/*---
description: jit basic/bug536445.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x;
var str = "a";
assertEq(str.charCodeAt(Infinity) | 0, 0);
for (var i = 0; i < 10; ++i)
  x = str.charCodeAt(Infinity) | 0;
assertEq(x, 0);
for (var i = 0; i < 10; ++i)
  x = str.charCodeAt(Infinity);
assertEq(x | 0, 0);


;__ce.end(undefined);
