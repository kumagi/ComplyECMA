/*---
description: sm ecma/Array/array-length-set-during-for-in.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var a = [0, 1];
var iterations = 0;
for (var k in a) {
  iterations++;
  a.length = 1;
}
assertEq(iterations, 1);

if (typeof reportCompare === "function")
  reportCompare(true, true);

;__ce.end(undefined);
