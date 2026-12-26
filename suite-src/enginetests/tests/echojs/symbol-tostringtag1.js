/*---
description: echojs symbol-tostringtag1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var a = {};
a[Symbol.toStringTag] = "foo";
console.log(a + "" === "[object foo]");

;__ce.end("true\n");
