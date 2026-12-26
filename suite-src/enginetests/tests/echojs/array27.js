/*---
description: echojs array27.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var arr = new Array("hola", "world", "lots", "of", "fun");
console.log(arr.toString());

arr.fill("1");
console.log(arr.toString());

arr.fill("2", 2);
console.log(arr.toString());

arr.fill("3", 2, 4);
console.log(arr.toString());

arr.fill("4", 3, 100);
console.log(arr.toString());

arr.fill("5", -3);
console.log(arr.toString());

arr.fill("6", -3, -1);
console.log(arr.toString());

arr.fill("7", 1, -2);
console.log(arr.toString());

arr.fill("bug", -3, 0);
console.log(arr.toString());

;__ce.end("hola,world,lots,of,fun\n1,1,1,1,1\n1,1,2,2,2\n1,1,3,3,2\n1,1,3,4,4\n1,1,5,5,5\n1,1,6,6,5\n1,7,7,6,5\n1,7,7,6,5\n");
