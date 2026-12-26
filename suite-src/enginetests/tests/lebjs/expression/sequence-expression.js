/*---
description: lebjs expression/sequence-expression.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(2, (1,2))
Test.expect("b", ("a", "c", "b"))
let i = 0;
Test.expect(2, (i++, i++, i))
;__ce.end(undefined);
