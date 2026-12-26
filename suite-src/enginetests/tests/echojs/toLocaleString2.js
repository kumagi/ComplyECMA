/*---
description: echojs toLocaleString2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var n = 15;

console.log(n.toLocaleString());
console.log(Object.prototype.toLocaleString.call(n));

;__ce.end("15\n15\n");
