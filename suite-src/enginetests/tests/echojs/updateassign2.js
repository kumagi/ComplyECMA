/*---
description: echojs updateassign2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var b = [];
var a = [];
var i = 0;
var j = 0;

a[i++] += b[j++] += 1;
console.log(i);
console.log(j);

;__ce.end("1\n1\n");
