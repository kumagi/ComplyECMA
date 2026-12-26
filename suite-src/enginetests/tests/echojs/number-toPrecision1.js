/*---
description: echojs number-toPrecision1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/

console.log(Math.PI.toPrecision(1));
console.log(Math.PI.toPrecision(2));
console.log(Math.PI.toPrecision(3));
console.log(Math.PI.toPrecision(4));
console.log(Math.PI.toPrecision(5));
console.log(Math.PI.toPrecision(6));
console.log(Math.PI.toPrecision(7));

var a = 0.0001;

console.log(a.toPrecision(1));
console.log(a.toPrecision(2));
console.log(a.toPrecision(3));
console.log(a.toPrecision(4));
console.log(a.toPrecision(5));

;__ce.end("3\n3.1\n3.14\n3.142\n3.1416\n3.14159\n3.141593\n0.0001\n0.00010\n0.000100\n0.0001000\n0.00010000\n");
