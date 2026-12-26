/*---
description: echojs string-replace2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var str = "hello, world";

console.log(str.replace("hello", "$$"));

;__ce.end("$, world\n");
