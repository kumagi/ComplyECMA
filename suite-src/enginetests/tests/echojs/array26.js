/*---
description: echojs array26.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var obj = { length: 3, 0: "hola", 1: "world", 2: 3.14 };

var arr = Array.from(obj);
console.log(arr.length);
console.log(arr.toString());

var arr2 = arr.slice(1);
console.log(arr2.length);
console.log(arr2.toString());

arr2[0] = 13.69;
console.log(arr2.toString());

;__ce.end("3\nhola,world,3.14\n2\nworld,3.14\n13.69,3.14\n");
