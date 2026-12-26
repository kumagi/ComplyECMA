/*---
description: echojs forin7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = { hello: 1, world: 2 };
var k;
for (k in a) {
    if (k == "world") continue;
    console.log(k);
}

;__ce.end("hello\n");
