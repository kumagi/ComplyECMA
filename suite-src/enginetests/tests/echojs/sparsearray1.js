/*---
description: echojs sparsearray1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var arr = new Array(1000000000);
arr[0] = "Hello World";
console.log(arr[0]);
console.log(arr.length);

;__ce.end("Hello World\n1000000000\n");
