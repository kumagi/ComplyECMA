/*---
description: lebjs expression/member-expression.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(3, "123".length);
Test.expect(3, "123"  .           length);
Test.expect(3,
    "123"
        .length
);
Test.expect(3, "123"["length"])
Test.expect(3, "123"   [ "length" ] )
Test.expect(3, "123"["len"+ "gth"])
;__ce.end(undefined);
