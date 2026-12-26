/*---
description: echojs array8.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(Array.isArray());
console.log(Array.isArray(null));
console.log(Array.isArray(undefined));
console.log(Array.isArray(5));
console.log(Array.isArray("hi"));
console.log(Array.isArray([1, 2, 3]));

;__ce.end("false\nfalse\nfalse\nfalse\nfalse\ntrue\n");
