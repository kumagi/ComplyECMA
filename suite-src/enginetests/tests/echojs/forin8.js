/*---
description: echojs forin8.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = { hello: 1, world: 2 };
var k;
for (k in a) {
    console.log(k);
    if (k == "hello") break;
}

;__ce.end("hello\n");
