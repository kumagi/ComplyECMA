/*---
description: lebjs expression/unaryexpression.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(0-5, -5);
Test.expect(false, !true);
Test.expect(true, !false);
Test.expect(false, !!false);
Test.expect(true, !!!false);
;__ce.end(undefined);
