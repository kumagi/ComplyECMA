/*---
description: echojs array-subclassing4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// Array.of from kangax
class C extends Array {}
console.log(C.of(0) instanceof C);

;__ce.end("true\n");
