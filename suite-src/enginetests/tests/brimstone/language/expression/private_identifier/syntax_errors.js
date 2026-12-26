/*---
description: brimstone language/expression/private_identifier/syntax_errors.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.throws(SyntaxError, () => eval('#'));