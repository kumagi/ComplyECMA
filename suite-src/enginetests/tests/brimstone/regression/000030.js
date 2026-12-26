/*---
description: brimstone regression/000030.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

// Force HasProperty true for holes
Array.prototype[1] = undefined;
Array.prototype[100] = undefined;

var a = new Array(20000);
a.push("one");
a.unshift("two");
a.unshift("three", "four");

assert.sameValue(a[0], "three");
assert.sameValue(a[1], "four");
assert.sameValue(a[2], "two");