/*---
description: brimstone annexB/built-ins/RegExp/named_backreferences_before_groups.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert((new RegExp("\\k<a>(?<a>b)", "u")).test("b"));
assert((new RegExp("(?<a>\\k<a>b)", "u")).test("b"));

assert.throws(SyntaxError, () => new RegExp("\\k<a>b", "u"));