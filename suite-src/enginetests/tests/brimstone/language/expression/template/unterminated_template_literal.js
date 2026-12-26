/*---
description: brimstone language/expression/template/unterminated_template_literal.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.throws(SyntaxError, () => eval('`'));
assert.throws(SyntaxError, () => eval('`$'));
assert.throws(SyntaxError, () => eval('`${'));
assert.throws(SyntaxError, () => eval('`${1'));
assert.throws(SyntaxError, () => eval('`${1}'));

// Backslash followed directly by EOF
assert.throws(SyntaxError, () => eval('`a\\'));

// Slow path
assert.throws(SyntaxError, () => eval('`a\\a'));
