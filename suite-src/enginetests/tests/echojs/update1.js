/*---
description: echojs update1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i = 0;
console.log(i++);
console.log(++i);

var o = { i: 0 };
console.log(o.i++);
console.log(++o.i);

;__ce.end("0\n2\n0\n2\n");
