/*---
description: brimstone regression/000009.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.throws(TypeError, () => String.raw());