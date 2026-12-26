/*---
description: echojs array-subclassing3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// Array.from from kangax
class C extends Array {}
console.log(C.from({ length: 0 }) instanceof C);

;__ce.end("true\n");
