/*---
description: lebjs builtins/String/String.prototype.charCodeAt.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(65, "ABC".charCodeAt(0));
Test.expect(65, "ABC".charCodeAt());
Test.expect(NaN, "ABC".charCodeAt(-1));
Test.expect(NaN, "ABC".charCodeAt(3));
Test.expect(67, "ABC".charCodeAt("2"))
Test.expect(55297, "𐙽".charCodeAt(0))
Test.expect(56957, "𐙽".charCodeAt(1))
Test.expect(56957, "𐙽".charCodeAt(1))
Test.expect(55357, "👨‍👩‍👦".charCodeAt(0));
Test.expect(56424, "👨‍👩‍👦".charCodeAt(1));
Test.expect(8205, "👨‍👩‍👦".charCodeAt(2));
Test.expect(55357, "👨‍👩‍👦".charCodeAt(3));
Test.expect(56425, "👨‍👩‍👦".charCodeAt(4));
Test.expect(8205, "👨‍👩‍👦".charCodeAt(5));
Test.expect(55357, "👨‍👩‍👦".charCodeAt(6));
Test.expect(56422, "👨‍👩‍👦".charCodeAt(7));
Test.expect(70, "Foobar".charCodeAt(0))
Test.expect(111, "Foobar".charCodeAt(1))
Test.expect(111, "Foobar".charCodeAt(2))
Test.expect(98, "Foobar".charCodeAt(3))
Test.expect(97, "Foobar".charCodeAt(4))
Test.expect(114, "Foobar".charCodeAt(5))
Test.expect(NaN, "Foobar".charCodeAt(6))
Test.expect(NaN, "Foobar".charCodeAt(-1))
Test.expect(70, "Foobar".charCodeAt())
Test.expect(70, "Foobar".charCodeAt(NaN))
Test.expect(70, "Foobar".charCodeAt("foo"))
Test.expect(70, "Foobar".charCodeAt(undefined))
Test.expect(2, "😀".length);
Test.expect(55357, "😀".charCodeAt(0))
Test.expect(56832, "😀".charCodeAt(1))
Test.expect(NaN, "😀".charCodeAt(2))
;__ce.end(undefined);
