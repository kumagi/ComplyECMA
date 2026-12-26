/*---
description: lebjs builtins/String/String.prototype.toLowerCase.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect("ω", "ω".toLowerCase());
Test.expect("ω", "Ω".toLowerCase());
Test.expect("😀", "😀".toLowerCase());
Test.expect("foo", "foo".toLowerCase());
Test.expect("foo", "Foo".toLowerCase());
Test.expect("foo", "FOO".toLowerCase());
Test.expect("banana", ("b" + "a" + +"a" + "a").toLowerCase());
Test.expect("\u00DF", "\u00DF".toLowerCase());
Test.expect("\u0069\u0307", "\u0130".toLowerCase());
Test.expect("\uFB00", "\uFB00".toLowerCase());
Test.expect("\uFB01", "\uFB01".toLowerCase());
Test.expect("\uFB02", "\uFB02".toLowerCase());
Test.expect("\uFB03", "\uFB03".toLowerCase());
Test.expect("\uFB04", "\uFB04".toLowerCase());
Test.expect("\uFB05", "\uFB05".toLowerCase());
Test.expect("\uFB06", "\uFB06".toLowerCase());
Test.expect("\u1FB7", "\u1FB7".toLowerCase());
Test.expect("\u1FC7", "\u1FC7".toLowerCase());
Test.expect("\u1FF7", "\u1FF7".toLowerCase());
;__ce.end(undefined);
