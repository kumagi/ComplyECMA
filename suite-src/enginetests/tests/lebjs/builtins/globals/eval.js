/*---
description: lebjs builtins/globals/eval.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let x = 1;
Test.expect(x, eval('x'));
eval("let y = 2;")
Test.expectError("ReferenceError", "y is not defined", () => y);
;__ce.end(undefined);
