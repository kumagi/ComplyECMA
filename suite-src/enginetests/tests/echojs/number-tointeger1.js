/*---
description: echojs number-tointeger1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

console.log(Number.toInteger(0));
console.log(Number.toInteger(Infinity));
console.log(Number.toInteger(-Infinity));
console.log(Number.toInteger(NaN));
console.log(Number.toInteger(3.1415926535));

;__ce.end("0\nInfinity\n-Infinity\n0\n3\n");
