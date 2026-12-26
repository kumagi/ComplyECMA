/*---
description: brimstone language/comment/html_comment_disallowed.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.throws(SyntaxError, () => eval('<!-- comment'));
assert.throws(SyntaxError, () => eval('--> comment'));
