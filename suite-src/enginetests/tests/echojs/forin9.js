/*---
description: echojs forin9.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [5, 4, 3, 2, 1];

for (var i in a) {
    console.log(typeof i);
    if (a.hasOwnProperty(i)) console.log(a[i]);
}

;__ce.end("string\n5\nstring\n4\nstring\n3\nstring\n2\nstring\n1\n");
