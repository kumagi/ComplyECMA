/*---
description: echojs array-subclassing2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

// Array.prototype.slice from kangax

class C extends Array {}
var c = new C();
c.push(2, 4, 6);
console.log(c.slice(1, 2) instanceof C);

;__ce.end("true\n");
