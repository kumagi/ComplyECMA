/*---
description: brimstone regression/000012.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.sameValue(Math.abs(-2147483648), 2147483648);
