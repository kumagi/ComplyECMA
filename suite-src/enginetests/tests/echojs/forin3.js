/*---
description: echojs forin3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = { hello: 1, world: 2 };
k = 5;
for (var k in a) console.log(k);
console.log(k);

;__ce.end("hello\nworld\nworld\n");
