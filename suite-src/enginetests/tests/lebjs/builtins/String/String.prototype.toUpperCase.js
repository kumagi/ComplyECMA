/*---
description: lebjs builtins/String/String.prototype.toUpperCase.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect("Ω", "ω".toUpperCase());
Test.expect("Ω", "Ω".toUpperCase());
Test.expect("😀", "😀".toUpperCase());
Test.expect("FOO", "foo".toUpperCase());
Test.expect("FOO", "Foo".toUpperCase());
Test.expect("FOO", "FOO".toUpperCase());
Test.expect("BANANA", ("b" + "a" + +"n" + "a").toUpperCase());
Test.expect("\u0053\u0053", "\u00DF".toUpperCase());
Test.expect("\u0130", "\u0130".toUpperCase());
Test.expect("\u0046\u0046", "\uFB00".toUpperCase());
Test.expect("\u0046\u0049", "\uFB01".toUpperCase());
Test.expect("\u0046\u004C", "\uFB02".toUpperCase());
Test.expect("\u0046\u0046\u0049", "\uFB03".toUpperCase());
Test.expect("\u0046\u0046\u004C", "\uFB04".toUpperCase());
Test.expect("\u0053\u0054", "\uFB05".toUpperCase());
Test.expect("\u0053\u0054", "\uFB06".toUpperCase());
Test.expect("\u0399\u0308\u0301", "\u0390".toUpperCase());
Test.expect("\u03A5\u0308\u0301", "\u03B0".toUpperCase());
Test.expect("\u0391\u0342\u0399", "\u1FB7".toUpperCase());
Test.expect("\u0397\u0342\u0399", "\u1FC7".toUpperCase());
Test.expect("\u03A9\u0342\u0399", "\u1FF7".toUpperCase());
;__ce.end(undefined);
