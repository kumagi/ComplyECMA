/*---
description: brimstone built-ins/RegExp/stack_overflow.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.throws(RangeError, () => /a(?:x|){1000000000,1000000001}b/.exec("axxb"));
assert.throws(RangeError, () => /a(?=(?:x|){1000000000,1000000001})b/.exec("axxb"));