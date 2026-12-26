/*---
description: echojs array10.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [];
a.unshift([]);
var b = a.shift().concat([1, 2, 3]);
console.log(b.length);
console.log(b[2]);

;__ce.end("3\n3\n");
