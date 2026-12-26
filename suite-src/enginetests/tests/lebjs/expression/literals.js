/*---
description: lebjs expression/literals.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect("abc", "abc");
Test.expect("abc\
def\
", "abcdef");
Test.expect(10, 10);
Test.expect(1.2345, 1.2345);
Test.expect(true, true);
Test.expect(false, false);
Test.expect(null, null);
Test.expect(undefined, undefined);
;__ce.end(undefined);
