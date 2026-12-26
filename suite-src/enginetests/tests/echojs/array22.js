/*---
description: echojs array22.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = new Array(100);
console.log(a.length);
a[0] = "hi";
console.log(a.length);

;__ce.end("100\n100\n");
