/*---
description: echojs regexp3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var strings = ["world", "lovely person", "terrible person"];

var re = /%(\d)/;

console.log(
    "hello, %0".replace(re, function (match, index) {
        return strings[index];
    })
);

;__ce.end("hello, world\n");
