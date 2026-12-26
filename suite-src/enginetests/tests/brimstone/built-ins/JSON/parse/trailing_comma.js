/*---
description: brimstone built-ins/JSON/parse/trailing_comma.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.throws(SyntaxError, () => JSON.parse('{"a":1,}'));
assert.throws(SyntaxError, () => JSON.parse('{"a":1 ,}'));

assert.throws(SyntaxError, () => JSON.parse('[1,]'));
assert.throws(SyntaxError, () => JSON.parse('[1 ,]'));