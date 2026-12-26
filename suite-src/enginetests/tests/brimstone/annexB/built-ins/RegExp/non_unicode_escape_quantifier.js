/*---
description: brimstone annexB/built-ins/RegExp/non_unicode_escape_quantifier.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert(/a\u{2}b/.test("auub"));
assert(/a\u{1,2}b/.test("aub"));
assert.sameValue(/a\u{2}b/.test("aub"), false);
assert.sameValue(/a\u{1,2}b/.test("auuub"), false);
