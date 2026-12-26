/*---
description: echojs parseInt1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(parseInt(10));
console.log(parseInt("10"));

console.log(parseInt(10, 8));
console.log(parseInt("10", 8));

console.log(parseInt("0xaf"));
console.log(parseInt("0xaf", 16));

;__ce.end("10\n10\n8\n8\n175\n175\n");
