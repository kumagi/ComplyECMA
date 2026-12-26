/*---
description: echojs cond6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var foo = function () {};

var index = 1;
var count = 0;

if (foo || index < count) console.log("hi");

;__ce.end("hi\n");
