/*---
description: lebjs statement/variables.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let a = 10;
Test.expect(a, 10);
let b = a + a;
Test.expect(b, 20);
let c = b + a;
Test.expect(c, 30);
Test.expectError("ReferenceError", "foo is not defined", () => foo(bar));
Test.expectError("ReferenceError", "bar is not defined", () => "Not Callable"(bar));
;__ce.end(undefined);
