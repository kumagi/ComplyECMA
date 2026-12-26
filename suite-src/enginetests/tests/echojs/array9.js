/*---
description: echojs array9.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
a.unshift(4, 5, 6);

console.log(a[0]);
console.log(a[2]);
console.log(a[4]);

;__ce.end("4\n6\n2\n");
