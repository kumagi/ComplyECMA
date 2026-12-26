/*---
description: lebjs builtins/String/String.prototype.toString.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect("", "".toString());
Test.expect("hello world", "hello world".toString());
Test.expect("😀", "😀".toString());
Test.expect("😀😀😀", "😀😀😀".toString());
;__ce.end(undefined);
