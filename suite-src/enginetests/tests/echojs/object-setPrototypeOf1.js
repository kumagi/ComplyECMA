/*---
description: echojs object-setPrototypeOf1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var myproto = {};
var obj = Object.create(null);

console.log(Object.setPrototypeOf(obj, myproto) === obj);
console.log(Object.setPrototypeOf(obj, myproto) === obj);

;__ce.end("true\ntrue\n");
