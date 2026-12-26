/*---
description: echojs forin4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [5, 4, 3, 2, 1];
for (var k in a) {
    console.log(k + " = " + a[k]);
}

;__ce.end("0 = 5\n1 = 4\n2 = 3\n3 = 2\n4 = 1\n");
