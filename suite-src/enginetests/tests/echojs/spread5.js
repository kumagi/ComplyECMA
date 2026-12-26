/*---
description: echojs spread5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

console.log([1, ...[2, 3, 4], 5][3]);
console.log([...[1, 2, 3]][2]);

;__ce.end("4\n3\n");
