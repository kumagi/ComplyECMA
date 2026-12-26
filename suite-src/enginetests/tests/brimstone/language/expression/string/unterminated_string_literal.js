/*---
description: brimstone language/expression/string/unterminated_string_literal.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

// Fast paths
assert.throws(SyntaxError, () => eval('"'));
assert.throws(SyntaxError, () => eval("'"));
assert.throws(SyntaxError, () => eval('"a'));
assert.throws(SyntaxError, () => eval('"a\n"'));

// Backslash followed directly by EOF
assert.throws(SyntaxError, () => eval('"\\'));

// Slow paths
assert.throws(SyntaxError, () => eval('"a\\a'));
assert.throws(SyntaxError, () => eval('"a\\a\n"'));
assert.throws(SyntaxError, () => eval('"a\\a\\'));

