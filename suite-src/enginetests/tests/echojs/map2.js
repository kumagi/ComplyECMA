/*---
description: echojs map2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var m = new Map();
m.set("__proto__", 5);
console.log(m.has("__proto__"));
console.log(m.get("__proto__"));
console.log(Object.prototype.toString.call(m.__proto__));

;__ce.end("true\n5\n[object Map]\n");
