/*---
description: yantra es5/String/fromCharCode.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = String.fromCharCode(189, 43, 190, 61);
assert.strictEqual(a, "½+¾=");

assert.strictEqual(String.fromCharCode(0xD83C, 0xDF03), "🌃");
;__ce.end(undefined);
