/*---
description: echojs exponentiation1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(2 ** 10);
console.log(2 ** 3 ** 2); // right-assoc
console.log((-2) ** 2);
let x = 3; x **= 4; console.log(x);
console.log(1 ** Infinity);
console.log(NaN ** 0);
console.log(Math.pow(NaN, 0));
console.log((-1) ** -Infinity);
let o = { p: 5 }; o.p **= 2; console.log(o.p);
console.log(10 ** -2);

;__ce.end("1024\n512\n4\n81\nNaN\n1\n1\nNaN\n25\n0.01\n");
