/*---
description: brimstone regression/000020.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert(/(?<=a)b/u.test("abc😀"));
